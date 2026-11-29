# Changed — Bundle Modifications Report (Part 068 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `68 / 156` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (248 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L153)

```diff
-         this.center = sJ.o.Zero(), this.centerWorld = sJ.o.Zero(), this.minimum = sJ.o.Zero(), this.maximum = sJ.o.Zero(), this.reConstruct(JJ, ZJ, cJ)
+         this.center = aX.r.Zero(), this.centerWorld = aX.r.Zero(), this.minimum = aX.r.Zero(), this.maximum = aX.r.Zero(), this.reConstruct(XX, RX, CX)
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L156-L158` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L156-L158) · [Before (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L156-L158)

```diff
-         this.minimum.yV(JJ), this.maximum.yV(ZJ);
-         const eJ = sJ.o.Distance(JJ, ZJ);
-         ZJ.addToRef(JJ, this.center).scaleInPlace(.5), this.radius = .5 * eJ, this._update(cJ || sJ.e.IdentityReadOnly)
+         this.minimum.YV(XX), this.maximum.YV(RX);
+         const fX = aX.r.Distance(XX, RX);
+         RX.addToRef(XX, this.center).scaleInPlace(.5), this.radius = .5 * fX, this._update(CX || aX.b.IdentityReadOnly)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L175)

```diff
-         if (JJ.isIdentity()) this.centerWorld.yV(this.center), this.radiusWorld = this.radius;
+         if (XX.isIdentity()) this.centerWorld.YV(this.center), this.radiusWorld = this.radius;
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L177)

```diff
-           sJ.o.TransformCoordinatesToRef(this.center, JJ, this.centerWorld);
+           aX.r.TransformCoordinatesToRef(this.center, XX, this.centerWorld);
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L179)

```diff
-           sJ.o.TransformNormalFromFloatsToRef(1, 1, 1, JJ, ZJ), this.radiusWorld = Math.max(Math.abs(ZJ.x), Math.abs(ZJ.y), Math.abs(ZJ.z)) * this.radius
+           aX.r.TransformNormalFromFloatsToRef(1, 1, 1, XX, RX), this.radiusWorld = Math.max(Math.abs(RX.x), Math.abs(RX.y), Math.abs(RX.z)) * this.radius
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L196)

```diff
-         const ZJ = sJ.o.DistanceSquared(this.centerWorld, JJ);
+         const RX = aX.r.DistanceSquared(this.centerWorld, XX);
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L200)

```diff
-         const cJ = sJ.o.DistanceSquared(JJ.centerWorld, ZJ.centerWorld),
+         const CX = aX.r.DistanceSquared(XX.centerWorld, RX.centerWorld),
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L205)

```diff
-         this._TmpVector3[0].yV(JJ), this._TmpVector3[1].VJJ(0, 0, ZJ), this._TmpVector3[2].yV(JJ), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].VsJ(this._TmpVector3[1]);
+         this._TmpVector3[0].YV(XX), this._TmpVector3[1].LXX(0, 0, RX), this._TmpVector3[2].YV(XX), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].QaX(this._TmpVector3[1]);
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L207)

```diff
-         return eJ._worldMatrix = cJ || sJ.e.Identity(), eJ
+         return fX._worldMatrix = CX || aX.b.Identity(), fX
```

#### 25. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L210)

```diff
-     WJ._TmpVector3 = (0, eJ.d)(3, sJ.o.Zero);
+     AX._TmpVector3 = (0, fX.d)(3, aX.r.Zero);
```

#### 26. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L220-L221)

```diff
-         const eJ = sJ.o.Dot(ZJ.centerWorld, JJ),
-           nJ = Math.abs(sJ.o.Dot(ZJ.directions[0], JJ)) * ZJ.extendSize.x + Math.abs(sJ.o.Dot(ZJ.directions[1], JJ)) * ZJ.extendSize.y + Math.abs(sJ.o.Dot(ZJ.directions[2], JJ)) * ZJ.extendSize.z;
+         const fX = aX.r.Dot(RX.centerWorld, XX),
+           nX = Math.abs(aX.r.Dot(RX.directions[0], XX)) * RX.extendSize.x + Math.abs(aX.r.Dot(RX.directions[1], XX)) * RX.extendSize.y + Math.abs(aX.r.Dot(RX.directions[2], XX)) * RX.extendSize.z;
```

#### 27. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L227)

```diff
-         this._isLocked = !1, this.boundingBox = new nJ.d(JJ, ZJ, cJ), this.MsJ = new WJ(JJ, ZJ, cJ)
+         this._isLocked = !1, this.boundingBox = new nX.e(XX, RX, CX), this.SaX = new AX(XX, RX, CX)
```

#### 28. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L230)

```diff
-         this.boundingBox.reConstruct(JJ, ZJ, cJ), this.MsJ.reConstruct(JJ, ZJ, cJ)
+         this.boundingBox.reConstruct(XX, RX, CX), this.SaX.reConstruct(XX, RX, CX)
```

#### 29. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L245)

```diff
-         this._isLocked || (this.boundingBox._update(JJ), this.MsJ._update(JJ))
+         this._isLocked || (this.boundingBox._update(XX), this.SaX._update(XX))
```

#### 30. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L248-L250` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L248-L250) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L248-L250)

```diff
-         const cJ = hJ._TmpVector3[0].yV(JJ).VsJ(ZJ),
-           eJ = hJ._TmpVector3[1].yV(JJ).addInPlace(ZJ);
-         return this.boundingBox.reConstruct(cJ, eJ, this.boundingBox.getWorldMatrix()), this.MsJ.reConstruct(cJ, eJ, this.boundingBox.getWorldMatrix()), this
+         const CX = dX._TmpVector3[0].YV(XX).QaX(RX),
+           fX = dX._TmpVector3[1].YV(XX).addInPlace(RX);
+         return this.boundingBox.reConstruct(CX, fX, this.boundingBox.getWorldMatrix()), this.SaX.reConstruct(CX, fX, this.boundingBox.getWorldMatrix()), this
```

#### 31. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L253-L254)

```diff
-         const ZJ = sJ.o.Minimize(this.minimum, JJ),
-           cJ = sJ.o.Maximize(this.maximum, JJ);
+         const RX = aX.r.Minimize(this.minimum, XX),
+           CX = aX.r.Maximize(this.maximum, XX);
```

#### 32. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L258)

```diff
-         const ZJ = sJ.k.Matrix[0];
+         const RX = aX.m.Matrix[0];
```

#### 33. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L260-L261` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L260-L261) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L260-L261)

```diff
-         const cJ = sJ.k.Jt[0];
-         return sJ.o.TransformCoordinatesToRef(JJ.boundingBox.minimumWorld, ZJ, cJ), this.encapsulate(cJ), sJ.o.TransformCoordinatesToRef(JJ.boundingBox.maximumWorld, ZJ, cJ), this.encapsulate(cJ), this
+         const CX = aX.m.tG[0];
+         return aX.r.TransformCoordinatesToRef(XX.boundingBox.minimumWorld, RX, CX), this.encapsulate(CX), aX.r.TransformCoordinatesToRef(XX.boundingBox.maximumWorld, RX, CX), this.encapsulate(CX), this
```

#### 34. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L264)

```diff
-         return this.boundingBox.scale(JJ), this.MsJ.scale(JJ), this
+         return this.boundingBox.scale(XX), this.SaX.scale(XX), this
```

#### 35. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L268-L269) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L268-L269)

```diff
-         if ((2 === ZJ || 3 === ZJ) && this.MsJ.isCenterInFrustum(JJ)) return !0;
-         if (!this.MsJ.isInFrustum(JJ)) return !1;
+         if ((2 === RX || 3 === RX) && this.SaX.isCenterInFrustum(XX)) return !0;
+         if (!this.SaX.isInFrustum(XX)) return !1;
```

#### 36. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L280)

```diff
-         return JJ._canDoCollision(this.MsJ.centerWorld, this.MsJ.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+         return XX._canDoCollision(this.SaX.centerWorld, this.SaX.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
```

#### 37. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L283)

```diff
-         return !!this.MsJ.centerWorld && (!!this.MsJ.intersectsPoint(JJ) && !!this.boundingBox.intersectsPoint(JJ))
+         return !!this.SaX.centerWorld && (!!this.SaX.intersectsPoint(XX) && !!this.boundingBox.intersectsPoint(XX))
```

#### 38. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L286-L287` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L286-L287) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L286-L287)

```diff
-         if (!WJ.Intersects(this.MsJ, JJ.MsJ)) return !1;
-         if (!nJ.d.Intersects(this.boundingBox, JJ.boundingBox)) return !1;
+         if (!AX.Intersects(this.SaX, XX.SaX)) return !1;
+         if (!nX.e.Intersects(this.boundingBox, XX.boundingBox)) return !1;
```

#### 39. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L291)

```diff
-         return !!iJ(cJ.directions[0], cJ, eJ) && (!!iJ(cJ.directions[1], cJ, eJ) && (!!iJ(cJ.directions[2], cJ, eJ) && (!!iJ(eJ.directions[0], cJ, eJ) && (!!iJ(eJ.directions[1], cJ, eJ) && (!!iJ(eJ.directions[2], cJ, eJ) && (!!iJ(sJ.o.Cross(cJ.directions[0], eJ.directions[0]), cJ … [truncated]
+         return !!cX(CX.directions[0], CX, fX) && (!!cX(CX.directions[1], CX, fX) && (!!cX(CX.directions[2], CX, fX) && (!!cX(fX.directions[0], CX, fX) && (!!cX(fX.directions[1], CX, fX) && (!!cX(fX.directions[2], CX, fX) && (!!cX(aX.r.Cross(CX.directions[0], fX.directions[0]), CX … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L294)

```diff
-     hJ._TmpVector3 = (0, eJ.d)(2, sJ.o.Zero)
+     dX._TmpVector3 = (0, fX.d)(2, aX.r.Zero)
```

#### 41. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L296)

```diff
-   42298: (JJ, ZJ, cJ) => {
+   42302: (XX, RX, CX) => {
```

#### 42. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L298` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L298-L299) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L298)

```diff
-       c: () => nJ,
+       d: () => nX,
+       e: () => iX,
```

#### 43. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L300-L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L300-L301)

```diff
-       k: () => PJ,
-       o: () => WJ
+       h: () => AX
```

#### 44. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L303-L304)

```diff
-     var eJ = cJ(42100),
-       sJ = cJ(38579);
+     var fX = CX(42127),
+       aX = CX(38547);
```

#### 45. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L338-L339)

```diff
-         const nJ = eJ.d.rM()?.floatingOriginOffset || sJ.o.ZeroReadOnly;
-         JJ.setFloat4(ZJ, cJ.normal.x, cJ.normal.y, cJ.normal.z, cJ.d + sJ.o.Dot(cJ.normal, nJ))
+         const nX = fX.b.Bx()?.floatingOriginOffset || aX.r.ZeroReadOnly;
+         XX.setFloat4(RX, CX.normal.x, CX.normal.y, CX.normal.z, CX.d + aX.r.Dot(CX.normal, nX))
```

#### 46. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L343)

```diff
-   42314: (JJ, ZJ, cJ) => {
+   42322: (XX, RX, CX) => {
```

#### 47. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L345)

```diff
-       e: () => eJ
+       c: () => fX
```

#### 48. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L366)

```diff
-           const cJ = this._mesh.rM();
+           const CX = this._mesh.Bx();
```

#### 49. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L372-L373` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L372-L373) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L372-L373)

```diff
-                 else if (eJ.TE)
-                 for (const JJ of eJ.TE) {
+                 else if (fX.yJ)
+                 for (const XX of fX.yJ) {
```

#### 50. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L391)

```diff
-   42243: (JJ, ZJ, cJ) => {
+   42258: (XX, RX, CX) => {
```

#### 51. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L393)

```diff
-       b: () => qJ
+       e: () => QX
```

#### 52. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L395-L405` → after: `L395-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L395-L405) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L395-L405)

```diff
-     var eJ = cJ(41949),
-       sJ = cJ(41952),
-       nJ = cJ(42042),
-       WJ = cJ(38612),
-       PJ = cJ(38604),
-       xJ = cJ(42248),
-       FJ = cJ(42077),
-       iJ = cJ(40256),
-       hJ = cJ(39268),
-       SJ = cJ(42286),
-       RJ = cJ(41968);
+     var fX = CX(41969),
+       aX = CX(41975),
+       nX = CX(42064),
+       AX = CX(38580),
+       oX = CX(38574),
+       iX = CX(42265),
+       LX = CX(42100),
+       cX = CX(40278),
+       dX = CX(39263),
+       hX = CX(42292),
+       PX = CX(41994);
```

#### 53. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L411)

```diff
-           this._func = (0, eJ.i)(this, gJ), this.reset()
+           this._func = (0, fX.k)(this, eX), this.reset()
```

#### 54. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L492)

```diff
-           RJ.e.Clone((() => JJ), this)
+           PX.d.Clone((() => XX), this)
```

#### 55. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L495)

```diff
-           return RJ.e.Serialize(this)
+           return PX.d.Serialize(this)
```

#### 56. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L498)

```diff
-           RJ.e.Parse((() => this), JJ, ZJ, cJ)
+           PX.d.Parse((() => this), XX, RX, CX)
```

#### 57. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L502)

```diff
-         ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], WJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, ZJ, {
+         RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], (0, fX.j)(XX, null, RX, {
```

#### 58. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L512)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, cJ, {
+         }, null, eX), (0, fX.j)(XX, null, CX, {
```

#### 59. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L522)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, nJ, {
+         }, null, eX), (0, fX.j)(XX, null, nX, {
```

#### 60. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L532)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, WJ, {
+         }, null, eX), (0, fX.j)(XX, null, AX, {
```

#### 61. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L542)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, PJ, {
+         }, null, eX), (0, fX.j)(XX, null, oX, {
```

#### 62. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L552)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, xJ, {
+         }, null, eX), (0, fX.j)(XX, null, iX, {
```

#### 63. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L562)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, FJ, {
+         }, null, eX), (0, fX.j)(XX, null, LX, {
```

#### 64. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L572)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, iJ, {
+         }, null, eX), (0, fX.j)(XX, null, cX, {
```

#### 65. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L582)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, hJ, {
+         }, null, eX), (0, fX.j)(XX, null, dX, {
```

#### 66. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L592)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, SJ, {
+         }, null, eX), (0, fX.j)(XX, null, hX, {
```

#### 67. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L602)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, CJ, {
+         }, null, eX), (0, fX.j)(XX, null, GX, {
```

#### 68. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L612)

```diff
-         }, null, gJ), (0, eJ.h)(JJ, null, tJ, {
+         }, null, eX), (0, fX.j)(XX, null, NX, {
```

#### 69. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L630-L632` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L630-L632) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L630-L632)

```diff
-     var tJ = cJ(42295),
-       gJ = cJ(41874),
-       pJ = cJ(41835);
+     var NX = CX(42297),
+       eX = CX(41894),
+       bX = CX(41861);
```

#### 70. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L691)

```diff
-           this._useVertexPulling !== ZJ && (this._useVertexPulling = ZJ, this.jcJ(JJ.MiscDirtyFlag))
+           this._useVertexPulling !== RX && (this._useVertexPulling = RX, this.XCX(XX.MiscDirtyFlag))
```

#### 71. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L706)

```diff
-           this._alpha = ZJ, 1 !== cJ && 1 !== ZJ || this.jcJ(JJ.MiscDirtyFlag + JJ.PrePassDirtyFlag)
+           this._alpha = RX, 1 !== CX && 1 !== RX || this.XCX(XX.MiscDirtyFlag + XX.PrePassDirtyFlag)
```

#### 72. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L712)

```diff
-           this._backFaceCulling !== ZJ && (this._backFaceCulling = ZJ, this.jcJ(JJ.TextureDirtyFlag))
+           this._backFaceCulling !== RX && (this._backFaceCulling = RX, this.XCX(XX.TextureDirtyFlag))
```

#### 73. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L719)

```diff
-           this._textureRepetitionMode !== cJ && (this._textureRepetitionMode = cJ, this.jcJ(JJ.TextureDirtyFlag))
+           this._textureRepetitionMode !== CX && (this._textureRepetitionMode = CX, this.XCX(XX.TextureDirtyFlag))
```

#### 74. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L725)

```diff
-           this._cullBackFaces !== ZJ && (this._cullBackFaces = ZJ, this.jcJ(JJ.TextureDirtyFlag))
+           this._cullBackFaces !== RX && (this._cullBackFaces = RX, this.XCX(XX.TextureDirtyFlag))
```

#### 75. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L748)

```diff
-           this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
+           this._onDisposeObserver && this.vx.remove(this._onDisposeObserver), this._onDisposeObserver = this.vx.add(XX)
```

#### 76. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L751)

```diff
-           return this._onBindObservable || (this._onBindObservable = new WJ.e), this._onBindObservable
+           return this._onBindObservable || (this._onBindObservable = new AX.d), this._onBindObservable
```

#### 77. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L757)

```diff
-           return this._onUnBindObservable || (this._onUnBindObservable = new WJ.e), this._onUnBindObservable
+           return this._onUnBindObservable || (this._onUnBindObservable = new AX.d), this._onUnBindObservable
```

#### 78. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L760) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L760)

```diff
-           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new WJ.e), this._onEffectCreatedObservable
+           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new AX.d), this._onEffectCreatedObservable
```

#### 79. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L773) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L773)

```diff
-           this._alphaMode[cJ] !== ZJ && (this._alphaMode[cJ] = ZJ, this.jcJ(JJ.TextureDirtyFlag))
+           this._alphaMode[CX] !== RX && (this._alphaMode[CX] = RX, this.XCX(XX.TextureDirtyFlag))
```

#### 80. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L785)

```diff
-           this._fogEnabled !== ZJ && (this._fogEnabled = ZJ, this.jcJ(JJ.MiscDirtyFlag))
+           this._fogEnabled !== RX && (this._fogEnabled = RX, this.XCX(XX.MiscDirtyFlag))
```

#### 81. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L818)

```diff
-           this._fillMode !== ZJ && (this._fillMode = ZJ, this.jcJ(JJ.MiscDirtyFlag))
+           this._fillMode !== RX && (this._fillMode = RX, this.XCX(XX.MiscDirtyFlag))
```

#### 82. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L824-L825` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L824-L825) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L824-L825)

```diff
-           const ZJ = this.rM().TC().getCaps().fragmentDepthSupported;
-           JJ && !ZJ && iJ.b.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = JJ && ZJ, this._markAllSubMeshesAsMiscDirty()
+           const RX = this.Bx().gG().getCaps().fragmentDepthSupported;
+           XX && !RX && cX.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = XX && RX, this._markAllSubMeshesAsMiscDirty()
```

#### 83. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L841-L843` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L841-L843) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L841-L843)

```diff
-           this.customShaderNameResolve = (0, eJ.i)(this, BJ), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, eJ.i)(this, rJ, void 0), this.uniqueId = ((0, eJ.i)(this, mJ) … [truncated]
-           const iJ = cJ || PJ.d.LastCreatedScene;
-           iJ && (this._scene = iJ, this._dirtyCallbacks = {}, this._forceGLSL = xJ, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
+           this.customShaderNameResolve = (0, fX.k)(this, wX), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, fX.k)(this, HX, void 0), this.uniqueId = ((0, fX.k)(this, sX) … [truncated]
+           const cX = CX || oX.b.LastCreatedScene;
+           cX && (this._scene = cX, this._dirtyCallbacks = {}, this._forceGLSL = iX, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L846-L847` → after: `L846-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L846-L847) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L846-L847)

```diff
-           const JJ = this.rM().TC();
-           this._uniformBuffer?.dispose(), JJ.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new FJ.c(JJ, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new FJ.c(this._scene.TC(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
+           const XX = this.Bx().gG();
+           this._uniformBuffer?.dispose(), XX.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new LX.e(XX, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new LX.e(this._scene.gG(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L918)

```diff
-           const cJ = this.rM().meshes;
+           const CX = this.Bx().meshes;
```

#### 86. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L920-L922` → after: `L920-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L920-L922) · [Before (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L920-L922)

```diff
-             if (JJ.TE)
-               for (const cJ of JJ.TE)
-                 if (cJ.et() === this)
+             if (XX.yJ)
+               for (const CX of XX.yJ)
+                 if (CX.RN() === this)
```

#### 87. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L924)

```diff
-           ZJ && this.jcJ(JJ.AllDirtyFlag)
+           RX && this.XCX(XX.AllDirtyFlag)
```

#### 88. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L928)

```diff
-           const eJ = this._scene.TC(),
+           const fX = this._scene.gG(),
```

#### 89. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L944)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : JJ.setMatrix("view", this.rM().getViewMatrix())
+           this._useUBO ? this._needToBindSceneUbo = !0 : XX.setMatrix("view", this.Bx().getViewMatrix())
```

#### 90. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L947)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : (JJ.setMatrix("viewProjection", this.rM().getTransformMatrix()), JJ.setMatrix("projection", this.rM().getProjectionMatrix()), JJ.setMatrix("inverseProjection", this.rM().getInverseProjectionMatrix()))
+           this._useUBO ? this._needToBindSceneUbo = !0 : (XX.setMatrix("viewProjection", this.Bx().getTransformMatrix()), XX.setMatrix("projection", this.Bx().getProjectionMatrix()), XX.setMatrix("inverseProjection", this.Bx().getInverseProjectionMatrix()))
```

#### 91. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L954-L955` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L954-L955) · [Before (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L954-L955)

```diff
-           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && ZJ && (this._needToBindSceneUbo = !1, (0, tJ.u)(ZJ, this.rM().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = JJ ? JJ.visibility : 1, this._onBindObservable && … [truncated]
-             const JJ = this._scene.TC();
+           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && RX && (this._needToBindSceneUbo = !1, (0, NX.v)(RX, this.Bx().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = XX ? XX.visibility : 1, this._onBindObservable && … [truncated]
+             const XX = this._scene.gG();
```

#### 92. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L959) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L959)

```diff
-             const JJ = this._scene.TC();
+             const XX = this._scene.gG();
```

#### 93. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L963) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L963)

```diff
-             const JJ = this._scene.TC();
+             const XX = this._scene.gG();
```

#### 94. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L969) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L969)

```diff
-             this._scene.TC().setDepthFunction(this._cachedDepthFunctionState)
+             this._scene.gG().setDepthFunction(this._cachedDepthFunctionState)
```

#### 95. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L972)

```diff
-             this._scene.TC().setDepthWrite(this._cachedDepthWriteState)
+             this._scene.gG().setDepthWrite(this._cachedDepthWriteState)
```

#### 96. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L975) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L975)

```diff
-             this._scene.TC().setColorWrite(this._cachedColorWriteState)
+             this._scene.gG().setColorWrite(this._cachedColorWriteState)
```

#### 97. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1015)

```diff
-             nJ = this.rM(),
+             nX = this.Bx(),
```

#### 98. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1019)

```diff
-             if (!this._scene || !this._scene.TC()) return;
+             if (!this._scene || !this._scene.gG()) return;
```

#### 99. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1021)

```diff
-             if (sJ.clipPlane && (nJ.clipPlane = new hJ.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
+             if (aX.clipPlane && (nX.clipPlane = new dX.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
```

#### 100. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1024-L1025` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1024-L1025) · [Before (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1024-L1025)

```diff
-               if (JJ.TE) {
-                 const ZJ = new xJ.d(0, 0, 0, 0, 0, JJ, void 0, !1, !1);
+               if (XX.yJ) {
+                 const RX = new iX.b(0, 0, 0, 0, 0, XX, void 0, !1, !1);
```

#### 101. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1043-L1044` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1043-L1044) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1043-L1044)

```diff
-         jcJ(ZJ) {
-           this.rM().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (JJ._DirtyCallbackArray.length = 0, ZJ & JJ.ImageProcessingDirtyFlag && JJ._DirtyCallbackArray.push(JJ._ImageProcessingDirtyCallBack), ZJ & JJ.TextureDirtyFlag && JJ._DirtyCallbackArray.push(JJ._Textu … [truncated]
+         XCX(RX) {
+           this.Bx().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (XX._DirtyCallbackArray.length = 0, RX & XX.ImageProcessingDirtyFlag && XX._DirtyCallbackArray.push(XX._ImageProcessingDirtyCallBack), RX & XX.TextureDirtyFlag && XX._DirtyCallbackArray.push(XX._Textu … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1047)

```diff
-           const JJ = this.rM().meshes;
+           const XX = this.Bx().meshes;
```

#### 103. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1049-L1050` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1049-L1050) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1049-L1050)

```diff
-             if (ZJ.TE)
-               for (const JJ of ZJ.TE) JJ.et() === this && JJ.resetDrawCache()
+             if (RX.yJ)
+               for (const XX of RX.yJ) XX.RN() === this && XX.resetDrawCache()
```

#### 104. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1053)

```diff
-           const ZJ = this.rM();
+           const RX = this.Bx();
```

#### 105. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1057-L1059` → after: `L1057-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1057-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1057-L1059) · [Before (L1057-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1057-L1059)

```diff
-             if (eJ.TE)
-               for (const cJ of eJ.TE) {
-                 if ((cJ.et() || (ZJ._hasDefaultMaterial ? ZJ.defaultMaterial : null)) === this)
+             if (fX.yJ)
+               for (const CX of fX.yJ) {
+                 if ((CX.RN() || (RX._hasDefaultMaterial ? RX.defaultMaterial : null)) === this)
```

#### 106. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1064-L1066` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1064-L1066) · [Before (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1064-L1066)

```diff
-           if (this.rM().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
-           const JJ = this.rM().enablePrePassRenderer();
-           JJ && JJ.jcJ()
+           if (this.Bx().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const XX = this.Bx().enablePrePassRenderer();
+           XX && XX.XCX()
```

#### 107. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1104) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1104)

```diff
-             this.XM.add((() => {
+             this.vx.add((() => {
```

#### 108. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1113)

```diff
-           const eJ = this.rM();
+           const fX = this.Bx();
```

#### 109. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1127)

```diff
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.XM.notifyObservers(this), this.XM.clear(), this._onBindObservable && this._onBind … [truncated]
+           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.vx.notifyObservers(this), this.vx.clear(), this._onBindObservable && this._onBind … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1134-L1135)

```diff
-             if (JJ.TE && cJ)
-               for (const eJ of JJ.TE) {
+             if (XX.yJ && CX)
+               for (const fX of XX.yJ) {
```

#### 111. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1144) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1144)

```diff
-           JJ.material !== this || JJ.xnJ || (JJ.material = null)
+           XX.material !== this || XX.saX || (XX.material = null)
```

#### 112. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1147)

```diff
-           const JJ = RJ.e.Serialize(this);
+           const XX = PX.d.Serialize(this);
```

#### 113. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1159)

```diff
-             if ("BABYLON.PBRMaterial" === ZJ.customType && ZJ.overloadedAlbedo && (ZJ.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return iJ.b.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+             if ("BABYLON.PBRMaterial" === RX.customType && RX.overloadedAlbedo && (RX.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return cX.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1178) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1178)

```diff
-         ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], pJ = [(0, sJ.I)()], qJ = [(0, sJ.I)()], jJ = [(0, sJ.I)()], IJ = [(0, sJ.I)()], wJ = [(0, sJ.I)()], LJ = [(0, sJ.I)("alpha")], AJ = [(0, sJ.I)("backFaceCulling")], bJ = [(0, sJ.I)("textureRepetitionMode")], EJ = [(0, sJ.I)("textureR … [truncated]
+         RX = [(0, aX.H)()], CX = [(0, aX.H)()], bX = [(0, aX.H)()], QX = [(0, aX.H)()], TX = [(0, aX.H)()], uX = [(0, aX.H)()], jX = [(0, aX.H)()], SX = [(0, aX.H)("alpha")], zX = [(0, aX.H)("backFaceCulling")], WX = [(0, aX.H)("textureRepetitionMode")], ZX = [(0, aX.H)("textureR … [truncated]
```

#### 115. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1188)

```diff
-         }, null, BJ), (0, eJ.h)(JJ, null, lJ, {
+         }, null, wX), (0, fX.j)(XX, null, lX, {
```

#### 116. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1198)

```diff
-         }, null, BJ), (0, eJ.h)(JJ, null, NJ, {
+         }, null, wX), (0, fX.j)(XX, null, YX, {
```

#### 117. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1208` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1208) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1208)

```diff
-         }, null, BJ), (0, eJ.h)(JJ, null, DJ, {
+         }, null, wX), (0, fX.j)(XX, null, IX, {
```

#### 118. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1218` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1218) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1218)

```diff
-         }, null, BJ), (0, eJ.h)(null, null, ZJ, {
+         }, null, wX), (0, fX.j)(null, null, RX, {
```

#### 119. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1231` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1231) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1231)

```diff
-         }, rJ, mJ), (0, eJ.h)(null, null, cJ, {
+         }, HX, sX), (0, fX.j)(null, null, CX, {
```

#### 120. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1244)

```diff
-         }, fJ, XJ), (0, eJ.h)(null, null, pJ, {
+         }, OX, gX), (0, fX.j)(null, null, bX, {
```

#### 121. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1257` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1257) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1257)

```diff
-         }, UJ, TJ), (0, eJ.h)(null, null, qJ, {
+         }, EX, tX), (0, fX.j)(null, null, QX, {
```

#### 122. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1270)

```diff
-         }, oJ, JZ), (0, eJ.h)(null, null, jJ, {
+         }, rX, XR), (0, fX.j)(null, null, TX, {
```

#### 123. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1283` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1283) · [Before (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1283)

```diff
-         }, ZZ, cZ), (0, eJ.h)(null, null, IJ, {
+         }, RR, CR), (0, fX.j)(null, null, uX, {
```

#### 124. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1296)

```diff
-         }, eZ, sZ), (0, eJ.h)(null, null, wJ, {
+         }, fR, aR), (0, fX.j)(null, null, jX, {
```

#### 125. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1309` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1309) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1309)

```diff
-         }, nZ, WZ), (0, eJ.h)(null, null, LJ, {
+         }, nR, AR), (0, fX.j)(null, null, SX, {
```

#### 126. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1322` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1322) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1322)

```diff
-         }, PZ, xZ), (0, eJ.h)(null, null, AJ, {
+         }, oR, iR), (0, fX.j)(null, null, zX, {
```

#### 127. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1335` → after: `L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1335) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1335)

```diff
-         }, FZ, iZ), (0, eJ.h)(null, null, bJ, {
+         }, LR, cR), (0, fX.j)(null, null, WX, {
```

#### 128. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1348` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1348) · [Before (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1348)

```diff
-         }, hZ, SZ), (0, eJ.h)(null, null, EJ, {
+         }, dR, hR), (0, fX.j)(null, null, ZX, {
```

#### 129. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1361) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1361)

```diff
-         }, RZ, CZ), (0, eJ.h)(null, null, HJ, {
+         }, PR, GR), (0, fX.j)(null, null, JX, {
```

#### 130. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1374) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1374)

```diff
-         }, tZ, gZ), (0, eJ.h)(null, null, aJ, {
+         }, NR, eR), (0, fX.j)(null, null, pX, {
```

#### 131. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1387` → after: `L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1387) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1387)

```diff
-         }, pZ, qZ), (0, eJ.h)(null, null, vJ, {
+         }, bR, QR), (0, fX.j)(null, null, BX, {
```

#### 132. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1400` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1400) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1400)

```diff
-         }, jZ, IZ), (0, eJ.h)(null, null, zJ, {
+         }, TR, uR), (0, fX.j)(null, null, VX, {
```

#### 133. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1413)

```diff
-         }, wZ, LZ), (0, eJ.h)(null, null, QJ, {
+         }, jR, SR), (0, fX.j)(null, null, MX, {
```

#### 134. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1426` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1426) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1426)

```diff
-         }, AZ, bZ), (0, eJ.h)(null, null, VJ, {
+         }, zR, WR), (0, fX.j)(null, null, UX, {
```

#### 135. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1439` → after: `L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1439) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1439)

```diff
-         }, EZ, HZ), (0, eJ.h)(null, null, GJ, {
+         }, ZR, JR), (0, fX.j)(null, null, FX, {
```

#### 136. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1452)

```diff
-         }, aZ, vZ), (0, eJ.h)(null, null, kJ, {
+         }, pR, BR), (0, fX.j)(null, null, xX, {
```

#### 137. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1465)

```diff
-         }, zZ, QZ), (0, eJ.h)(null, null, dJ, {
+         }, VR, MR), (0, fX.j)(null, null, yX, {
```

#### 138. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1478` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1478) · [Before (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1478)

```diff
-         }, VZ, GZ), (0, eJ.h)(null, null, MJ, {
+         }, UR, FR), (0, fX.j)(null, null, kX, {
```

#### 139. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1491)

```diff
-         }, kZ, dZ), (0, eJ.h)(null, null, YJ, {
+         }, xR, yR), (0, fX.j)(null, null, mX, {
```

#### 140. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1504` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1504) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1504)

```diff
-         }, MZ, YZ), (0, eJ.h)(null, null, uJ, {
+         }, kR, mR), (0, fX.j)(null, null, vX, {
```

#### 141. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1517` → after: `L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1517) · [Before (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1517)

```diff
-         }, uZ, OZ), (0, eJ.h)(null, null, OJ, {
+         }, vR, KR), (0, fX.j)(null, null, KX, {
```

#### 142. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1530` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1530) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1530)

```diff
-         }, KZ, lZ), (0, eJ.h)(null, null, yJ, {
+         }, qR, lR), (0, fX.j)(null, null, DX, {
```

#### 143. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1549)

```diff
-       })(), JJ.TriangleFillMode = 0, JJ.WireFrameFillMode = 1, JJ.PointFillMode = 2, JJ.PointListDrawMode = 3, JJ.LineListDrawMode = 4, JJ.LineLoopDrawMode = 5, JJ.LineStripDrawMode = 6, JJ.TriangleStripDrawMode = 7, JJ.TriangleFanDrawMode = 8, JJ.ClockWiseSideOrientation = 0, JJ … [truncated]
+       })(), XX.TriangleFillMode = 0, XX.WireFrameFillMode = 1, XX.PointFillMode = 2, XX.PointListDrawMode = 3, XX.LineListDrawMode = 4, XX.LineLoopDrawMode = 5, XX.LineStripDrawMode = 6, XX.TriangleStripDrawMode = 7, XX.TriangleFanDrawMode = 8, XX.ClockWiseSideOrientation = 0, XX … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1557) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1557)

```diff
-     Object.getOwnPropertyDescriptor(qJ.prototype, "pluginManager") || Object.defineProperty(qJ.prototype, "pluginManager", (0, pJ.f)("Material", "pluginManager"))
+     Object.getOwnPropertyDescriptor(QX.prototype, "pluginManager") || Object.defineProperty(QX.prototype, "pluginManager", (0, bX.d)("Material", "pluginManager"))
```

#### 145. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1559)

```diff
-   42302: (JJ, ZJ, cJ) => {
+   42308: (XX, RX, CX) => {
```

#### 146. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1561) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1561)

```diff
-       e: () => sJ
+       d: () => aX
```

#### 147. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1563` → after: `L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1563) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1563)

```diff
-     var eJ = cJ(41858);
+     var fX = CX(41880);
```

#### 148. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1569` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1569) · [Before (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1569)

```diff
-         this._DiffuseTextureEnabled !== JJ && (this._DiffuseTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._DiffuseTextureEnabled !== XX && (this._DiffuseTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 149. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1575` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1575) · [Before (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1575)

```diff
-         this._BaseWeightTextureEnabled !== JJ && (this._BaseWeightTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._BaseWeightTextureEnabled !== XX && (this._BaseWeightTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 150. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1581)

```diff
-         this._BaseDiffuseRoughnessTextureEnabled !== JJ && (this._BaseDiffuseRoughnessTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._BaseDiffuseRoughnessTextureEnabled !== XX && (this._BaseDiffuseRoughnessTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 151. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1587` → after: `L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1587) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1587)

```diff
-         this._DetailTextureEnabled !== JJ && (this._DetailTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._DetailTextureEnabled !== XX && (this._DetailTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 152. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1593` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1593) · [Before (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1593)

```diff
-         this._DecalMapEnabled !== JJ && (this._DecalMapEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._DecalMapEnabled !== XX && (this._DecalMapEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 153. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1599` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1599) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1599)

```diff
-         this._AmbientTextureEnabled !== JJ && (this._AmbientTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._AmbientTextureEnabled !== XX && (this._AmbientTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 154. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1605` → after: `L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1605) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1605)

```diff
-         this._OpacityTextureEnabled !== JJ && (this._OpacityTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._OpacityTextureEnabled !== XX && (this._OpacityTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 155. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1611` → after: `L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1611) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1611)

```diff
-         this._ReflectionTextureEnabled !== JJ && (this._ReflectionTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._ReflectionTextureEnabled !== XX && (this._ReflectionTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 156. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1617` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1617) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1617)

```diff
-         this._EmissiveTextureEnabled !== JJ && (this._EmissiveTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._EmissiveTextureEnabled !== XX && (this._EmissiveTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 157. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1623` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1623) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1623)

```diff
-         this._SpecularTextureEnabled !== JJ && (this._SpecularTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._SpecularTextureEnabled !== XX && (this._SpecularTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 158. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1629) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1629)

```diff
-         this._BumpTextureEnabled !== JJ && (this._BumpTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._BumpTextureEnabled !== XX && (this._BumpTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 159. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1635` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1635) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1635)

```diff
-         this._LightmapTextureEnabled !== JJ && (this._LightmapTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._LightmapTextureEnabled !== XX && (this._LightmapTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 160. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1641` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1641) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1641)

```diff
-         this._RefractionTextureEnabled !== JJ && (this._RefractionTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._RefractionTextureEnabled !== XX && (this._RefractionTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 161. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1647)

```diff
-         this._ColorGradingTextureEnabled !== JJ && (this._ColorGradingTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._ColorGradingTextureEnabled !== XX && (this._ColorGradingTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 162. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1653` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1653) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1653)

```diff
-         this._FresnelEnabled !== JJ && (this._FresnelEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(4))
+         this._FresnelEnabled !== XX && (this._FresnelEnabled = XX, fX.e.MarkAllMaterialsAsDirty(4))
```

#### 163. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1659` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1659) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1659)

```diff
-         this._ClearCoatTextureEnabled !== JJ && (this._ClearCoatTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTextureEnabled !== XX && (this._ClearCoatTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 164. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1665` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1665) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1665)

```diff
-         this._ClearCoatBumpTextureEnabled !== JJ && (this._ClearCoatBumpTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatBumpTextureEnabled !== XX && (this._ClearCoatBumpTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 165. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1671` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1671) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1671)

```diff
-         this._ClearCoatTintTextureEnabled !== JJ && (this._ClearCoatTintTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTintTextureEnabled !== XX && (this._ClearCoatTintTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 166. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1677` → after: `L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1677) · [Before (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1677)

```diff
-         this._SheenTextureEnabled !== JJ && (this._SheenTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._SheenTextureEnabled !== XX && (this._SheenTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 167. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1683` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1683) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1683)

```diff
-         this._AnisotropicTextureEnabled !== JJ && (this._AnisotropicTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._AnisotropicTextureEnabled !== XX && (this._AnisotropicTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 168. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1689` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1689) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1689)

```diff
-         this._ThicknessTextureEnabled !== JJ && (this._ThicknessTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._ThicknessTextureEnabled !== XX && (this._ThicknessTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 169. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1695)

```diff
-         this._RefractionIntensityTextureEnabled !== JJ && (this._RefractionIntensityTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._RefractionIntensityTextureEnabled !== XX && (this._RefractionIntensityTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 170. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1701` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1701) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1701)

```diff
-         this._TranslucencyIntensityTextureEnabled !== JJ && (this._TranslucencyIntensityTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyIntensityTextureEnabled !== XX && (this._TranslucencyIntensityTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 171. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1707)

```diff
-         this._TranslucencyColorTextureEnabled !== JJ && (this._TranslucencyColorTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyColorTextureEnabled !== XX && (this._TranslucencyColorTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 172. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1713` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1713) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1713)

```diff
-         this._IridescenceTextureEnabled !== JJ && (this._IridescenceTextureEnabled = JJ, eJ.c.MarkAllMaterialsAsDirty(1))
+         this._IridescenceTextureEnabled !== XX && (this._IridescenceTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
```

#### 173. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1718)

```diff
-   42295: (JJ, ZJ, cJ) => {
+   42297: (XX, RX, CX) => {
```

#### 174. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1720-L1723` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1720) · [Before (L1720-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1720-L1723)

```diff
-       $: () => yJ,
-       A: () => wJ,
-       B: () => aJ,
-       F: () => vJ,
+       D: () => jX,
```

#### 175. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1725-L1727` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1722-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1722-L1723) · [Before (L1725-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1725-L1727)

```diff
-       K: () => SJ,
-       N: () => lJ,
-       P: () => MJ,
+       L: () => BX,
+       O: () => PX,
```

#### 176. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1731` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1726-L1727) · [Before (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1731)

```diff
-       W: () => QJ,
+       V: () => kX,
+       Y: () => xX,
```

#### 177. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1733` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1729) · [Before (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1733)

```diff
-       ab: () => DJ,
+       bb: () => TX,
```

#### 178. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1735-L1739` → after: `L1731-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1731-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1731-L1734) · [Before (L1735-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1735-L1739)

```diff
-       db: () => fJ,
-       f: () => LJ,
-       gb: () => rJ,
-       h: () => hJ,
-       hb: () => mJ,
+       cb: () => MX,
+       fb: () => YX,
+       g: () => SX,
+       j: () => dX,
```

#### 179. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1741` → after: `L1736-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1736-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1736-L1738) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1741)

```diff
-       l: () => pJ,
+       k: () => bX,
+       n: () => QX,
+       nb: () => IX,
```

#### 180. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1743` → after: `L1740-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1740-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1740-L1741) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1743)

```diff
-       p: () => HJ,
+       pb: () => OX,
+       r: () => iX,
```

#### 181. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1745-L1746` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1743) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1745-L1746)

```diff
-       t: () => tJ,
-       u: () => gJ,
+       sb: () => HX,
```

#### 182. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1750-L1754` → after: `L1750-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1750-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1750-L1754) · [Before (L1750-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1750-L1754)

```diff
-     var eJ = cJ(40256),
-       sJ = cJ(38604),
-       nJ = cJ(42145),
-       WJ = cJ(42298),
-       PJ = cJ(42302);
+     var fX = CX(40278),
+       aX = CX(38574),
+       nX = CX(42165),
+       AX = CX(42302),
+       oX = CX(42308);
```

#### 183. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1759` → after: `L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1759) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1759)

```diff
-         1 === JJ.mode && eJ.b.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), ZJ.setFloat("logarithmicDepthConstant", 2 / (Math.log(JJ.maxZ + 1) / Math.LN2))
+         1 === XX.mode && fX.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), RX.setFloat("logarithmicDepthConstant", 2 / (Math.log(XX.maxZ + 1) / Math.LN2))
```

#### 184. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1778) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1778)

```diff
-       cJ && JJ.fogEnabled && (!ZJ || ZJ.applyFog) && 0 !== JJ.fogMode && (cJ.setFloat4("vFogInfos", JJ.fogMode, JJ.fogStart, JJ.fogEnd, JJ.fogDensity), eJ ? (JJ.fogColor.toLinearSpaceToRef(FJ, JJ.TC().useExactSrgbConversions), cJ.setColor3("vFogColor", FJ)) : cJ.setColor3("vFogCo … [truncated]
+       CX && XX.fogEnabled && (!RX || RX.applyFog) && 0 !== XX.fogMode && (CX.setFloat4("vFogInfos", XX.fogMode, XX.fogStart, XX.fogEnd, XX.fogDensity), fX ? (XX.fogColor.toLinearSpaceToRef(LX, XX.gG().useExactSrgbConversions), CX.setColor3("vFogColor", LX)) : CX.setColor3("vFogCo … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1789-L1790` → after: `L1789-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1789-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1789-L1790) · [Before (L1789-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1789-L1790)

```diff
-       if (WJ > 0 && sJ.d.LastCreatedEngine) {
-         const PJ = sJ.d.LastCreatedEngine.getCaps().maxVertexAttribs,
+       if (AX > 0 && aX.b.LastCreatedEngine) {
+         const oX = aX.b.LastCreatedEngine.getCaps().maxVertexAttribs,
```

#### 186. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1799` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1799) · [Before (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1799)

```diff
-         for (let cJ = 0; cJ < WJ; cJ++) FJ && JJ.push("position" + cJ), iJ && JJ.push("normal" + cJ), hJ && JJ.push("tangent" + cJ), SJ && JJ.push("uv_" + cJ), RJ && JJ.push("uv2_" + cJ), CJ && JJ.push("color" + cJ), JJ.length > PJ && eJ.b.Error("Cannot add more vertex attributes … [truncated]
+         for (let CX = 0; CX < AX; CX++) LX && XX.push("position" + CX), cX && XX.push("normal" + CX), dX && XX.push("tangent" + CX), hX && XX.push("uv_" + CX), PX && XX.push("uv2_" + CX), GX && XX.push("color" + CX), XX.length > oX && fX.e.Error("Cannot add more vertex attributes … [truncated]
```

#### 187. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1826-L1827` → after: `L1826-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1826-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1826-L1827) · [Before (L1826-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1826-L1827)

```diff
-       if (JJ.texturesEnabled && sJ && PJ.e.ReflectionTextureEnabled) {
-         if (cJ.pJJ("reflectionMatrix", sJ.getReflectionTextureMatrix()), cJ.updateFloat2("vReflectionInfos", sJ.level * JJ.iblIntensity, SJ), xJ && sJ.boundingBoxSize) {
+       if (XX.texturesEnabled && aX && oX.d.ReflectionTextureEnabled) {
+         if (CX.I9("reflectionMatrix", aX.getReflectionTextureMatrix()), CX.updateFloat2("vReflectionInfos", aX.level * XX.iblIntensity, hX), iX && aX.boundingBoxSize) {
```

#### 188. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1851` → after: `L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1851) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1851)

```diff
-       if (eJ && PJ.e.ReflectionTextureEnabled) {
+       if (fX && oX.d.ReflectionTextureEnabled) {
```

#### 189. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1864)

```diff
-       ZJ.pJJ(cJ + "Matrix", eJ)
+       RX.I9(CX + "Matrix", fX)
```

#### 190. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1880` → after: `L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1880) · [Before (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1880)

```diff
-           nJ && (ZJ.setMatrices("mBones", nJ), cJ && JJ.rM().prePassRenderer && JJ.rM().prePassRenderer.getIndex(2) && (cJ.previousBones[JJ.uniqueId] || (cJ.previousBones[JJ.uniqueId] = nJ.slice()), ZJ.setMatrices("mPreviousBones", cJ.previousBones[JJ.uniqueId]), eJ = nJ, cJ.prev … [truncated]
+           nX && (RX.setMatrices("mBones", nX), CX && XX.Bx().prePassRenderer && XX.Bx().prePassRenderer.getIndex(2) && (CX.previousBones[XX.uniqueId] || (CX.previousBones[XX.uniqueId] = nX.slice()), RX.setMatrices("mPreviousBones", CX.previousBones[XX.uniqueId]), fX = nX, CX.prev … [truncated]
```

#### 191. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1896` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1896) · [Before (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1896)

```diff
-         AJ(ZJ.lightSources[WJ], WJ, JJ, cJ, "boolean" === typeof eJ ? eJ : eJ.SPECULARTERM, ZJ.receiveShadows)
+         zX(RX.lightSources[AX], AX, XX, CX, "boolean" === typeof fX ? fX : fX.SPECULARTERM, RX.receiveShadows)
```

#### 192. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1947` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1947) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1947)

```diff
-         const cJ = JJ.TC().getCaps().maxUniformBuffersPerShaderStage;
+         const CX = XX.gG().getCaps().maxUniformBuffersPerShaderStage;
```

#### 193. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1963-L1964` → after: `L1963-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1963-L1964) · [Before (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1963-L1964)

```diff
-           nJ || (nJ = new Set, EJ.set(JJ, nJ)), nJ.has(sJ) || (nJ.add(sJ), eJ.b.Warn(`maxSimultaneousLights is ${ZJ} but this engine supports at most ${cJ} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${sJ} lights affecting this mes … [truncated]
-         }(JJ.TC(), PJ, nJ, Math.min(ZJ.lightSources.length, PJ));
+           nX || (nX = new Set, ZX.set(XX, nX)), nX.has(aX) || (nX.add(aX), fX.e.Warn(`maxSimultaneousLights is ${RX} but this engine supports at most ${CX} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${aX} lights affecting this mes … [truncated]
+         }(XX.gG(), oX, nX, Math.min(RX.lightSources.length, oX));
```

#### 194. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1972` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1972) · [Before (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1972)

```diff
-       const hJ = JJ.TC().getCaps();
+       const dX = XX.gG().getCaps();
```

#### 195. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1980` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1980) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1980)

```diff
-       if (ZJ && PJ.e.ReflectionTextureEnabled) {
+       if (RX && oX.d.ReflectionTextureEnabled) {
```

#### 196. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1982-L1983` → after: `L1982-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1982-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L1982-L1983) · [Before (L1982-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L1982-L1983)

```diff
-         cJ._needNormals = !0, cJ.REFLECTION = !0, cJ.GAMMAREFLECTION = ZJ.gammaSpace, cJ.RGBDREFLECTION = ZJ.isRGBD, cJ.LODINREFLECTIONALPHA = ZJ.lodLevelInAlpha, cJ.LINEARSPECULARREFLECTION = ZJ.linearSpecularLOD, cJ.USEIRRADIANCEMAP = !1, cJ.LODBASEDMICROSFURACE = JJ.TC().getCa … [truncated]
-         const WJ = JJ.TC();
+         CX._needNormals = !0, CX.REFLECTION = !0, CX.GAMMAREFLECTION = RX.gammaSpace, CX.RGBDREFLECTION = RX.isRGBD, CX.LODINREFLECTIONALPHA = RX.lodLevelInAlpha, CX.LINEARSPECULARREFLECTION = RX.linearSpecularLOD, CX.USEIRRADIANCEMAP = !1, CX.LODBASEDMICROSFURACE = XX.gG().getCa … [truncated]
+         const AX = XX.gG();
```

#### 197. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2019)

```diff
-         case nJ.e.FALLOFF_GLTF:
+         case nX.d.FALLOFF_GLTF:
```

#### 198. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2022` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2022) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2022)

```diff
-         case nJ.e.FALLOFF_PHYSICAL:
+         case nX.d.FALLOFF_PHYSICAL:
```

#### 199. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2025` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2025) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2025)

```diff
-         case nJ.e.FALLOFF_STANDARD:
+         case nX.d.FALLOFF_STANDARD:
```

#### 200. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2035)

```diff
-       cJ.lightmapMode != nJ.e.LIGHTMAP_DEFAULT ? (PJ.lightmapMode = !0, sJ["LIGHTMAPEXCLUDED" + eJ] = !0, sJ["LIGHTMAPNOSPECULAR" + eJ] = cJ.lightmapMode == nJ.e.LIGHTMAP_SHADOWSONLY) : (sJ["LIGHTMAPEXCLUDED" + eJ] = !1, sJ["LIGHTMAPNOSPECULAR" + eJ] = !1)
+       CX.lightmapMode != nX.d.LIGHTMAP_DEFAULT ? (oX.lightmapMode = !0, aX["LIGHTMAPEXCLUDED" + fX] = !0, aX["LIGHTMAPNOSPECULAR" + fX] = CX.lightmapMode == nX.d.LIGHTMAP_SHADOWSONLY) : (aX["LIGHTMAPEXCLUDED" + fX] = !1, aX["LIGHTMAPNOSPECULAR" + fX] = !1)
```

#### 201. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2052` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2052) · [Before (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2052)

```diff
-       !1 !== nJ && (xJ = (0, WJ.k)(cJ, JJ, eJ)), eJ.DEPTHPREPASS !== !ZJ.getColorWrite() && (eJ.DEPTHPREPASS = !eJ.DEPTHPREPASS, xJ = !0), eJ.INSTANCES !== sJ && (eJ.INSTANCES = sJ, xJ = !0), eJ.THIN_INSTANCES !== PJ && (eJ.THIN_INSTANCES = PJ, xJ = !0), xJ && eJ.markAsUnprocesse … [truncated]
+       !1 !== nX && (iX = (0, AX.g)(CX, XX, fX)), fX.DEPTHPREPASS !== !RX.getColorWrite() && (fX.DEPTHPREPASS = !fX.DEPTHPREPASS, iX = !0), fX.INSTANCES !== aX && (fX.INSTANCES = aX, iX = !0), fX.THIN_INSTANCES !== oX && (fX.THIN_INSTANCES = oX, iX = !0), iX && fX.markAsUnprocesse … [truncated]
```

#### 202. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2065` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2065) · [Before (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2065)

```diff
-       for (let eJ = 1; eJ <= 6; ++eJ) ZJ["UV" + eJ] = !!ZJ._needUVs && JJ.isVerticesDataPresent(`uv${1===eJ?"":eJ}`);
+       for (let fX = 1; fX <= 6; ++fX) RX["UV" + fX] = !!RX._needUVs && XX.isVerticesDataPresent(`uv${1===fX?"":fX}`);
```

#### 203. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2070) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2070)

```diff
-       return JJ.isVerticesDataPresent("instanceColor") && (JJ.PnJ || JJ.hasThinInstances) && (ZJ.INSTANCESCOLOR = !0), sJ && function(JJ, ZJ) {
+       return XX.isVerticesDataPresent("instanceColor") && (XX.HaX || XX.hasThinInstances) && (RX.INSTANCESCOLOR = !0), aX && function(XX, RX) {
```

#### 204. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2077) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2077)

```diff
-             const sJ = JJ.rM(),
+             const aX = XX.Bx(),
```

#### 205. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2087` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2087) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2087)

```diff
-               const cJ = sJ.TC().getCaps().maxVertexUniformVectors;
+               const CX = aX.gG().getCaps().maxVertexUniformVectors;
```

#### 206. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2090)

```diff
-                   nJ = WJ ? uJ : YJ,
+                   nX = AX ? vX : mX,
```

#### 207. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2092` → after: `L2092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2092) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2092)

```diff
-                 (sJ > PJ || WJ && 3 * sJ > cJ) && (KJ.add(JJ.skeleton), eJ.b.Warn(`Skeleton "${JJ.skeleton.name}": ${JJ.skeleton.bones.length} bones stored as vertex uniforms use ${sJ} of ~${PJ} usable uniform vectors${WJ?" (multiview)":""} on a device reporting ${cJ}. This can e … [truncated]
+                 (aX > oX || AX && 3 * aX > CX) && (qX.add(XX.skeleton), fX.e.Warn(`Skeleton "${XX.skeleton.name}": ${XX.skeleton.bones.length} bones stored as vertex uniforms use ${aX} of ~${oX} usable uniform vectors${AX?" (multiview)":""} on a device reporting ${CX}. This can e … [truncated]
```

#### 208. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2116` → after: `L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2116) · [Before (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2116)

```diff
-       ZJ.ORDER_INDEPENDENT_TRANSPARENCY = JJ.useOrderIndependentTransparency && cJ, ZJ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !JJ.TC().getCaps().textureFloatLinearFiltering, eJ === ZJ.ORDER_INDEPENDENT_TRANSPARENCY && sJ === ZJ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || ZJ.markAsU … [truncated]
+       RX.ORDER_INDEPENDENT_TRANSPARENCY = XX.useOrderIndependentTransparency && CX, RX.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !XX.gG().getCaps().textureFloatLinearFiltering, fX === RX.ORDER_INDEPENDENT_TRANSPARENCY && aX === RX.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || RX.markAsU … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2219` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2219) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2219)

```diff
-   42308: (JJ, ZJ, cJ) => {
+   42316: (XX, RX, CX) => {
```

#### 210. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2221` → after: `L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2221) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2221)

```diff
-       c: () => nJ
+       d: () => nX
```

#### 211. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2223-L2225` → after: `L2223-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2223-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2223-L2225) · [Before (L2223-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2223-L2225)

```diff
-     var eJ = cJ(38579),
-       sJ = cJ(42243);
-     class nJ extends sJ.b {
+     var fX = CX(38547),
+       aX = CX(42258);
+     class nX extends aX.e {
```

#### 212. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2228` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2228) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2228)

```diff
-         super(JJ, ZJ, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new eJ.e, this._storeEffectOnSubMeshes = cJ
+         super(XX, RX, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new fX.b, this._storeEffectOnSubMeshes = CX
```

#### 213. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2234` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2234) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2234)

```diff
-         return !!JJ && (!this._storeEffectOnSubMeshes || (!JJ.TE || 0 === JJ.TE.length || this.isReadyForSubMesh(JJ, JJ.TE[0], ZJ)))
+         return !!XX && (!this._storeEffectOnSubMeshes || (!XX.yJ || 0 === XX.yJ.length || this.isReadyForSubMesh(XX, XX.yJ[0], RX)))
```

#### 214. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2238` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2238) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2238)

```diff
-         return !(this.checkReadyOnEveryCall || !JJ.effect || !ZJ || ZJ._renderId !== this.rM().getRenderId())
+         return !(this.checkReadyOnEveryCall || !XX.effect || !RX || RX._renderId !== this.Bx().getRenderId())
```

#### 215. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2247) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2247)

```diff
-         ZJ && this.bindForSubMesh(JJ, ZJ, ZJ.TE[0])
+         RX && this.bindForSubMesh(XX, RX, RX.yJ[0])
```

#### 216. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2252) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2252)

```diff
-         super._afterBind(JJ, ZJ, cJ), this.rM()._cachedEffect = ZJ, cJ ? cJ._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+         super._afterBind(XX, RX, CX), this.Bx()._cachedEffect = RX, CX ? CX._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 217. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2263` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2263) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2263)

```diff
-   42334: (JJ, ZJ, cJ) => {
+   42339: (XX, RX, CX) => {
```

#### 218. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2266` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2266) · [Before (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2266)

```diff
-       f: () => sJ
+       h: () => aX
```

#### 219. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2302)

```diff
-         const eJ = `vp_${cJ}_info`;
+         const fX = `vp_${CX}_info`;
```

#### 220. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2307` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2307) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2307)

```diff
-   42277: (JJ, ZJ, cJ) => {
+   42287: (XX, RX, CX) => {
```

#### 221. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2309-L2310` → after: `L2309-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2309-L2310) · [Before (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2309-L2310)

```diff
-       d: () => PJ,
-       h: () => xJ
+       e: () => oX,
+       i: () => iX
```

#### 222. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2312-L2314` → after: `L2312-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2312-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2312-L2314) · [Before (L2312-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2312-L2314)

```diff
-     var eJ = cJ(41949),
-       sJ = cJ(38579),
-       nJ = cJ(41952);
+     var fX = CX(41969),
+       aX = CX(38547),
+       nX = CX(41975);
```

#### 223. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2342` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2342) · [Before (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2342)

```diff
-         }))], (0, eJ.h)(JJ, null, ZJ, {
+         }))], (0, fX.j)(XX, null, RX, {
```

#### 224. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2352) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2352)

```diff
-         }, null, sJ), (0, eJ.h)(JJ, null, cJ, {
+         }, null, aX), (0, fX.j)(XX, null, CX, {
```

#### 225. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2367` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2367) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2367)

```diff
-         }), (0, eJ.i)(JJ, sJ)
+         }), (0, fX.k)(XX, aX)
```

#### 226. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2373-L2374` → after: `L2373-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2373-L2374) · [Before (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2373-L2374)

```diff
-       const PJ = new sJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         xJ = new sJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       const oX = new aX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         iX = new aX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 227. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2384-L2385` → after: `L2384-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2384-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2384-L2385) · [Before (L2384-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2384-L2385)

```diff
-       const PJ = new sJ.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         xJ = new sJ.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       const oX = new aX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         iX = new aX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 228. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2392` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2392) · [Before (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2392)

```diff
-   42248: (JJ, ZJ, cJ) => {
+   42265: (XX, RX, CX) => {
```

#### 229. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2394` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2394) · [Before (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2394)

```diff
-       d: () => iJ
+       b: () => cX
```

#### 230. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2396-L2401` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2396-L2401) · [Before (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2396-L2401)

```diff
-     var eJ, sJ = cJ(42085),
-       nJ = cJ(42253),
-       WJ = cJ(42261),
-       PJ = cJ(42277),
-       xJ = cJ(42286),
-       FJ = cJ(41835);
+     var fX, aX = CX(42111),
+       nX = CX(42271),
+       AX = CX(42279),
+       oX = CX(42287),
+       iX = CX(42292),
+       LX = CX(41861);
```

#### 231. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2414` → after: `L2414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2414) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2414)

```diff
-         return !cJ && ZJ && (this._drawWrappers[JJ] = cJ = new xJ.d(this._mesh.rM().TC())), cJ
+         return !CX && RX && (this._drawWrappers[XX] = CX = new iX.c(this._mesh.Bx().gG())), CX
```

#### 232. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2453` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2453) · [Before (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2453)

```diff
-         this.materialIndex = JJ, this.verticesStart = ZJ, this.verticesCount = cJ, this.indexStart = eJ, this.indexCount = sJ, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+         this.materialIndex = XX, this.verticesStart = RX, this.verticesCount = CX, this.indexStart = fX, this.indexCount = aX, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 233. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2459` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2459) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2459)

```diff
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.TY() : this._boundingInfo
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.Zk() : this._boundingInfo
```

#### 234. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2480)

```diff
-         if (!ZJ) return JJ && this._mesh.rM()._hasDefaultMaterial ? this._mesh.rM().defaultMaterial : null;
+         if (!RX) return XX && this._mesh.Bx()._hasDefaultMaterial ? this._mesh.Bx().defaultMaterial : null;
```

#### 235. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2493-L2494` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2493-L2494) · [Before (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2493-L2494)

```diff
-         if (JJ || (JJ = this._renderingMesh.getVerticesData(sJ.j.PositionKind)), !JJ) return this._boundingInfo = this._mesh.TY(), this;
-         const ZJ = this._renderingMesh.cnJ();
+         if (XX || (XX = this._renderingMesh.getVerticesData(aX.i.PositionKind)), !XX) return this._boundingInfo = this._mesh.Zk(), this;
+         const RX = this._renderingMesh.laX();
```

#### 236. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2497)

```diff
-           const JJ = this._renderingMesh.TY();
+           const XX = this._renderingMesh.Zk();
```

#### 237. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2502` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2502) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2502)

```diff
-         } else cJ = (0, PJ.d)(JJ, ZJ, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         } else CX = (0, oX.e)(XX, RX, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
```

#### 238. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2506` → after: `L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2506) · [Before (L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2506)

```diff
-         return this.TY()._checkCollision(JJ)
+         return this.Zk()._checkCollision(XX)
```

#### 239. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2509-L2510` → after: `L2509-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2509-L2510) · [Before (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2509-L2510)

```diff
-         let ZJ = this.TY();
-         return ZJ || (this.refreshBoundingInfo(), ZJ = this.TY()), ZJ && ZJ.update(JJ), this
+         let RX = this.Zk();
+         return RX || (this.refreshBoundingInfo(), RX = this.Zk()), RX && RX.update(XX), this
```

#### 240. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2513)

```diff
-         const ZJ = this.TY();
+         const RX = this.Zk();
```

#### 241. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2517` → after: `L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2517) · [Before (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2517)

```diff
-         const ZJ = this.TY();
+         const RX = this.Zk();
```

#### 242. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2537` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2537) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2537)

```diff
-         const ZJ = this.TY();
+         const RX = this.Zk();
```

#### 243. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2541` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2541) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2541)

```diff
-         const nJ = this.et();
+         const nX = this.RN();
```

#### 244. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2562` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2562) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2562)

```diff
-           if (!(iJ < 0) && ((sJ || !WJ || iJ < WJ.distance) && (WJ = new nJ.c(null, null, iJ), WJ.faceId = PJ / 2, sJ))) break
+           if (!(cX < 0) && ((aX || !AX || cX < AX.distance) && (AX = new nX.d(null, null, cX), AX.faceId = oX / 2, aX))) break
```

#### 245. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2572` → after: `L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2572) · [Before (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2572)

```diff
-           if (!(FJ < 0) && ((sJ || !WJ || FJ < WJ.distance) && (WJ = new nJ.c(null, null, FJ), WJ.faceId = PJ / 2, sJ))) break
+           if (!(LX < 0) && ((aX || !AX || LX < AX.distance) && (AX = new nX.d(null, null, LX), AX.faceId = oX / 2, aX))) break
```

#### 246. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2622` → after: `L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2622) · [Before (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2622)

```diff
-           const JJ = this.TY();
+           const XX = this.Zk();
```

#### 247. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2630-L2632` → after: `L2630-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2630-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2630-L2632) · [Before (L2630-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2630-L2632)

```diff
-         this._linesIndexBuffer && (this._mesh.rM().TC()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const ZJ = this._mesh.TE.indexOf(this);
-         this._mesh.TE.splice(ZJ, 1), this.resetDrawCache(void 0, JJ)
+         this._linesIndexBuffer && (this._mesh.Bx().gG()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const RX = this._mesh.yJ.indexOf(this);
+         this._mesh.yJ.splice(RX, 1), this.resetDrawCache(void 0, XX)
```

#### 248. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/298.js#L2641) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/298.js#L2641)

```diff
-         const xJ = (sJ || eJ).cnJ();
+         const iX = (aX || fX).laX();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   54177: (JJ, ZJ, cJ) => {
+   53972: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L6)

```diff
-       e: () => eJ
+       d: () => fX
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L11)

```diff
-   54155: (JJ, ZJ, cJ) => {
+   53947: (XX, RX, CX) => {
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L13)

```diff
-       d: () => xJ
+       c: () => iX
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L15-L19` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L15-L19) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L15-L19)

```diff
-     var eJ = cJ(41949),
-       sJ = cJ(41952),
-       nJ = cJ(38579),
-       WJ = cJ(42213),
-       PJ = cJ(42170);
+     var fX = CX(41969),
+       aX = CX(41975),
+       nX = CX(38547),
+       AX = CX(42222),
+       oX = CX(42190);
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L22)

```diff
-       let ZJ, cJ, xJ, FJ, iJ = WJ.c,
+       let RX, CX, iX, LX, cX = AX.b,
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L26)

```diff
-           super(...arguments), this._position = (0, eJ.i)(this, hJ), this._needProjectionMatrixCompute = !0, this._viewMatrix = nJ.e.Identity(), this._projectionMatrix = nJ.e.Identity()
+           super(...arguments), this._position = (0, fX.k)(this, dX), this._needProjectionMatrixCompute = !0, this._viewMatrix = nX.b.Identity(), this._projectionMatrix = nX.b.Identity()
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L59)

```diff
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = nJ.o.Zero()), nJ.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = nX.r.Zero()), nX.r.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L71)

```diff
-           return this.direction = nJ.o.Normalize(JJ.subtract(this.position)), this.direction
+           return this.direction = nX.r.Normalize(XX.subtract(this.position)), this.direction
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L75-L77` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L75-L77) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L75-L77)

```diff
-           const JJ = nJ.o.Cross(this.direction, PJ.c.Y),
-             ZJ = nJ.o.Cross(JJ, this.direction);
-           return nJ.o.RotationFromAxis(JJ, ZJ, this.direction)
+           const XX = nX.r.Cross(this.direction, oX.c.Y),
+             RX = nX.r.Cross(XX, this.direction);
+           return nX.r.RotationFromAxis(XX, RX, this.direction)
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L89)

```diff
-           super._initCache(), this._cache.position = nJ.o.Zero()
+           super._initCache(), this._cache.position = nX.r.Zero()
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L95)

```diff
-           return !JJ && this.isSynchronized() ? (this._currentRenderId = this.rM().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.yV(this.position), this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), nJ.e.TranslationToRef(this.position.x,  … [truncated]
+           return !XX && this.isSynchronized() ? (this._currentRenderId = this.Bx().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.YV(this.position), this._worldMatrix || (this._worldMatrix = nX.b.Identity()), nX.b.TranslationToRef(this.position.x,  … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L110)

```diff
-           const ZJ = nJ.k.Jt[0];
+           const RX = nX.m.tG[0];
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L112-L114` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L112-L114) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L112-L114)

```diff
-           this.computeTransformedInformation() && (cJ = this.transformedPosition), nJ.o.NormalizeToRef(this.getShadowDirection(JJ), ZJ), 1 === Math.abs(nJ.o.Dot(ZJ, nJ.o.Up())) && (ZJ.z = 1e-13);
-           const eJ = nJ.k.Jt[1];
-           return cJ.addToRef(ZJ, eJ), nJ.e.LookAtLHToRef(cJ, eJ, nJ.o.Up(), this._viewMatrix), this._viewMatrix
+           this.computeTransformedInformation() && (CX = this.transformedPosition), nX.r.NormalizeToRef(this.getShadowDirection(XX), RX), 1 === Math.abs(nX.r.Dot(RX, nX.r.Up())) && (RX.z = 1e-13);
+           const fX = nX.m.tG[1];
+           return CX.addToRef(RX, fX), nX.b.LookAtLHToRef(CX, fX, nX.r.Up(), this._viewMatrix), this._viewMatrix
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L121)

```diff
-         ZJ = [(0, sJ.F)()], cJ = [(0, sJ.F)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, ZJ, {
+         RX = [(0, aX.G)()], CX = [(0, aX.G)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], (0, fX.j)(XX, null, RX, {
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L131)

```diff
-         }, null, hJ), (0, eJ.h)(JJ, null, cJ, {
+         }, null, dX), (0, fX.j)(XX, null, CX, {
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L141)

```diff
-         }, null, hJ), (0, eJ.h)(JJ, null, xJ, {
+         }, null, dX), (0, fX.j)(XX, null, iX, {
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L151)

```diff
-         }, null, hJ), (0, eJ.h)(JJ, null, FJ, {
+         }, null, dX), (0, fX.j)(XX, null, LX, {
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L170)

```diff
-   54168: (JJ, ZJ, cJ) => {
+   53970: (XX, RX, CX) => {
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L174-L175` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L174-L175) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L174-L175)

```diff
-     var eJ = cJ(42449);
-     class sJ extends eJ.f {
+     var fX = CX(42447);
+     class aX extends fX.e {
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L185)

```diff
-         super(null, nJ, !WJ, PJ, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, iJ), this.format = sJ, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== FJ || (xJ = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== FJ || (xJ = … [truncated]
+         super(null, nX, !AX, oX, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, cX), this.format = aX, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== LX || (iX = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== LX || (iX = … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L195)

```diff
-         const JJ = new sJ(null, this.getSize().width, this.getSize().height, this.format, this.rM(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         const XX = new aX(null, this.getSize().width, this.getSize().height, this.format, this.Bx(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L222)

```diff
-           xJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eJ.f.TRILINEAR_SAMPLINGMODE;
+           iX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fX.e.TRILINEAR_SAMPLINGMODE;
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L228)

```diff
-           xJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eJ.f.TRILINEAR_SAMPLINGMODE;
+           iX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fX.e.TRILINEAR_SAMPLINGMODE;
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L233)

```diff
-   54212: (JJ, ZJ, cJ) => {
+   54006: (XX, RX, CX) => {
```

#### 26. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L235)

```diff
-       e: () => eJ.e
+       b: () => fX.e
```

#### 27. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L237)

```diff
-     var eJ = cJ(42403);
+     var fX = CX(42414);
```

#### 28. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L240)

```diff
-   54157: (JJ, ZJ, cJ) => {
+   53956: (XX, RX, CX) => {
```

#### 29. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L242)

```diff
-       c: () => eJ.e
+       d: () => fX.b
```

#### 30. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L244-L245) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L244-L245)

```diff
-     var eJ = cJ(42428);
-     (0, eJ.g)()
+     var fX = CX(42438);
+     (0, fX.e)()
```

#### 31. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L247)

```diff
-   42428: (JJ, ZJ, cJ) => {
+   42438: (XX, RX, CX) => {
```

#### 32. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L249-L250` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L249-L250) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L249-L250)

```diff
-       e: () => SJ,
-       g: () => tJ
+       b: () => hX,
+       e: () => NX
```

#### 33. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L252-L259` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L252-L259) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L252-L259)

```diff
-     var eJ, sJ, nJ = cJ(38702),
-       WJ = cJ(42085),
-       PJ = cJ(42366),
-       xJ = cJ(42435),
-       FJ = cJ(42243),
-       iJ = cJ(42440),
-       hJ = cJ(41835);
-     class SJ extends PJ.b {
+     var fX, aX, nX = CX(38664),
+       AX = CX(42111),
+       oX = CX(42381),
+       iX = CX(42441),
+       LX = CX(42258),
+       cX = CX(42445),
+       dX = CX(41861);
+     class hX extends oX.e {
```

#### 34. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L270)

```diff
-           attributes: [WJ.j.PositionKind],
+           attributes: [AX.i.PositionKind],
```

#### 35. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L277)

```diff
-         if (this.useVertexAlpha ? xJ.defines.push("#define VERTEXALPHA") : xJ.needAlphaBlending = !1, this.useVertexColor ? (xJ.defines.push("#define VERTEXCOLOR"), xJ.attributes.push(WJ.j.ColorKind)) : (xJ.uniforms.push("color"), this._color4 = new nJ.f), PJ) this.material = PJ;
+         if (this.useVertexAlpha ? iX.defines.push("#define VERTEXALPHA") : iX.needAlphaBlending = !1, this.useVertexColor ? (iX.defines.push("#define VERTEXCOLOR"), iX.attributes.push(AX.i.ColorKind)) : (iX.uniforms.push("color"), this._color4 = new nX.d), oX) this.material = oX;
```

#### 36. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L279-L280` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L279-L280) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L279-L280)

```diff
-           this.rM().TC().isWebGPU && !SJ.ForceGLSL && (this._shaderLanguage = 1), xJ.shaderLanguage = this._shaderLanguage, xJ.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([cJ.e(663).then((() => cJ(55195))), cJ.e(669).then((() => cJ(55200)))]) : await Promise.all([cJ.e(645).then((() => cJ(55203))), cJ.e(651).then((() => cJ(55210)))])
+           this.Bx().gG().isWebGPU && !hX.ForceGLSL && (this._shaderLanguage = 1), iX.shaderLanguage = this._shaderLanguage, iX.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([CX.e(663).then((() => CX(54955))), CX.e(669).then((() => CX(54959)))]) : await Promise.all([CX.e(645).then((() => CX(54965))), CX.e(651).then((() => CX(54967)))])
```

#### 37. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L282)

```diff
-           const JJ = new iJ.r("colorShader", this.rM(), "color", xJ, !1);
+           const XX = new cX.r("colorShader", this.Bx(), "color", iX, !1);
```

#### 38. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L299)

```diff
-         this._setMaterial(JJ), this.material && (this.material.fillMode = FJ.b.LineListDrawMode, this.material.disableLighting = !0)
+         this._setMaterial(XX), this.material && (this.material.fillMode = LX.e.LineListDrawMode, this.material.disableLighting = !0)
```

#### 39. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L320-L321` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L320-L321) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L320-L321)

```diff
-         const eJ = this.rM().TC();
-         return this._unIndexed ? eJ.drawArraysType(FJ.b.LineListDrawMode, JJ.verticesStart, JJ.verticesCount, cJ) : eJ.drawElementsType(FJ.b.LineListDrawMode, JJ.indexStart, JJ.indexCount, cJ), this
+         const fX = this.Bx().gG();
+         return this._unIndexed ? fX.drawArraysType(LX.e.LineListDrawMode, XX.verticesStart, XX.verticesCount, CX) : fX.drawElementsType(LX.e.LineListDrawMode, XX.indexStart, XX.indexCount, CX), this
```

#### 40. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L332)

```diff
-           return cJ.source = this, new SJ(JJ, this.rM(), cJ.parent, cJ.source, cJ.doNotCloneChildren)
+           return CX.source = this, new hX(XX, this.Bx(), CX.parent, CX.source, CX.doNotCloneChildren)
```

#### 41. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L334)

```diff
-         return new SJ(JJ, this.rM(), ZJ, this, cJ)
+         return new hX(XX, this.Bx(), RX, this, CX)
```

#### 42. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L338-L340` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L338-L340) · [Before (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L338-L340)

```diff
-         if (this.mY) {
-           ZJ.mY = {};
-           for (const JJ in this.mY) ZJ.mY[JJ] = this.mY[JJ]
+         if (this.zk) {
+           RX.zk = {};
+           for (const XX in this.zk) RX.zk[XX] = this.zk[XX]
```

#### 43. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L345)

```diff
-         super.serialize(JJ), JJ.color = this.color.gsJ(), JJ.alpha = this.alpha
+         super.serialize(XX), XX.color = this.color.CaX(), XX.alpha = this.alpha
```

#### 44. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L353)

```diff
-     class RJ extends xJ.e {
+     class PX extends iX.b {
```

#### 45. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/299.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/299.js#L364)

```diff
-       CJ || (CJ = !0, PJ.b._LinesMeshParser = (JJ, ZJ) => SJ.Parse(JJ, ZJ))
+       GX || (GX = !0, oX.e._LinesMeshParser = (XX, RX) => hX.Parse(XX, RX))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   42440: (JJ, ZJ, cJ) => {
+   42445: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L9-L10)

```diff
-       l: () => IJ,
-       p: () => qJ,
+       o: () => QX,
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L13-L25` → after: `L13-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L13-L25) · [Before (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L13-L25)

```diff
-     var eJ = cJ(41968),
-       sJ = cJ(42035),
-       nJ = cJ(38579),
-       WJ = cJ(42085),
-       PJ = cJ(42449),
-       xJ = cJ(42314),
-       FJ = cJ(41992),
-       iJ = cJ(42308),
-       hJ = cJ(38604),
-       SJ = cJ(42298),
-       RJ = cJ(42295),
-       CJ = cJ(42334),
-       tJ = cJ(38627);
+     var fX = CX(41994),
+       aX = CX(42062),
+       nX = CX(38547),
+       AX = CX(42111),
+       oX = CX(42447),
+       iX = CX(42322),
+       LX = CX(42025),
+       cX = CX(42316),
+       dX = CX(38574),
+       hX = CX(42302),
+       PX = CX(42297),
+       GX = CX(42339),
+       NX = CX(38593);
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L30)

```diff
-     class pJ extends iJ.c {
+     class bX extends cX.d {
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L33)

```diff
-         super(JJ, ZJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
+         super(XX, RX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L175-L176` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L175-L176) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L175-L176)

```diff
-         const nJ = this.rM(),
-           PJ = nJ.TC(),
+         const nX = this.Bx(),
+           oX = nX.gG(),
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L186)

```diff
-           const JJ = 0 === this._options.defines[sJ].indexOf("#define") ? this._options.defines[sJ] : `#define ${this._options.defines[sJ]}`;
+           const XX = 0 === this._options.defines[aX].indexOf("#define") ? this._options.defines[aX] : `#define ${this._options.defines[aX]}`;
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L190-L191` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L190-L191) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L190-L191)

```diff
-         if (JJ && JJ.isVerticesDataPresent(WJ.j.ColorKind) && (-1 === iJ.indexOf(WJ.j.ColorKind) && iJ.push(WJ.j.ColorKind), FJ.push("#define VERTEXCOLOR")), ZJ && (FJ.push("#define INSTANCES"), (0, RJ.jb)(iJ, this._materialHelperNeedsPreviousMatrices), JJ?.hasThinInstances && (F … [truncated]
-           iJ.push(WJ.j.MatricesIndicesKind), iJ.push(WJ.j.MatricesWeightsKind), JJ.numBoneInfluencers > 4 && (iJ.push(WJ.j.MatricesIndicesExtraKind), iJ.push(WJ.j.MatricesWeightsExtraKind));
+         if (XX && XX.isVerticesDataPresent(AX.i.ColorKind) && (-1 === cX.indexOf(AX.i.ColorKind) && cX.push(AX.i.ColorKind), LX.push("#define VERTEXCOLOR")), RX && (LX.push("#define INSTANCES"), (0, PX.wb)(cX, this._materialHelperNeedsPreviousMatrices), XX?.hasThinInstances && (L … [truncated]
+           cX.push(AX.i.MatricesIndicesKind), cX.push(AX.i.MatricesWeightsKind), XX.numBoneInfluencers > 4 && (cX.push(AX.i.MatricesIndicesExtraKind), cX.push(AX.i.MatricesWeightsExtraKind));
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L193)

```diff
-           FJ.push("#define NUM_BONE_INFLUENCERS " + JJ.numBoneInfluencers), hJ = new xJ.e, hJ.addCPUSkinningFallback(0, JJ), ZJ.isUsingTextureForMatrices ? (FJ.push("#define BONETEXTURE"), -1 === pJ.indexOf("boneTextureInfo") && pJ.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+           LX.push("#define NUM_BONE_INFLUENCERS " + XX.numBoneInfluencers), dX = new iX.c, dX.addCPUSkinningFallback(0, XX), RX.isUsingTextureForMatrices ? (LX.push("#define BONETEXTURE"), -1 === bX.indexOf("boneTextureInfo") && bX.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L203)

```diff
-           IJ = (0, RJ.K)(wJ, FJ, iJ, JJ, !0, sJ, eJ, ZJ, cJ, nJ), wJ.isUsingTextureForTargets && (-1 === pJ.indexOf("morphTargetTextureIndices") && pJ.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+           uX = (0, PX.R)(jX, LX, cX, XX, !0, aX, fX, RX, CX, nX), jX.isUsingTextureForTargets && (-1 === bX.indexOf("morphTargetTextureIndices") && bX.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L213)

```diff
-         JJ && this.needAlphaTestingForMesh(JJ) && FJ.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, SJ.c)(pJ), (0, SJ.o)(this, nJ, FJ)), nJ.fogEnabled && JJ?.applyFog && nJ.fogMode !== sJ.h.FOGMODE_NONE && (FJ.push("#define FOG"), -1 === pJ.indexOf("view") & … [truncated]
+         XX && this.needAlphaTestingForMesh(XX) && LX.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, hX.d)(bX), (0, hX.h)(this, nX, LX)), nX.fogEnabled && XX?.applyFog && nX.fogMode !== aX.g.FOGMODE_NONE && (LX.push("#define FOG"), -1 === bX.indexOf("view") & … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L217-L218` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L217-L218) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L217-L218)

```diff
-           JJ && (this._vertexPullingMetadata = (0, CJ.f)(JJ), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((JJ, ZJ) => {
-             pJ.push(`vp_${ZJ}_info`)
+           XX && (this._vertexPullingMetadata = (0, GX.h)(XX), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((XX, RX) => {
+             bX.push(`vp_${RX}_info`)
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L243)

```diff
-         }, PJ), eJ ? cJ.setEffect(aJ, HJ, this._materialContext) : AJ && AJ.setEffect(aJ, HJ), this._onEffectCreatedObservable && (gJ.effect = aJ, gJ.subMesh = cJ ?? JJ?.TE[0] ?? null, this._onEffectCreatedObservable.notifyObservers(gJ))), AJ._wasPreviouslyUsingInstances = !!ZJ,  … [truncated]
+         }, oX), fX ? CX.setEffect(pX, JX, this._materialContext) : zX && zX.setEffect(pX, JX), this._onEffectCreatedObservable && (eX.effect = pX, eX.subMesh = CX ?? XX?.yJ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(eX))), zX._wasPreviouslyUsingInstances = !!RX,  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L249)

```diff
-         const sJ = this.rM(); - 1 !== eJ.indexOf("worldView") && (JJ.multiplyToRef(sJ.getViewMatrix(), this._cachedWorldViewMatrix), cJ.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== eJ.indexOf("worldViewProjection") && (JJ.multiplyToRef(sJ.getTransformMatrix(), thi … [truncated]
+         const aX = this.Bx(); - 1 !== fX.indexOf("worldView") && (XX.multiplyToRef(aX.getViewMatrix(), this._cachedWorldViewMatrix), CX.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== fX.indexOf("worldViewProjection") && (XX.multiplyToRef(aX.getTransformMatrix(), thi … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L258)

```diff
-         const WJ = this.rM();
+         const AX = this.Bx();
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L262)

```diff
-         if (nJ && PJ && PJ.length > 0 && WJ.TC().supportsUniformBuffers)
+         if (nX && oX && oX.length > 0 && AX.gG().supportsUniformBuffers)
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L269)

```diff
-                 (0, RJ.u)(nJ, WJ.getSceneUniformBuffer()), WJ.finalizeSceneUbo(), xJ = !0
+                 (0, PX.v)(nX, AX.getSceneUniformBuffer()), AX.finalizeSceneUbo(), iX = !0
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L275)

```diff
-           for (JJ in xJ || -1 === this._options.uniforms.indexOf("view") || nJ.setMatrix("view", WJ.getViewMatrix()), xJ || -1 === this._options.uniforms.indexOf("projection") || nJ.setMatrix("projection", WJ.getProjectionMatrix()), xJ || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (XX in iX || -1 === this._options.uniforms.indexOf("view") || nX.setMatrix("view", AX.getViewMatrix()), iX || -1 === this._options.uniforms.indexOf("projection") || nX.setMatrix("projection", AX.getProjectionMatrix()), iX || -1 === this._options.uniforms.indexOf("vi … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L305)

```diff
-           const cJ = WJ.TC(),
+           const CX = AX.gG(),
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L317)

```diff
-           (0, RJ.t)(ZJ, nJ), ZJ.morphTargetManager && ZJ.morphTargetManager.isUsingTextureForTargets && ZJ.morphTargetManager._bind(nJ);
+           (0, PX.s)(RX, nX), RX.morphTargetManager && RX.morphTargetManager.isUsingTextureForTargets && RX.morphTargetManager._bind(nX);
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L350)

```diff
-         const ZJ = eJ.e.Clone((() => new pJ(JJ, this.rM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         const RX = fX.d.Clone((() => new bX(XX, this.Bx(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L404)

```diff
-         const JJ = eJ.e.Serialize(this);
+         const XX = fX.d.Serialize(this);
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L438-L439` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L438-L439) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L438-L439)

```diff
-         for (ZJ in JJ.quaternions = {}, this._quaternions) JJ.quaternions[ZJ] = this._quaternions[ZJ].gsJ();
-         for (ZJ in JJ.matrices = {}, this._matrices) JJ.matrices[ZJ] = this._matrices[ZJ].gsJ();
+         for (RX in XX.quaternions = {}, this._quaternions) XX.quaternions[RX] = this._quaternions[RX].CaX();
+         for (RX in XX.matrices = {}, this._matrices) XX.matrices[RX] = this._matrices[RX].CaX();
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L452)

```diff
-       const sJ = eJ.e.Parse((() => new pJ(JJ.name, ZJ, JJ.shaderPath, JJ.options, JJ.storeEffectOnSubMeshes)), JJ, ZJ, cJ);
+       const aX = fX.d.Parse((() => new bX(XX.name, RX, XX.shaderPath, XX.options, XX.storeEffectOnSubMeshes)), XX, RX, CX);
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L454)

```diff
-       for (WJ in JJ.stencil && sJ.stencil.parse(JJ.stencil, ZJ, cJ), JJ.textures) sJ.setTexture(WJ, PJ.f.Parse(JJ.textures[WJ], ZJ, cJ));
+       for (AX in XX.stencil && aX.stencil.parse(XX.stencil, RX, CX), XX.textures) aX.setTexture(AX, oX.e.Parse(XX.textures[AX], RX, CX));
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L458)

```diff
-         for (let JJ = 0; JJ < eJ.length; JJ++) nJ.push(PJ.f.Parse(eJ[JJ], ZJ, cJ));
+         for (let XX = 0; XX < fX.length; XX++) nX.push(oX.e.Parse(fX[XX], RX, CX));
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L524)

```diff
-       for (WJ in JJ.matrices) sJ.setMatrix(WJ, nJ.e.FromArray(JJ.matrices[WJ]));
+       for (AX in XX.matrices) aX.setMatrix(AX, nX.b.FromArray(XX.matrices[AX]));
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L538)

```diff
-         const WJ = new FJ.b;
+         const AX = new LX.c;
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L542)

```diff
-               const ZJ = qJ(JSON.parse(WJ.responseText), cJ || hJ.d.LastCreatedScene, eJ);
+               const RX = QX(JSON.parse(AX.responseText), CX || dX.b.LastCreatedScene, fX);
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L552)

```diff
-         const WJ = new FJ.b;
+         const AX = new LX.c;
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/300.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/300.js#L557)

```diff
-                 nJ = qJ(JSON.parse(eJ.shaderMaterial), ZJ || hJ.d.LastCreatedScene, cJ);
+                 nX = QX(JSON.parse(fX.shaderMaterial), RX || dX.b.LastCreatedScene, CX);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   42462: (JJ, ZJ, cJ) => {
+   42461: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L8-L9)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(1116),
+     var fX = CX(58),
+       aX = CX(1189),
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L33)

```diff
-       return `${ZJ}:${cJ}`
+       return `${RX}:${CX}`
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L78-L79)

```diff
-       const eJ = null !== (ZJ = /^(?:Key|Digit)(.)$/.exec(JJ)) && void 0 !== ZJ ? ZJ : /^Numpad(.+)$/.exec(JJ);
-       return null !== eJ ? JJ.startsWith("Numpad") ? `Num ${eJ[1]}` : eJ[1] : JJ
+       const fX = null !== (RX = /^(?:Key|Digit)(.)$/.exec(XX)) && void 0 !== RX ? RX : /^Numpad(.+)$/.exec(XX);
+       return null !== fX ? XX.startsWith("Numpad") ? `Num ${fX[1]}` : fX[1] : XX
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L83)

```diff
-     var gJ = cJ(1317);
+     var eX = CX(1373);
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L91)

```diff
-       return cJ > 0 ? `${cJ}:${String(eJ).padStart(2,"0")}:${sJ}` : `${eJ}:${sJ}`
+       return CX > 0 ? `${CX}:${String(fX).padStart(2,"0")}:${aX}` : `${fX}:${aX}`
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L150-L151)

```diff
-             const PJ = (null !== (WJ = ZJ.current) && void 0 !== WJ ? WJ : JJ.getPositionMs()) / Math.max(1, JJ.timeline.durationMs) * 100;
-             PJ !== sJ && (sJ = PJ, cJ.current.style.setProperty("--brv-position", `${PJ}%`))
+             const oX = (null !== (AX = RX.current) && void 0 !== AX ? AX : XX.getPositionMs()) / Math.max(1, XX.timeline.durationMs) * 100;
+             oX !== aX && (aX = oX, CX.current.style.setProperty("--brv-position", `${oX}%`))
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L232)

```diff
-             }, ZJ.push(JJ)), JJ.endMs = eJ.atMs, JJ.counts.set(eJ.code, (null !== (cJ = JJ.counts.get(eJ.code)) && void 0 !== cJ ? cJ : 0) + 1)
+             }, RX.push(XX)), XX.endMs = fX.atMs, XX.counts.set(fX.code, (null !== (CX = XX.counts.get(fX.code)) && void 0 !== CX ? CX : 0) + 1)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L268)

```diff
-           return uJ.px >= MJ(JJ.atMs) - pJ && uJ.px <= MJ(null !== (ZJ = JJ.endMs) && void 0 !== ZJ ? ZJ : JJ.atMs) + pJ
+           return vX.px >= kX(XX.atMs) - bX && vX.px <= kX(null !== (RX = XX.endMs) && void 0 !== RX ? RX : XX.atMs) + bX
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L302)

```diff
-                 left: `${ZJ}%`,
+                 left: `${RX}%`,
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L311)

```diff
-                 left: `${ZJ}%`,
+                 left: `${RX}%`,
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L333)

```diff
-               className: `brv-marker brv-marker-${JJ.kind}${sJ?" brv-marker-range":""}`,
+               className: `brv-marker brv-marker-${XX.kind}${aX?" brv-marker-range":""}`,
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L335-L336` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L335-L336) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L335-L336)

```diff
-                 left: `${eJ}%`,
-                 width: sJ ? dJ(null !== (cJ = JJ.endMs) && void 0 !== cJ ? cJ : JJ.atMs) - eJ + "%" : void 0
+                 left: `${fX}%`,
+                 width: aX ? yX(null !== (CX = XX.endMs) && void 0 !== CX ? CX : XX.atMs) - fX + "%" : void 0
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L347)

```diff
-           children: [qJ(uJ.positionMs), null !== OJ && ` \xb7 ${iJ.fps(OJ)}`, void 0 !== lJ && ` \xb7 ${IJ(lJ,iJ)}`, KJ && ` \xb7 ${iJ.videoGap}`, void 0 !== NJ && ` \xb7 ${iJ.unboundKeys((yJ=NJ.keys,yJ.map((JJ=>{let[ZJ,cJ]=JJ;return cJ>1?`${RJ(ZJ)} \xd7${cJ}`:RJ(ZJ)})).join(", " … [truncated]
+           children: [QX(vX.positionMs), null !== KX && ` \xb7 ${cX.fps(KX)}`, void 0 !== lX && ` \xb7 ${uX(lX,cX)}`, qX && ` \xb7 ${cX.videoGap}`, void 0 !== YX && ` \xb7 ${cX.unboundKeys((DX=YX.keys,DX.map((XX=>{let[RX,CX]=XX;return CX>1?`${PX(RX)} \xd7${CX}`:PX(RX)})).join(", " … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L352-L360` → after: `L352-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L352-L360) · [Before (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L352-L360)

```diff
-     var AJ = cJ(5499),
-       bJ = cJ(1201),
-       EJ = cJ(5375),
-       HJ = cJ(1400),
-       aJ = cJ(1536),
-       vJ = cJ(1409),
-       zJ = cJ(7574),
-       QJ = cJ(6082),
-       VJ = cJ(6076);
+     var zX = CX(5379),
+       WX = CX(1275),
+       ZX = CX(5251),
+       JX = CX(1479),
+       pX = CX(1590),
+       BX = CX(1482),
+       VX = CX(7446),
+       MX = CX(5970),
+       UX = CX(5964);
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L362)

```diff
-     var kJ = cJ(42467);
+     var xX = CX(42465);
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L377)

```diff
-         this.Mg = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Mg = dJ(JJ), this.positionStarts = [];
+         this.Je = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Je = yX(XX), this.positionStarts = [];
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L379)

```diff
-         for (const cJ of this.Mg) this.positionStarts.push(ZJ), ZJ += cJ.endMs - cJ.startMs;
+         for (const CX of this.Je) this.positionStarts.push(RX), RX += CX.endMs - CX.startMs;
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L384)

```diff
-         return null !== (JJ = null === (ZJ = this.Mg[0]) || void 0 === ZJ ? void 0 : ZJ.startMs) && void 0 !== JJ ? JJ : 0
+         return null !== (XX = null === (RX = this.Je[0]) || void 0 === RX ? void 0 : RX.startMs) && void 0 !== XX ? XX : 0
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L388)

```diff
-         return null !== (JJ = null === (ZJ = this.Mg.at(-1)) || void 0 === ZJ ? void 0 : ZJ.endMs) && void 0 !== JJ ? JJ : 0
+         return null !== (XX = null === (RX = this.Je.at(-1)) || void 0 === RX ? void 0 : RX.endMs) && void 0 !== XX ? XX : 0
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L391-L392) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L391-L392)

```diff
-         for (let ZJ = 0; ZJ < this.Mg.length; ZJ++) {
-           const cJ = this.Mg[ZJ];
+         for (let RX = 0; RX < this.Je.length; RX++) {
+           const CX = this.Je[RX];
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L399-L400` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L399-L400) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L399-L400)

```diff
-         for (let cJ = this.Mg.length - 1; cJ >= 0; cJ--)
-           if (ZJ >= this.positionStarts[cJ]) return this.Mg[cJ].startMs + (ZJ - this.positionStarts[cJ]);
+         for (let CX = this.Je.length - 1; CX >= 0; CX--)
+           if (RX >= this.positionStarts[CX]) return this.Je[CX].startMs + (RX - this.positionStarts[CX]);
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L404)

```diff
-         return this.Mg.some((ZJ => JJ >= ZJ.startMs && JJ < ZJ.endMs))
+         return this.Je.some((RX => XX >= RX.startMs && XX < RX.endMs))
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L407)

```diff
-         for (const ZJ of this.Mg) {
+         for (const RX of this.Je) {
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L475)

```diff
-           cJ.type === kJ.b.Custom && (null === JJ || void 0 === JJ ? void 0 : JJ.tag) === KJ && "number" === typeof(null === (ZJ = JJ.payload) || void 0 === ZJ ? void 0 : ZJ.epochMs) && this.samples.push({
+           CX.type === xX.c.Custom && (null === XX || void 0 === XX ? void 0 : XX.tag) === qX && "number" === typeof(null === (RX = XX.payload) || void 0 === RX ? void 0 : RX.epochMs) && this.samples.push({
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L494)

```diff
-           this.samples[ZJ].domMs <= JJ ? eJ = ZJ : sJ = ZJ - 1
+           this.samples[RX].domMs <= XX ? fX = RX : aX = RX - 1
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L496)

```diff
-         return null !== (ZJ = null === (cJ = this.samples[eJ]) || void 0 === cJ ? void 0 : cJ.offsetMs) && void 0 !== ZJ ? ZJ : 0
+         return null !== (RX = null === (CX = this.samples[fX]) || void 0 === CX ? void 0 : CX.offsetMs) && void 0 !== RX ? RX : 0
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L499)

```diff
-     const NJ = new Set([kJ.e.MouseMove, kJ.e.MouseInteraction, kJ.e.Scroll, kJ.e.Input, kJ.e.TouchMove, kJ.e.Drag]),
+     const YX = new Set([xX.d.MouseMove, xX.d.MouseInteraction, xX.d.Scroll, xX.d.Input, xX.d.TouchMove, xX.d.Drag]),
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L540)

```diff
-       return JJ.type === kJ.b.IncrementalSnapshot ? NJ.has(null !== (cJ = null === (eJ = JJ.data) || void 0 === eJ ? void 0 : eJ.source) && void 0 !== cJ ? cJ : -1) : JJ.type === kJ.b.Custom && (null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.tag) === yJ
+       return XX.type === xX.c.IncrementalSnapshot ? YX.has(null !== (CX = null === (fX = XX.data) || void 0 === fX ? void 0 : fX.source) && void 0 !== CX ? CX : -1) : XX.type === xX.c.Custom && (null === (RX = XX.data) || void 0 === RX ? void 0 : RX.tag) === DX
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L546)

```diff
-         if (WJ.type === kJ.b.Custom) {
+         if (AX.type === xX.c.Custom) {
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L554)

```diff
-         } else if (WJ.type === kJ.b.Plugin) {
+         } else if (AX.type === xX.c.Plugin) {
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L615)

```diff
-         return null !== ZJ ? ZJ : null === this.source || this.unavailable.has(JJ) || this.failedFetches > 0 ? "failed" : "pending"
+         return null !== RX ? RX : null === this.source || this.unavailable.has(XX) || this.failedFetches > 0 ? "failed" : "pending"
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L643)

```diff
-           for (const cJ of ZJ) eJ.has(cJ) || (console.warn(`Replay sequence ${cJ} has no ${this.description}.`), this.unavailable.add(cJ))
+           for (const CX of RX) fX.has(CX) || (console.warn(`Replay sequence ${CX} has no ${this.description}.`), this.unavailable.add(CX))
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L684)

```diff
-           return null !== (ZJ = cJ.sequence) && void 0 !== ZJ ? ZJ : []
+           return null !== (RX = CX.sequence) && void 0 !== RX ? RX : []
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L704)

```diff
-         if (void 0 === JJ.sequence) return null !== (ZJ = JJ.url) && void 0 !== ZJ ? ZJ : null;
+         if (void 0 === XX.sequence) return null !== (RX = XX.url) && void 0 !== RX ? RX : null;
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L712)

```diff
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${JJ.chunk.startMs}-${JJ.chunk.endMs}.`, ZJ), JJ.status = JJ.attempts < 2 ? "idle" : "failed", this.onFailed())
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${XX.chunk.startMs}-${XX.chunk.endMs}.`, RX), XX.status = XX.attempts < 2 ? "idle" : "failed", this.onFailed())
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L750)

```diff
-             of JJ.events) "hidden" === nJ && null === eJ ? eJ = sJ : "visible" === nJ && null !== eJ && (cJ.push({
+             of XX.events) "hidden" === nX && null === fX ? fX = aX : "visible" === nX && null !== fX && (CX.push({
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L777)

```diff
-       return !JJ.inputRecorded || cJ.length > 0 && cJ[0].atMs <= ZJ.startMs + 1 ? JJ : {
+       return !XX.inputRecorded || CX.length > 0 && CX[0].atMs <= RX.startMs + 1 ? XX : {
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L800)

```diff
-       return JJ < ZJ.startMs ? ZJ.startMs - JJ : JJ > ZJ.endMs ? 2 * (JJ - ZJ.endMs) : 0
+       return XX < RX.startMs ? RX.startMs - XX : XX > RX.endMs ? 2 * (XX - RX.endMs) : 0
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L924-L925` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L924-L925) · [Before (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L924-L925)

```diff
-         if (JJ.type === kJ.b.FullSnapshot) this.addedAt.clear();
-         else if (JJ.type === kJ.b.IncrementalSnapshot && JJ.data.source === kJ.e.Mutation) {
+         if (XX.type === xX.c.FullSnapshot) this.addedAt.clear();
+         else if (XX.type === xX.c.IncrementalSnapshot && XX.data.source === xX.d.Mutation) {
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L958)

```diff
-         nJ = new URL(sJ.startsWith("//") ? `https:${sJ}` : sJ)
+         nX = new URL(aX.startsWith("//") ? `https:${aX}` : aX)
```

#### 42. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L962)

```diff
-       return "data:" === nJ.protocol ? eJ ? "text/css" !== sJ.slice(5).split(/[,;]/)[0].trim().toLowerCase() : pZ.test(sJ) : "blob:" === nJ.protocol || ("http:" === nJ.protocol || "https:" === nJ.protocol) && cJ.some((JJ => nJ.hostname === JJ || nJ.hostname.endsWith(`.${JJ}`)))
+       return "data:" === nX.protocol ? fX ? "text/css" !== aX.slice(5).split(/[,;]/)[0].trim().toLowerCase() : bR.test(aX) : "blob:" === nX.protocol || ("http:" === nX.protocol || "https:" === nX.protocol) && CX.some((XX => nX.hostname === XX || nX.hostname.endsWith(`.${XX}`)))
```

#### 43. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L970) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L970)

```diff
-         return "url(" === nJ ? `url("${qZ}")` : "@imp" === nJ ? `@import "${qZ}"` : `"${qZ}"`
+         return "url(" === nX ? `url("${QR}")` : "@imp" === nX ? `@import "${QR}"` : `"${QR}"`
```

#### 44. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L999)

```diff
-         return JJ.replace(CZ, ((JJ, ZJ, cJ) => void 0 !== ZJ ? String.fromCodePoint(Math.min(parseInt(ZJ, 16), 1114111)) : null !== cJ && void 0 !== cJ ? cJ : ""))
+         return XX.replace(GR, ((XX, RX, CX) => void 0 !== RX ? String.fromCodePoint(Math.min(parseInt(RX, 16), 1114111)) : null !== CX && void 0 !== CX ? CX : ""))
```

#### 45. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1006)

```diff
-       return cJ.split("/* rr_split */").every((JJ => "between" === LZ(JJ))) ? cJ : ""
+       return CX.split("/* rr_split */").every((XX => "between" === SR(XX))) ? CX : ""
```

#### 46. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1018)

```diff
-         }(ZJ, cJ) ? ZJ : null;
+         }(RX, CX) ? RX : null;
```

#### 47. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1022)

```diff
-         return xZ.has(eJ) ? jZ(ZJ, cJ) ? ZJ : null : "_csstext" === eJ ? bZ(ZJ, cJ) : RZ.test(ZJ) ? AZ(ZJ, cJ) : ZJ
+         return iR.has(fX) ? TR(RX, CX) ? RX : null : "_csstext" === fX ? WR(RX, CX) : PR.test(RX) ? zR(RX, CX) : RX
```

#### 48. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1051-L1052` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1051-L1052) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1051-L1052)

```diff
-         if (eJ.type === kJ.b.FullSnapshot) cJ(null === JJ || void 0 === JJ ? void 0 : JJ.node, null);
-         else if (eJ.type === kJ.b.IncrementalSnapshot && Array.isArray(null === JJ || void 0 === JJ ? void 0 : JJ.adds))
+         if (fX.type === xX.c.FullSnapshot) CX(null === XX || void 0 === XX ? void 0 : XX.node, null);
+         else if (fX.type === xX.c.IncrementalSnapshot && Array.isArray(null === XX || void 0 === XX ? void 0 : XX.adds))
```

#### 49. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1108` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1108) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1108)

```diff
-         if (void 0 === eJ) return "none" === nJ ? VZ : QZ;
+         if (void 0 === fX) return "none" === nX ? UR : MR;
```

#### 50. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1110` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1110) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1110)

```diff
-         return zZ[sJ].includes(WJ) ? WJ === nJ ? QZ : VZ : JJ
+         return VR[aX].includes(AX) ? AX === nX ? MR : UR : XX
```

#### 51. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1118)

```diff
-       return "link" === JJ.tagName && "string" === typeof cJ && cJ.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof eJ ? eJ : null
+       return "link" === XX.tagName && "string" === typeof CX && CX.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof fX ? fX : null
```

#### 52. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1130-L1131` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1130-L1131) · [Before (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1130-L1131)

```diff
-         if (sJ.type === kJ.b.IncrementalSnapshot && (null === JJ || void 0 === JJ ? void 0 : JJ.source) === kJ.e.Mutation)
-           for (const sJ of null !== (eJ = JJ.attributes) && void 0 !== eJ ? eJ : []) {
+         if (aX.type === xX.c.IncrementalSnapshot && (null === XX || void 0 === XX ? void 0 : XX.source) === xX.d.Mutation)
+           for (const aX of null !== (fX = XX.attributes) && void 0 !== fX ? fX : []) {
```

#### 53. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1150) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1150)

```diff
-         return ZJ ? eJ : JJ
+         return RX ? fX : XX
```

#### 54. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1157` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1157) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1157)

```diff
-         return void 0 === sJ ? JJ : {
+         return void 0 === aX ? XX : {
```

#### 55. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1183` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1183) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1183)

```diff
-       return null !== (eJ = nJ) && void 0 !== eJ ? eJ : sJ
+       return null !== (fX = nX) && void 0 !== fX ? fX : aX
```

#### 56. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1187` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1187) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1187)

```diff
-       NZ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+       YR = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1190` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1190) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1190)

```diff
-         if (!ZJ.some((JJ => JJ.type === kJ.b.FullSnapshot))) return null;
+         if (!RX.some((XX => XX.type === xX.c.FullSnapshot))) return null;
```

#### 58. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1198)

```diff
-             if (JJ.type !== kJ.b.FullSnapshot && JJ.type !== kJ.b.IncrementalSnapshot) return JJ;
+             if (XX.type !== xX.c.FullSnapshot && XX.type !== xX.c.IncrementalSnapshot) return XX;
```

#### 59. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1200)

```diff
-             return ZJ === JJ.data ? JJ : {
+             return RX === XX.data ? XX : {
```

#### 60. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1210)

```diff
-           return JJ.map((JJ => JJ.type === kJ.b.Meta ? JJ : {
+           return XX.map((XX => XX.type === xX.c.Meta ? XX : {
```

#### 61. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1219)

```diff
-         this.domClock = cJ, this.canvasSelectors = eJ, this.videoLayer = sJ, this.replayer = void 0, this.pausedAnimations = new PZ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (WJ = n … [truncated]
+         this.domClock = CX, this.canvasSelectors = fX, this.videoLayer = aX, this.replayer = void 0, this.pausedAnimations = new oR, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (AX = n … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1277)

```diff
-         null !== ZJ ? (cJ.previousSibling !== ZJ && ZJ.after(cJ), cJ.style.display = "", cJ.style.left = `${ZJ.offsetLeft}px`, cJ.style.top = `${ZJ.offsetTop}px`, cJ.style.width = `${ZJ.offsetWidth}px`, cJ.style.height = `${ZJ.offsetHeight}px`) : cJ.style.display = "none"
+         null !== RX ? (CX.previousSibling !== RX && RX.after(CX), CX.style.display = "", CX.style.left = `${RX.offsetLeft}px`, CX.style.top = `${RX.offsetTop}px`, CX.style.width = `${RX.offsetWidth}px`, CX.style.height = `${RX.offsetHeight}px`) : CX.style.display = "none"
```

#### 63. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1292)

```diff
-         null === JJ || JJ.width <= 0 || JJ.height <= 0 || JJ.width === (null === (ZJ = this.viewport) || void 0 === ZJ ? void 0 : ZJ.width) && JJ.height === this.viewport.height || (this.viewport = JJ, this.element.style.width = `${JJ.width}px`, this.element.style.height = `${JJ. … [truncated]
+         null === XX || XX.width <= 0 || XX.height <= 0 || XX.width === (null === (RX = this.viewport) || void 0 === RX ? void 0 : RX.width) && XX.height === this.viewport.height || (this.viewport = XX, this.element.style.width = `${XX.width}px`, this.element.style.height = `${XX. … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1299) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1299)

```diff
-         const ZJ = null !== (JJ = this.viewport) && void 0 !== JJ ? JJ : DZ,
+         const RX = null !== (XX = this.viewport) && void 0 !== XX ? XX : IR,
```

#### 65. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1304` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1304) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1304)

```diff
-         this.element.style.transform = `translate(${sJ}px, ${nJ}px) scale(${eJ})`
+         this.element.style.transform = `translate(${aX}px, ${nX}px) scale(${fX})`
```

#### 66. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1324) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1324)

```diff
-           }(JJ)) && void 0 !== ZJ ? ZJ : []
+           }(XX)) && void 0 !== RX ? RX : []
```

#### 67. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1352` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1352) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1352)

```diff
-             console.warn(`Replay video part ${PJ} failed to load; playing the parts before it.`, WJ), sJ = Math.min(sJ, PJ)
+             console.warn(`Replay video part ${oX} failed to load; playing the parts before it.`, AX), aX = Math.min(aX, oX)
```

#### 68. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1383) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1383)

```diff
-       return PJ && FJ > 0 ? FJ : null
+       return oX && LX > 0 ? LX : null
```

#### 69. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1389` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1389) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1389)

```diff
-       if (!cJ.ok) throw new Error(`HTTP ${cJ.status}`);
+       if (!CX.ok) throw new Error(`HTTP ${CX.status}`);
```

#### 70. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1396) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1396)

```diff
-         this.fetchPart = JJ, this.tS = ZJ, this.blobs = new Map
+         this.fetchPart = XX, this.dh = RX, this.blobs = new Map
```

#### 71. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1413)

```diff
-                 cJ.push(sJ.byteLength <= eJ ? sJ : sJ.subarray(0, eJ)), eJ -= sJ.byteLength
+                 CX.push(aX.byteLength <= fX ? aX : aX.subarray(0, fX)), fX -= aX.byteLength
```

#### 72. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1423)

```diff
-         this.blobs.delete(JJ), this.blobs.set(JJ, ZJ), this.blobs.size > this.tS && this.blobs.delete(this.blobs.keys().next().value)
+         this.blobs.delete(XX), this.blobs.set(XX, RX), this.blobs.size > this.dh && this.blobs.delete(this.blobs.keys().next().value)
```

#### 73. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1428) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1428)

```diff
-       return `${JJ}/${ZJ}`
+       return `${XX}/${RX}`
```

#### 74. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1487` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1487) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1487)

```diff
-         const eJ = null !== (ZJ = null !== (cJ = Jc(this.segments, JJ)) && void 0 !== cJ ? cJ : this.segments.find((ZJ => ZJ.startMs > JJ))) && void 0 !== ZJ ? ZJ : this.segments.at(-1);
+         const fX = null !== (RX = null !== (CX = XC(this.segments, XX)) && void 0 !== CX ? CX : this.segments.find((RX => RX.startMs > XX))) && void 0 !== RX ? RX : this.segments.at(-1);
```

#### 75. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1507` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1507) · [Before (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1507)

```diff
-             return void 0 === cJ ? null : cJ.startMs - ZJ <= ("parts" in cJ ? 15e3 : 8e3) ? cJ : null
+             return void 0 === CX ? null : CX.startMs - RX <= ("parts" in CX ? 15e3 : 8e3) ? CX : null
```

#### 76. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1509)

```diff
-         this.evictExcept([eJ, sJ, null !== (ZJ = null === (cJ = this.shown) || void 0 === cJ ? void 0 : cJ.segment) && void 0 !== ZJ ? ZJ : null]), null !== sJ && this.getSlot(sJ), this.showStill(null === eJ ? function(JJ, ZJ, cJ) {
+         this.evictExcept([fX, aX, null !== (RX = null === (CX = this.shown) || void 0 === CX ? void 0 : CX.segment) && void 0 !== RX ? RX : null]), null !== aX && this.getSlot(aX), this.showStill(null === fX ? function(XX, RX, CX) {
```

#### 77. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1512` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1512) · [Before (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1512)

```diff
-           return void 0 === eJ ? cJ >= ZJ.atMs - 1e4 ? ZJ : null : cJ >= eJ.endMs && Math.abs(ZJ.atMs - eJ.endMs) <= 1e4 ? ZJ : null
+           return void 0 === fX ? CX >= RX.atMs - 1e4 ? RX : null : CX >= fX.endMs && Math.abs(RX.atMs - fX.endMs) <= 1e4 ? RX : null
```

#### 78. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1600` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1600) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1600)

```diff
-             PJ = eJ ? nJ ? Math.min(ZJ, cc(sJ) / 2) : ZJ : 0;
+             oX = fX ? nX ? Math.min(RX, CC(aX) / 2) : RX : 0;
```

#### 79. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1613` → after: `L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1613) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1613)

```diff
-         if ("failed" === eJ) return this.failed.has(JJ.sequence) || (console.error(`Replay video segment ${JJ.sequence} has no URLs to load.`), this.markFailed(JJ)), null;
+         if ("failed" === fX) return this.failed.has(XX.sequence) || (console.error(`Replay video segment ${XX.sequence} has no URLs to load.`), this.markFailed(XX)), null;
```

#### 80. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1631)

```diff
-           this.slots.get(JJ.sequence) === nJ && (console.error(`Replay video segment ${JJ.sequence} failed to load.`, sJ.error), this.markFailed(JJ))
+           this.slots.get(XX.sequence) === nX && (console.error(`Replay video segment ${XX.sequence} failed to load.`, aX.error), this.markFailed(XX))
```

#### 81. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1636` → after: `L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1636) · [Before (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1636)

```diff
-           if (this.slots.get(JJ.segment.sequence) === JJ) return null === ZJ ? (console.error(`Replay video segment ${JJ.segment.sequence} has no playable parts.`), void this.markFailed(JJ.segment)) : void this.playBlob(JJ, ZJ)
+           if (this.slots.get(XX.segment.sequence) === XX) return null === RX ? (console.error(`Replay video segment ${XX.segment.sequence} has no playable parts.`), void this.markFailed(XX.segment)) : void this.playBlob(XX, RX)
```

#### 82. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1638)

```diff
-           this.slots.get(JJ.segment.sequence) === JJ && (console.error(`Replay video segment ${JJ.segment.sequence} failed to load.`, ZJ), this.markFailed(JJ.segment))
+           this.slots.get(XX.segment.sequence) === XX && (console.error(`Replay video segment ${XX.segment.sequence} failed to load.`, RX), this.markFailed(XX.segment))
```

#### 83. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1648) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1648)

```diff
-         const ZJ = null !== JJ && JJ.url !== this.failedStillUrl ? JJ : null;
+         const RX = null !== XX && XX.url !== this.failedStillUrl ? XX : null;
```

#### 84. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1696-L1697` → after: `L1696-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1696-L1697) · [Before (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1696-L1697)

```diff
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.rh);
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.Id);
```

#### 85. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1708` → after: `L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1708) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1708)

```diff
-         this.lowFps = null !== (cJ = iJ.lowFps) && void 0 !== cJ ? cJ : 25;
+         this.lowFps = null !== (CX = cX.lowFps) && void 0 !== CX ? CX : 25;
```

#### 86. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1711-L1713` → after: `L1711-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1711-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1711-L1713) · [Before (L1711-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1711-L1713)

```diff
-           inactivityThresholdMs: null !== (eJ = iJ.inactivityThresholdMs) && void 0 !== eJ ? eJ : 1e4,
-           loadTelemetryChunk: null !== (sJ = iJ.loadTelemetryChunk) && void 0 !== sJ ? sJ : null,
-           telemetryUrls: null !== (nJ = iJ.telemetryUrls) && void 0 !== nJ ? nJ : null,
+           inactivityThresholdMs: null !== (fX = cX.inactivityThresholdMs) && void 0 !== fX ? fX : 1e4,
+           loadTelemetryChunk: null !== (aX = cX.loadTelemetryChunk) && void 0 !== aX ? aX : null,
+           telemetryUrls: null !== (nX = cX.telemetryUrls) && void 0 !== nX ? nX : null,
```

#### 87. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1717)

```diff
-         }), this.urlRefresher = new TJ(null !== (WJ = iJ.refreshUrls) && void 0 !== WJ ? WJ : null, (JJ => {
+         }), this.urlRefresher = new tX(null !== (AX = cX.refreshUrls) && void 0 !== AX ? AX : null, (XX => {
```

#### 88. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1722) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1722)

```diff
-         })), this.videoLayer = new sc(YJ(ZJ.videoSegments), ZJ.still, this.clock, nc, hJ, null !== (PJ = iJ.segmentUrls) && void 0 !== PJ ? PJ : null, (() => {
+         })), this.videoLayer = new aC(mX(RX.videoSegments), RX.still, this.clock, nC, dX, null !== (oX = cX.segmentUrls) && void 0 !== oX ? oX : null, (() => {
```

#### 89. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1724` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1724) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1724)

```diff
-         })), this.domLayer = yZ.create(this.stage.element, ZJ.domEvents, ZJ.recordedPointer, SJ, null !== (xJ = iJ.canvasSelectors) && void 0 !== xJ ? xJ : Wc, null !== (FJ = iJ.resourceHosts) && void 0 !== FJ ? FJ : [], this.videoLayer, (JJ => {
+         })), this.domLayer = DR.create(this.stage.element, RX.domEvents, RX.recordedPointer, hX, null !== (iX = cX.canvasSelectors) && void 0 !== iX ? iX : AC, null !== (LX = cX.resourceHosts) && void 0 !== LX ? LX : [], this.videoLayer, (XX => {
```

#### 90. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1726` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1726) · [Before (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1726)

```diff
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.rh()
+         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Id()
```

#### 91. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1814` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1814) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1814)

```diff
-           sJ = null !== (JJ = null === eJ || void 0 === eJ ? void 0 : eJ.endMs) && void 0 !== JJ ? JJ : cJ;
+           aX = null !== (XX = null === fX || void 0 === fX ? void 0 : fX.endMs) && void 0 !== XX ? XX : CX;
```

#### 92. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1838` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1838) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1838)

```diff
-         xx: cJ,
+         ii: CX,
```

#### 93. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1842` → after: `L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1842) · [Before (L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1842)

```diff
-         className: `brv-key${cJ?" brv-key-held":""}${eJ?" brv-key-wide":""}`,
+         className: `brv-key${CX?" brv-key-held":""}${fX?" brv-key-wide":""}`,
```

#### 94. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1900` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1900) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1900)

```diff
-             CJ = `${SJ};${RJ.map((JJ=>iJ(JJ))).join(",")}`;
+             GX = `${hX};${PX.map((XX=>cX(XX))).join(",")}`;
```

#### 95. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1943` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1943) · [Before (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1943)

```diff
-                 xx: nJ("forward")
+                 ii: nX("forward")
```

#### 96. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1949` → after: `L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1949) · [Before (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1949)

```diff
-                 xx: nJ("left")
+                 ii: nX("left")
```

#### 97. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1952` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1952) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1952)

```diff
-                 xx: nJ("backward")
+                 ii: nX("backward")
```

#### 98. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1955` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1955) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1955)

```diff
-                 xx: nJ("right")
+                 ii: nX("right")
```

#### 99. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1961` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1961) · [Before (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1961)

```diff
-                 xx: nJ("sprint")
+                 ii: nX("sprint")
```

#### 100. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1964) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1964)

```diff
-                 xx: nJ("crouch")
+                 ii: nX("crouch")
```

#### 101. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1967` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1967) · [Before (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1967)

```diff
-                 xx: nJ("jump"),
+                 ii: nX("jump"),
```

#### 102. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1979) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1979)

```diff
-                 className: `${cJ}${nJ(ZJ)?" brv-key-held":""}`
+                 className: `${CX}${nX(RX)?" brv-key-held":""}`
```

#### 103. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1999` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L1999) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L1999)

```diff
-       fps: JJ => `${JJ} FPS`,
+       fps: XX => `${XX} FPS`,
```

#### 104. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2001-L2002` → after: `L2001-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2001-L2002) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2001-L2002)

```diff
-       unboundKey: JJ => `${JJ} does nothing here`,
-       unboundKeys: JJ => `${JJ} did nothing`
+       unboundKey: XX => `${XX} does nothing here`,
+       unboundKeys: XX => `${XX} did nothing`
```

#### 105. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2086` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2086) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2086)

```diff
-         className: void 0 === cJ ? "brv-player" : `brv-player ${cJ}`,
+         className: void 0 === CX ? "brv-player" : `brv-player ${CX}`,
```

#### 106. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2234` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2234) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2234)

```diff
-               title: `${WJ.speed} (1-${GJ.length})`,
+               title: `${AX.speed} (1-${FX.length})`,
```

#### 107. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2248` → after: `L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2248) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2248)

```diff
-               title: `${WJ.skipInactive} (S)`,
+               title: `${AX.skipInactive} (S)`,
```

#### 108. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2261` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2261) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2261)

```diff
-               title: `${WJ.keys} (I)`,
+               title: `${AX.keys} (I)`,
```

#### 109. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2280)

```diff
-     var Ic = cJ(6067);
+     var uC = CX(5960);
```

#### 110. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2292` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2292) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2292)

```diff
-       } = (0, bJ.y)(), [PJ, xJ] = (0, eJ.useState)({
+       } = (0, WX.E)(), [oX, iX] = (0, fX.useState)({
```

#### 111. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2321-L2322` → after: `L2321-L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2321-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2321-L2322) · [Before (L2321-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2321-L2322)

```diff
-         loadTelemetryChunk: zJ.w,
-         refreshUrls: async () => (0, zJ.r)(await Ic.e.getReplay(sJ, ZJ, cJ)),
+         loadTelemetryChunk: VX.y,
+         refreshUrls: async () => (0, VX.p)(await uC.e.getReplay(aX, RX, CX)),
```

#### 112. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2325` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2325) · [Before (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2325)

```diff
-           maxSequences: VJ.e
+           maxSequences: UX.b
```

#### 113. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2329)

```diff
-           maxSequences: VJ.l
+           maxSequences: UX.i
```

#### 114. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2336` → after: `L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/301.js#L2336) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/301.js#L2336)

```diff
-         }), (0, zJ.A)({
+         }), (0, VX.z)({
```
