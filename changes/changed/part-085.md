# Changed — Bundle Modifications Report (Part 085 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `85 / 144` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 084](part-084.md) · [Part 086 →](part-086.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (4986 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 1635. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12691` → after: `L12779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12779) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12691)

```diff
-         if (this.DNs(), this._doneFirstMeshSetup) return;
+         if (this.ekF(), this._doneFirstMeshSetup) return;
```

#### 1636. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12693-L12695` → after: `L12781-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12781-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12781-L12783) · [Before (L12693-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12693-L12695)

```diff
-         const ss = this.heldItemState.e_;
-         this.lq.uH.RJs(ss) || (this._modelLoadedSub = Ks.k.subscribe(`lifeformSetupFinished|${ss}`, (() => {
-           this.DNs()
+         const FF = this.heldItemState.TE;
+         this.Nk.dD.YsF(FF) || (this._modelLoadedSub = kF.k.subscribe(`lifeformSetupFinished|${FF}`, (() => {
+           this.ekF()
```

#### 1637. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12706` → after: `L12794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12794) · [Before (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12706)

```diff
-         return null === ss || this.lq.CE.B_.has(ss) ? ss : (this.thirdPersonThinObjectId = null, null)
+         return null === FF || this.Nk.UG.Jw.has(FF) ? FF : (this.thirdPersonThinObjectId = null, null)
```

#### 1638. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12710-L12713` → after: `L12798-L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12798-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12798-L12801) · [Before (L12710-L12713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12710-L12713)

```diff
-           yE: ds
-         } = this.thirdPersonPose, xs = ds.x * this.heldPoseScaleY() * ds.z < 0, fs = ss.thinInstMgr.getNodeWorldMatrix(ss.Y_, ss.nodeIndex).determinant() < 0, Bs = (0, Fs.g)(xs, fs);
-         if (this.thirdPersonFlippedWinding === Bs && this.thirdPersonAttachedToId === ss.Y_ && this.thirdPersonAttachedToNode === ss.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
-         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = Bs, this.thirdPersonAttachedToId = ss.Y_, this.thirdPersonAttachedToNode = ss.nodeIndex;
+           HG: cF
+         } = this.thirdPersonPose, IF = cF.x * this.heldPoseScaleY() * cF.z < 0, KF = FF.thinInstMgr.getNodeWorldMatrix(FF.Xw, FF.nodeIndex).determinant() < 0, sF = (0, BF.e)(IF, KF);
+         if (this.thirdPersonFlippedWinding === sF && this.thirdPersonAttachedToId === FF.Xw && this.thirdPersonAttachedToNode === FF.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
+         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = sF, this.thirdPersonAttachedToId = FF.Xw, this.thirdPersonAttachedToNode = FF.nodeIndex;
```

#### 1639. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12716` → after: `L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12804) · [Before (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12716)

```diff
-           er: !0,
+           nu: !0,
```

#### 1640. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12719-L12720` → after: `L12807-L12808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12807-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12807-L12808) · [Before (L12719-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12719-L12720)

```diff
-           const xs = this.lq.CE.B_;
-           Gs === this.thirdPersonRequestId && xs.has(ss.Y_) ? (this.thirdPersonThinObjectId = ds, xs.attachThinObject(ds, ss.Y_, ss.nodeIndex), xs.set(ds, "aOpacity", (0, is.holderAttachmentOpacity)(this.lq, this.heldItemState.e_)), (0, is.invalidateAttachmentProximityFade)(this. … [truncated]
+           const IF = this.Nk.UG.Jw;
+           AF === this.thirdPersonRequestId && IF.has(FF.Xw) ? (this.thirdPersonThinObjectId = cF, IF.attachThinObject(cF, FF.Xw, FF.nodeIndex), IF.set(cF, "aOpacity", (0, JF.holderAttachmentOpacity)(this.Nk, this.heldItemState.TE)), (0, JF.invalidateAttachmentProximityFade)(this. … [truncated]
```

#### 1641. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12724` → after: `L12812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12812) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12724)

```diff
-         return Fs.d * this.thirdPersonPose.yE.y
+         return BF.d * this.thirdPersonPose.HG.y
```

#### 1642. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12730` → after: `L12818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12818) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12730)

```diff
-         const ds = this.lq.CE.B_,
+         const cF = this.Nk.UG.Jw,
```

#### 1643. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12734` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12822) · [Before (L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12734)

```diff
-             yE: Bs,
+             HG: sF,
```

#### 1644. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12743` → after: `L12831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12831) · [Before (L12743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12743)

```diff
-           } = (0, Os.d)(xs, Ys ? Gs : fs, Xs, this.typeObj.heldModelOffsetY());
+           } = (0, SF.c)(IF, uF ? AF : KF, iF, this.typeObj.heldModelOffsetY());
```

#### 1645. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12749` → after: `L12837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12837) · [Before (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12749)

```diff
-         null !== ss && (this.lq.CE.B_.delete(ss), this.thirdPersonThinObjectId = null)
+         null !== FF && (this.Nk.UG.Jw.delete(FF), this.thirdPersonThinObjectId = null)
```

#### 1646. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12753` → after: `L12841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12841) · [Before (L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12753)

```diff
-           lq: ss,
+           Nk: FF,
```

#### 1647. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12756-L12758` → after: `L12844-L12846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12844-L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12844-L12846) · [Before (L12756-L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12756-L12758)

```diff
-         if (!ss.uH.tfs(ds.e_, "humanoidMesh")) return null;
-         const xs = ss.uH.fBs(ds.e_),
-           fs = ss.CE.B_,
+         if (!FF.dD.lKF(cF.TE, "humanoidMesh")) return null;
+         const IF = FF.dD.jsF(cF.TE),
+           KF = FF.UG.Jw,
```

#### 1648. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12760` → after: `L12848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12848) · [Before (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12760)

```diff
-             Y_: Bs
+             Xw: sF
```

#### 1649. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12767` → after: `L12855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12855) · [Before (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12767)

```diff
-           Y_: Bs,
+           Xw: sF,
```

#### 1650. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12776` → after: `L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12864) · [Before (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12776)

```diff
-           Y_: ss.Y_,
+           Xw: FF.Xw,
```

#### 1651. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12781` → after: `L12869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12869) · [Before (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12781)

```diff
-           lq: ds,
+           Nk: cF,
```

#### 1652. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12784-L12786` → after: `L12872-L12874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12872-L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12872-L12874) · [Before (L12784-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12784-L12786)

```diff
-         if (!ds.uH.tfs(xs.e_, "fourLeggedMesh")) return null;
-         const fs = ds.uH.JBs(xs.e_),
-           Bs = ds.CE.B_,
+         if (!cF.dD.lKF(IF.TE, "fourLeggedMesh")) return null;
+         const KF = cF.dD.NsF(IF.TE),
+           sF = cF.UG.Jw,
```

#### 1653. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12788` → after: `L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12876) · [Before (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12788)

```diff
-             Y_: Gs
+             Xw: AF
```

#### 1654. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12795` → after: `L12883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12883) · [Before (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12795)

```diff
-           Y_: Gs,
+           Xw: AF,
```

#### 1655. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12801` → after: `L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12889) · [Before (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12801)

```diff
-         if (!this.lq.CE.Pw) return;
+         if (!this.Nk.UG.IB) return;
```

#### 1656. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12803` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12891) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12803)

```diff
-         if (null !== ss) return void this.lq.CE.B_.set(ss, "aLightLevels", this.heldItemLightLevels());
+         if (null !== FF) return void this.Nk.UG.Jw.set(FF, "aLightLevels", this.heldItemLightLevels());
```

#### 1657. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12806-L12808` → after: `L12894-L12896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12894-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12894-L12896) · [Before (L12806-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12806-L12808)

```diff
-         if (this.lightTargetsForMesh !== ds && (this.lightTargetsForMesh = ds, this.aEs = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
-           const ss = (0, Es.m)(ds);
-           for (const ds of ss) ds.y_ && "aLightLevels" in ds.y_ && this.aEs.push(ds);
+         if (this.lightTargetsForMesh !== cF && (this.lightTargetsForMesh = cF, this.YrF = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
+           const FF = (0, oF.h)(cF);
+           for (const cF of FF) cF.cW && "aLightLevels" in cF.cW && this.YrF.push(cF);
```

#### 1658. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12811` → after: `L12899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12899) · [Before (L12811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12811)

```diff
-         if (0 === this.aEs.length) return;
+         if (0 === this.YrF.length) return;
```

#### 1659. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12813` → after: `L12901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12901) · [Before (L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12813)

```diff
-         for (const fs of this.aEs)(0, Es.r)(fs, xs)
+         for (const KF of this.YrF)(0, oF.k)(KF, IF)
```

#### 1660. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12816` → after: `L12904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12904) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12816)

```diff
-         return this.lq.uH.nJs(this.heldItemState.e_)._lightLevels
+         return this.Nk.dD.ysF(this.heldItemState.TE)._lightLevels
```

#### 1661. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12820` → after: `L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12908) · [Before (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12820)

```diff
-   41631: (ss, ds, xs) => {
+   41367: (FF, cF, IF) => {
```

#### 1662. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12822-L12824` → after: `L12910-L12912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12910-L12912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12910-L12912) · [Before (L12822-L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12822-L12824)

```diff
-       e: () => Ls,
-       h: () => Vs,
-       i: () => ws,
+       d: () => YF,
+       f: () => zF,
+       j: () => QF,
```

#### 1663. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12827-L12829` → after: `L12915-L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12915-L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12915-L12917) · [Before (L12827-L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12827-L12829)

```diff
-     var fs = xs(40271),
-       Bs = xs(40713),
-       Gs = xs(5881);
+     var KF = IF(40068),
+       sF = IF(40494),
+       AF = IF(5801);
```

#### 1664. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12833-L12835` → after: `L12921-L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12921-L12923) · [Before (L12833-L12835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12833-L12835)

```diff
-         position: new fs.kK,
-         rotation: new fs.kK,
-         yE: new fs.kK,
+         position: new KF.vY,
+         rotation: new KF.vY,
+         HG: new KF.vY,
```

#### 1665. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12840-L12842` → after: `L12928-L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12928-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12928-L12930) · [Before (L12840-L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12840-L12842)

```diff
-     const Xs = new fs.kK(-.18, -.66, .48),
-       rs = new fs.kK(.4, 1.25, Math.PI + .9),
-       Es = new fs.kK(-.12, .12, .12),
+     const iF = new KF.vY(-.18, -.66, .48),
+       bF = new KF.vY(.4, 1.25, Math.PI + .9),
+       oF = new KF.vY(-.12, .12, .12),
```

#### 1666. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12848` → after: `L12936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12936) · [Before (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12848)

```diff
-       return fs.Matrix.RotationYawPitchRollToRef(ss.y, ss.x, ss.z, qs), fs.Matrix.RotationYawPitchRollToRef(ds[1], ds[0], ds[2], Ns), Bs.e.matMulToRef(Ns, qs, Ks), fs.Quaternion.FromRotationMatrixToRef(Ks, xs)
+       return KF.Matrix.RotationYawPitchRollToRef(FF.y, FF.x, FF.z, rF), KF.Matrix.RotationYawPitchRollToRef(cF[1], cF[0], cF[2], GF), sF.c.matMulToRef(GF, rF, kF), KF.Quaternion.FromRotationMatrixToRef(kF, IF)
```

#### 1667. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12860` → after: `L12948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12948) · [Before (L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12860)

```diff
-         yE: Ys
+         HG: uF
```

#### 1668. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12862-L12864` → after: `L12950-L12952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12950-L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12950-L12952) · [Before (L12862-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12862-L12864)

```diff
-       if (xs.usesQuaternion = !1, "Gun" === ss.type) return fs.Xk(Xs), Bs.Xk(rs), void Ys.Xk(Es);
-       const [qs, Ns, Ks] = null !== ds && void 0 !== ds ? ds : [0, 0, 0], ws = (0, Gs.b)(ss.type), Vs = ws ? 2.25 : 1.35, Fs = ws ? 0 : .08;
-       if ("TwoDTool" === ss.type || ss.holdAsAiming) fs.Bfs(qs, -.48 + Ns, .24 + Ks + Fs), Ys.Bfs(.19 * Vs, -.19 * Vs, .19 * Vs), ss.holdAsAiming ? Bs.Bfs(.4 + Math.PI, 1.25, Math.PI / 2) : Bs.Bfs(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (IF.usesQuaternion = !1, "Gun" === FF.type) return KF.vy(iF), sF.vy(bF), void uF.vy(oF);
+       const [rF, GF, kF] = null !== cF && void 0 !== cF ? cF : [0, 0, 0], QF = (0, AF.c)(FF.type), zF = QF ? 2.25 : 1.35, BF = QF ? 0 : .08;
+       if ("TwoDTool" === FF.type || FF.holdAsAiming) KF.gIF(rF, -.48 + GF, .24 + kF + BF), uF.gIF(.19 * zF, -.19 * zF, .19 * zF), FF.holdAsAiming ? sF.gIF(.4 + Math.PI, 1.25, Math.PI / 2) : sF.gIF(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 1669. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12866` → after: `L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12954) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12866)

```diff
-         fs.Bfs(qs, -.72 + Ns, .18 + Ks + Fs);
+         KF.gIF(rF, -.72 + GF, .18 + kF + BF);
```

#### 1670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12868` → after: `L12956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12956) · [Before (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12868)

```diff
-         Ys.Bfs(ss, ss, ss), Bs.Bfs(ws ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         uF.gIF(FF, FF, FF), sF.gIF(QF ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 1671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12873` → after: `L12961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12961) · [Before (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12873)

```diff
-   41626: (ss, ds, xs) => {
+   41358: (FF, cF, IF) => {
```

#### 1672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12875` → after: `L12963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12963) · [Before (L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12875)

```diff
-       d: () => Ys
+       c: () => uF
```

#### 1673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12877` → after: `L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12965) · [Before (L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12877)

```diff
-     var fs = xs(40271);
+     var KF = IF(40068);
```

#### 1674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12879` → after: `L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12967) · [Before (L12879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12879)

```diff
-       Gs = new fs.kK;
+       AF = new KF.vY;
```

#### 1675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12883` → after: `L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12971) · [Before (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12883)

```diff
-       const Xs = ds instanceof fs.Quaternion ? ds : fs.Quaternion.RotationYawPitchRollToRef(ds.y, ds.x, ds.z, Bs);
+       const iF = cF instanceof KF.Quaternion ? cF : KF.Quaternion.RotationYawPitchRollToRef(cF.y, cF.x, cF.z, sF);
```

#### 1676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12887` → after: `L12975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12975) · [Before (L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12887)

```diff
-   40256: (ss, ds, xs) => {
+   40057: (FF, cF, IF) => {
```

#### 1677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12897-L12901` → after: `L12985-L12989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12985-L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12985-L12989) · [Before (L12897-L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12897-L12901)

```diff
-     var fs = xs(40264),
-       Bs = xs(2807),
-       Gs = xs(744),
-       Ys = xs(439),
-       Xs = xs(19);
+     var KF = IF(40065),
+       sF = IF(2707),
+       AF = IF(741),
+       uF = IF(432),
+       iF = IF(34);
```

#### 1678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12916` → after: `L13004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13004) · [Before (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12916)

```diff
-         if (null !== Bs.Y_)
+         if (null !== sF.Xw)
```

#### 1679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12925` → after: `L13013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13013) · [Before (L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12925)

```diff
-         if (null === Bs.Y_ || null === (fs = Bs.hideOnArmourPartsEquip) || void 0 === fs || !fs.length) continue;
+         if (null === sF.Xw || null === (KF = sF.hideOnArmourPartsEquip) || void 0 === KF || !KF.length) continue;
```

#### 1680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12927` → after: `L13015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13015) · [Before (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12927)

```diff
-         ss.setVisibility(Bs.Y_, !Gs)
+         FF.setVisibility(sF.Xw, !AF)
```

#### 1681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12930-L12936` → after: `L13018-L13024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13018-L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13018-L13024) · [Before (L12930-L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12930-L12936)

```diff
-     var Ns = xs(40699),
-       Ks = xs(456),
-       ws = xs(40346),
-       Ls = xs(40499),
-       Vs = xs(40745),
-       Fs = xs(40812),
-       is = xs(40814);
+     var GF = IF(40489),
+       kF = IF(450),
+       QF = IF(40149),
+       YF = IF(40312),
+       zF = IF(40524),
+       BF = IF(40592),
+       JF = IF(40600);
```

#### 1682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12941` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13029) · [Before (L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12941)

```diff
-         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.e_ = void 0
+         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.TE = void 0
```

#### 1683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12949` → after: `L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13037) · [Before (L12949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12949)

```diff
-       } = fs, Xs = (0, Ls.e)(Gs, Ys);
+       } = KF, iF = (0, YF.h)(AF, uF);
```

#### 1684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12951-L12952` → after: `L13039-L13040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13039-L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13039-L13040) · [Before (L12951-L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12951-L12952)

```diff
-       const rs = (0, ws.j)(Gs, Ys);
-       Os.has(rs) || (Os.add(rs), (0, Ls.b)(ss, Gs, Ys, {
+       const bF = (0, QF.k)(AF, uF);
+       SF.has(bF) || (SF.add(bF), (0, YF.d)(FF, AF, uF, {
```

#### 1685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12957-L12959` → after: `L13045-L13047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13045-L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13045-L13047) · [Before (L12957-L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12957-L12959)

```diff
-           const fs = (0, Bs.e)(),
-             Gs = fs.CE.B_,
-             Ys = fs.uH.F_(fs.uH.names.meshAttachments);
+           const KF = (0, sF.h)(),
+             AF = KF.UG.Jw,
+             uF = KF.dD.qE(KF.dD.names.meshAttachments);
```

#### 1686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12962` → after: `L13050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13050) · [Before (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12962)

```diff
-             const Ys = null !== (Xs = null === (rs = fs.uH.RJs(Bs.e_)) || void 0 === rs ? void 0 : rs.Y_) && void 0 !== Xs ? Xs : null;
+             const uF = null !== (iF = null === (bF = KF.dD.YsF(sF.TE)) || void 0 === bF ? void 0 : bF.Xw) && void 0 !== iF ? iF : null;
```

#### 1687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12964` → after: `L13052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13052) · [Before (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12964)

```diff
-               for (const fs of Bs.attachments) fs.modelGlb === ds && fs.texture === xs && null === fs.Y_ && es(Bs, Ys, ss, fs);
+               for (const KF of sF.attachments) KF.modelGlb === cF && KF.texture === IF && null === KF.Xw && pF(sF, uF, FF, KF);
```

#### 1688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12966` → after: `L13054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13054) · [Before (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12966)

```diff
-             } else console.error(`Loaded ${(0,ws.j)(ds,xs)} but theres no thinObjectId ${Ys} for parent entity ${Bs.e_}`)
+             } else console.error(`Loaded ${(0,QF.k)(cF,IF)} but theres no thinObjectId ${uF} for parent entity ${sF.TE}`)
```

#### 1689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12970` → after: `L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13058) · [Before (L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12970)

```diff
-         console.error(`Failed to load ${Gs}:`, ss.stack)
+         console.error(`Failed to load ${AF}:`, FF.stack)
```

#### 1690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12976-L12978` → after: `L13064-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13064-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13064-L13066) · [Before (L12976-L12978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12976-L12978)

```diff
-       const Xs = (0, Bs.e)(),
-         rs = Xs.CE.B_,
-         Es = `${(0,ws.j)(fs.modelGlb,fs.texture)}|${fs.modelNode}`;
+       const iF = (0, sF.h)(),
+         bF = iF.UG.Jw,
+         oF = `${(0,QF.k)(KF.modelGlb,KF.texture)}|${KF.modelNode}`;
```

#### 1691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12981` → after: `L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13069) · [Before (L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12981)

```diff
-         if (!ss) return void console.error(`Node ${fs.modelNode} not found in container ${fs.modelGlb}`);
+         if (!FF) return void console.error(`Node ${KF.modelNode} not found in container ${KF.modelGlb}`);
```

#### 1692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12992-L12993` → after: `L13080-L13081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13080-L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13080-L13081) · [Before (L12992-L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12992-L12993)

```diff
-         }), void 0 !== fs.animation && (0, ws.r)(xs), rs.setPickableForType(Es, !0);
-         for (const ds of [ss, ...ss.getChildMeshes()]) ds.material && Xs.CE.L_(ds)
+         }), void 0 !== KF.animation && (0, QF.v)(IF), bF.setPickableForType(oF, !0);
+         for (const cF of [FF, ...FF.getChildMeshes()]) cF.material && iF.UG.pE(cF)
```

#### 1693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13000-L13002` → after: `L13088-L13090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13088-L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13088-L13090) · [Before (L13000-L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13000-L13002)

```diff
-       const us = Xs.sV[Xs.I5][Os];
-       if (rs.setRenderingGroupId(qs, null !== (Gs = null === us || void 0 === us ? void 0 : us.zIndex) && void 0 !== Gs ? Gs : 0), null !== us && void 0 !== us && us.overlayColour) {
-         const [ss, ds, xs] = (0, Ks.ab)(us.overlayColour);
+       const tF = iF.cJ[iF.lN][SF];
+       if (bF.setRenderingGroupId(rF, null !== (AF = null === tF || void 0 === tF ? void 0 : tF.zIndex) && void 0 !== AF ? AF : 0), null !== tF && void 0 !== tF && tF.overlayColour) {
+         const [FF, cF, IF] = (0, kF.X)(tF.overlayColour);
```

#### 1694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13005-L13006` → after: `L13093-L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13093-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13093-L13094) · [Before (L13005-L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13005-L13006)

```diff
-       const gs = Xs.uH.nJs(Os);
-       if (rs.set(qs, "aLightLevels", null !== (Ys = null === gs || void 0 === gs ? void 0 : gs._lightLevels) && void 0 !== Ys ? Ys : Ns.e), fs.overlayColour) {
+       const RF = iF.dD.ysF(SF);
+       if (bF.set(rF, "aLightLevels", null !== (uF = null === RF || void 0 === RF ? void 0 : RF._lightLevels) && void 0 !== uF ? uF : GF.d), KF.overlayColour) {
```

#### 1695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13010` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13098) · [Before (L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13010)

```diff
-       if (fs.Y_ = qs, void 0 !== fs.animation) {
+       if (KF.Xw = rF, void 0 !== KF.animation) {
```

#### 1696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13012` → after: `L13100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13100) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13012)

```diff
-         void 0 === ds && (ds = Vs.b.fromRests(rs, Es, fs.animation, (0, Vs.h)(rs, qs)), ps.set(Es, ds)), fs.clipPose = ds, null !== ds && ss.animatedAttachments.push(fs)
+         void 0 === cF && (cF = zF.d.fromRests(bF, oF, KF.animation, (0, zF.n)(bF, rF)), VF.set(oF, cF)), KF.clipPose = cF, null !== cF && FF.animatedAttachments.push(KF)
```

#### 1697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13017` → after: `L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13105) · [Before (L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13017)

```diff
-       const fs = ss.uH.getState(ds, ss.uH.names.meshAttachments);
+       const KF = FF.dD.getState(cF, FF.dD.names.meshAttachments);
```

#### 1698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13019` → after: `L13107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13107) · [Before (L13019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13019)

```diff
-         for (const Bs of fs.attachments) null !== Bs.Y_ && ss.CE.B_.setPickable(Bs.Y_, xs)
+         for (const sF of KF.attachments) null !== sF.Xw && FF.UG.Jw.setPickable(sF.Xw, IF)
```

#### 1699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13027-L13029` → after: `L13115-L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13115-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13115-L13117) · [Before (L13027-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13027-L13029)

```diff
-         pH: function(ds, xs) {
-           xs.zIndexSub = Xs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|zIndex`, (ds => {
-             for (const fs of xs.attachments) null !== fs.Y_ && ss.CE.B_.setRenderingGroupId(fs.Y_, ds)
+         PD: function(cF, IF) {
+           IF.zIndexSub = iF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|zIndex`, (cF => {
+             for (const KF of IF.attachments) null !== KF.Xw && FF.UG.Jw.setRenderingGroupId(KF.Xw, cF)
```

#### 1700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13032` → after: `L13120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13120) · [Before (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13032)

```diff
-         rD: function(ds, xs) {
+         jU: function(cF, IF) {
```

#### 1701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13034` → after: `L13122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13122) · [Before (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13034)

```diff
-           const fs = ss.CE.B_;
+           const KF = FF.UG.Jw;
```

#### 1702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13036-L13037` → after: `L13124-L13125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13124-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13124-L13125) · [Before (L13036-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13036-L13037)

```diff
-             if (null !== ss.Y_ && fs.has(ss.Y_)) try {
-               fs.delete(ss.Y_)
+             if (null !== FF.Xw && KF.has(FF.Xw)) try {
+               KF.delete(FF.Xw)
```

#### 1703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13039` → after: `L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13127) · [Before (L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13039)

```diff
-               console.error(`Failed to cleanup attachment ${ss.Y_} of entity ${ds}:`, Bs.stack)
+               console.error(`Failed to cleanup attachment ${FF.Xw} of entity ${cF}:`, sF.stack)
```

#### 1704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13043` → after: `L13131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13131) · [Before (L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13043)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 1705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13047-L13048` → after: `L13135-L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13135-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13135-L13136) · [Before (L13047-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13047-L13048)

```diff
-             const ds = null !== (Bs = null === (Gs = ss.uH.RJs(Ys.e_)) || void 0 === Gs ? void 0 : Gs.Y_) && void 0 !== Bs ? Bs : null;
-             null === ds || (0, fs.pausesOutOfView)(ss, Ys.e_, ds) || Ws(ss, Ys)
+             const cF = null !== (sF = null === (AF = FF.dD.YsF(uF.TE)) || void 0 === AF ? void 0 : AF.Xw) && void 0 !== sF ? sF : null;
+             null === cF || (0, KF.pausesOutOfView)(FF, uF.TE, cF) || DF(FF, uF)
```

#### 1706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13055` → after: `L13143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13143) · [Before (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13055)

```diff
-       const xs = ss.uH.getState(ds, ss.uH.names.meshAttachments);
+       const IF = FF.dD.getState(cF, FF.dD.names.meshAttachments);
```

#### 1707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13060-L13062` → after: `L13148-L13150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13148-L13150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13148-L13150) · [Before (L13060-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13060-L13062)

```diff
-       const xs = ss.CE.B_,
-         fs = ss.Zk / 1e3;
-       for (const Bs of ds.animatedAttachments) Bs.clipPose.write(xs, Bs.Y_, fs)
+       const IF = FF.UG.Jw,
+         KF = FF.UH / 1e3;
+       for (const sF of cF.animatedAttachments) sF.clipPose.write(IF, sF.Xw, KF)
```

#### 1708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13066` → after: `L13154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13154) · [Before (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13066)

```diff
-       const fs = ss.uH.getState(ds, ss.uH.names.meshAttachments);
+       const KF = FF.dD.getState(cF, FF.dD.names.meshAttachments);
```

#### 1709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13069` → after: `L13157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13157) · [Before (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13069)

```diff
-           if (Bs.Y_ === xs) return !0;
+           if (sF.Xw === IF) return !0;
```

#### 1710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13075` → after: `L13163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13163) · [Before (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13075)

```diff
-       return Us(ss, ds, null !== (fs = xs.attachments) && void 0 !== fs ? fs : [])
+       return aF(FF, cF, null !== (KF = IF.attachments) && void 0 !== KF ? KF : [])
```

#### 1711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13084-L13087` → after: `L13172-L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13172-L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13172-L13175) · [Before (L13084-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13084-L13087)

```diff
-       if ((0, Gs.P)(ss)) return console.error("Cannot update mesh attachments for invalid eId", ss), fs;
-       const Xs = (0, Bs.e)(),
-         rs = Xs.uH.RJs(ss);
-       if (!rs) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no mesh`), fs;
+       if ((0, AF.y)(FF)) return console.error("Cannot update mesh attachments for invalid eId", FF), KF;
+       const iF = (0, sF.h)(),
+         bF = iF.dD.YsF(FF);
+       if (!bF) return console.error(`Cannot update mesh attachments for entity ${FF} as it has no mesh`), KF;
```

#### 1712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13089` → after: `L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13177) · [Before (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13089)

```diff
-         Y_: Es
+         Xw: oF
```

#### 1713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13091-L13093` → after: `L13179-L13181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13179-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13179-L13181) · [Before (L13091-L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13091-L13093)

```diff
-       if (null === Es) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no thinObjectId`), fs;
-       const Ns = Xs.uH.getState(ss, Xs.uH.names.meshAttachments);
-       if (!Ns) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no meshAttachments component`), fs;
+       if (null === oF) return console.error(`Cannot update mesh attachments for entity ${FF} as it has no thinObjectId`), KF;
+       const GF = iF.dD.getState(FF, iF.dD.names.meshAttachments);
+       if (!GF) return console.error(`Cannot update mesh attachments for entity ${FF} as it has no meshAttachments component`), KF;
```

#### 1714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13101` → after: `L13189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13189) · [Before (L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13101)

```diff
-               fs.owners.push(xs), ys(ss, fs.Y_, Ys.overlayColour), Bs = !0;
+               KF.owners.push(IF), PF(FF, KF.Xw, uF.overlayColour), sF = !0;
```

#### 1715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13107` → after: `L13195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13195) · [Before (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13107)

```diff
-             Y_: null,
+             Xw: null,
```

#### 1716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13112` → after: `L13200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13200) · [Before (L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13112)

```diff
-         return qs(ss.CE.B_, fs, ds.attachments), Gs
+         return rF(FF.UG.Jw, KF, cF.attachments), AF
```

#### 1717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13114` → after: `L13202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13202) · [Before (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13114)

```diff
-       const Ks = Xs.CE.B_;
+       const kF = iF.UG.Jw;
```

#### 1718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13117` → after: `L13205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13205) · [Before (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13117)

```diff
-         0 === ss.owners.length && (null !== ss.Y_ && Ks.delete(ss.Y_), (0, Ys.ib)(Ns.attachments, ss), null !== ss.clipPose && (0, Ys.ib)(Ns.animatedAttachments, ss), Bs--)
+         0 === FF.owners.length && (null !== FF.Xw && kF.delete(FF.Xw), (0, uF.ib)(GF.attachments, FF), null !== FF.clipPose && (0, uF.ib)(GF.animatedAttachments, FF), sF--)
```

#### 1719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13124-L13125` → after: `L13212-L13213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13212-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13212-L13213) · [Before (L13124-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13124-L13125)

```diff
-       const xs = (0, Bs.e)(),
-         fs = xs.uH.getState(ss, xs.uH.names.meshAttachments);
+       const IF = (0, sF.h)(),
+         KF = IF.dD.getState(FF, IF.dD.names.meshAttachments);
```

#### 1720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13127-L13128` → after: `L13215-L13216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13215-L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13215-L13216) · [Before (L13127-L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13127-L13128)

```diff
-       const Ys = null === (ds = xs.uH.RJs(ss)) || void 0 === ds ? void 0 : ds.Y_;
-       (0, Gs.P)(Ys) || qs(xs.CE.B_, Ys, fs.attachments)
+       const uF = null === (cF = IF.dD.YsF(FF)) || void 0 === cF ? void 0 : cF.Xw;
+       (0, AF.y)(uF) || rF(IF.UG.Jw, uF, KF.attachments)
```

#### 1721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13133` → after: `L13221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13221) · [Before (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13133)

```diff
-       const fs = ss.CE.B_;
+       const KF = FF.UG.Jw;
```

#### 1722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13140` → after: `L13228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13228) · [Before (L13140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13140)

```diff
-   40847: (ss, ds, xs) => {
+   40623: (FF, cF, IF) => {
```

#### 1723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13148-L13153` → after: `L13236-L13241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13236-L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13236-L13241) · [Before (L13148-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13148-L13153)

```diff
-     var fs = xs(2807),
-       Bs = xs(2304),
-       Gs = xs(456),
-       Ys = xs(40864),
-       Xs = xs(40862),
-       rs = xs(467),
+     var KF = IF(2707),
+       sF = IF(2240),
+       AF = IF(450),
+       uF = IF(40638),
+       iF = IF(40631),
+       bF = IF(462),
```

#### 1724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13155-L13157` → after: `L13243-L13245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13243-L13245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13243-L13245) · [Before (L13155-L13157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13155-L13157)

```diff
-       qs = xs(40821),
-       Ns = xs(40264),
-       Ks = xs(40855);
+       rF = IF(40602),
+       GF = IF(40065),
+       kF = IF(40627);
```

#### 1725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13161` → after: `L13249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13249) · [Before (L13161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13161)

```diff
-         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
+         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
```

#### 1726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13170` → after: `L13258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13258) · [Before (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13170)

```diff
-         pH: function(ss, ds) {
+         PD: function(FF, cF) {
```

#### 1727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13178-L13179` → after: `L13266-L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13266-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13266-L13267) · [Before (L13178-L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13178-L13179)

```diff
-         rD: null,
-         UH: function(ds, xs) {
+         jU: null,
+         lD: function(cF, IF) {
```

#### 1728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13183` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13271) · [Before (L13183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13183)

```diff
-             const xs = ss.uH.RJs(Gs.e_);
+             const IF = FF.dD.YsF(AF.TE);
```

#### 1729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13185` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13273) · [Before (L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13185)

```diff
-               Gs.AE = !1;
+               AF.hG = !1;
```

#### 1730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13189` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13277) · [Before (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13189)

```diff
-               zBs: Ys
+               PAF: uF
```

#### 1731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13191-L13192` → after: `L13279-L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13279-L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13279-L13280) · [Before (L13191-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13191-L13192)

```diff
-             if (!(null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.aBs) && void 0 !== fs ? fs : null === (Bs = xs.mesh) || void 0 === Bs ? void 0 : Bs.isEnabled())) {
-               Gs.AE = !1;
+             if (!(null !== (KF = null === uF || void 0 === uF ? void 0 : uF.TAF) && void 0 !== KF ? KF : null === (sF = IF.mesh) || void 0 === sF ? void 0 : sF.isEnabled())) {
+               AF.hG = !1;
```

#### 1732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13196` → after: `L13284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13284) · [Before (L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13196)

```diff
-               Y_: Xs
+               Xw: iF
```

#### 1733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13198` → after: `L13286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13286) · [Before (L13198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13198)

```diff
-             Ys ? Gs._thinObjectId !== Xs && us(Gs, Xs) : Gs._rootMesh !== xs.mesh && gs(Gs, xs.mesh), Ys && (0, Ns.pausesOutOfView)(ss, Gs.e_, Xs) ? Gs.AE = !0 : ps(ss, Gs)
+             uF ? AF._thinObjectId !== iF && tF(AF, iF) : AF._rootMesh !== IF.mesh && RF(AF, IF.mesh), uF && (0, GF.pausesOutOfView)(FF, AF.TE, iF) ? AF.hG = !0 : VF(FF, AF)
```

#### 1734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13205` → after: `L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13293) · [Before (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13205)

```diff
-       ds.AE && null !== ds._thinObjectId && ss.CE.B_.has(ds._thinObjectId) && ps(ss, ds)
+       cF.hG && null !== cF._thinObjectId && FF.UG.Jw.has(cF._thinObjectId) && VF(FF, cF)
```

#### 1735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13209` → after: `L13297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13297) · [Before (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13209)

```diff
-       const xs = ds.isServerControlled ? ds.serverSetRotation[1] : ss.uH.vJs(ds.e_).heading;
+       const IF = cF.isServerControlled ? cF.serverSetRotation[1] : FF.dD.tsF(cF.TE).heading;
```

#### 1736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13214` → after: `L13302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13302) · [Before (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13214)

```diff
-       const xs = ss.uH.getState(ds, "meshRotation");
+       const IF = FF.dD.getState(cF, "meshRotation");
```

#### 1737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13220-L13226` → after: `L13308-L13314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13308-L13314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13308-L13314) · [Before (L13220-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13220-L13226)

```diff
-       ds.AE = !1;
-       const is = ss.uH.qJs(ss.I5),
-         Os = ss.uH.wBs(ds.e_),
-         ps = ds.e_ === ss.I5,
-         us = (0, Ks.b)(ss, ds.e_, Os),
-         gs = ss.uH.vJs(ss.I5),
-         es = ss.uH.vJs(ds.e_),
+       cF.hG = !1;
+       const JF = FF.dD.csF(FF.lN),
+         SF = FF.dD.sAF(cF.TE),
+         VF = cF.TE === FF.lN,
+         tF = (0, kF.d)(FF, cF.TE, SF),
+         RF = FF.dD.tsF(FF.lN),
+         pF = FF.dD.tsF(cF.TE),
```

#### 1738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13229-L13230` → after: `L13317-L13318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13317-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13317-L13318) · [Before (L13229-L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13229-L13230)

```diff
-         const xs = ss.bloxd.getResolvedPhysicsSettings(ss.I5, is.physicsState);
-         null === xs.fixedHeading && xs.steering && is._steeringActiveLastTick ? bs[1] = (0, Xs.k)(ss, is) : bs[1] = (0, Ys.r)(xs, is.steeringHeading, ds.baseRenderRotation[1] + qs.b.getPlayerFacingHeading(ss))
+         const IF = FF.bloxd.getResolvedPhysicsSettings(FF.lN, JF.physicsState);
+         null === IF.fixedHeading && IF.steering && JF._steeringActiveLastTick ? eF[1] = (0, iF.h)(FF, JF) : eF[1] = (0, uF.p)(IF, JF.steeringHeading, cF.baseRenderRotation[1] + rF.e.getPlayerFacingHeading(FF))
```

#### 1739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13233-L13235` → after: `L13321-L13323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13321-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13321-L13323) · [Before (L13233-L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13233-L13235)

```diff
-         if ((null === Os || void 0 === Os ? void 0 : Os.LBs) && ss.bloxd.getRiddenVehicleEId(Os.SK) === ds.e_ && null === ss.bloxd.getLifeformType(ds.e_)) {
-           const ss = Bs.e.lerpWeight(ws * ds._accumulatedDt);
-           bs[1] = ds.renderRotation[1] + Gs.e.computeShortestRotation(ds.renderRotation[1], bs[1]) * ss
+         if ((null === SF || void 0 === SF ? void 0 : SF.AAF) && FF.bloxd.getRiddenVehicleEId(SF.qY) === cF.TE && null === FF.bloxd.getLifeformType(cF.TE)) {
+           const FF = sF.b.lerpWeight(QF * cF._accumulatedDt);
+           eF[1] = cF.renderRotation[1] + AF.d.computeShortestRotation(cF.renderRotation[1], eF[1]) * FF
```

#### 1740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13238-L13239` → after: `L13326-L13327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13326-L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13326-L13327) · [Before (L13238-L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13238-L13239)

```diff
-       const Ws = us ? null !== (xs = null === gs || void 0 === gs ? void 0 : gs.speed) && void 0 !== xs ? xs : 0 : null !== (fs = null === es || void 0 === es ? void 0 : es.speed) && void 0 !== fs ? fs : 0,
-         cs = null !== (rs = null === es || void 0 === es ? void 0 : es.pose) && void 0 !== rs ? rs : "standing",
+       const DF = tF ? null !== (IF = null === RF || void 0 === RF ? void 0 : RF.speed) && void 0 !== IF ? IF : 0 : null !== (KF = null === pF || void 0 === pF ? void 0 : pF.speed) && void 0 !== KF ? KF : 0,
+         LF = null !== (bF = null === pF || void 0 === pF ? void 0 : pF.pose) && void 0 !== bF ? bF : "standing",
```

#### 1741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13244-L13245` → after: `L13332-L13333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13332-L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13332-L13333) · [Before (L13244-L13245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13244-L13245)

```diff
-         ys = !(us && !ps) && !0 === (null === (Ns = ss.sV) || void 0 === Ns || null === (Ls = Ns[ss.I5]) || void 0 === Ls || null === (Vs = Ls[ds.e_]) || void 0 === Vs ? void 0 : Vs.lockHeadToBody),
-         Zs = null !== (Fs = ss.uH.getState(ds.e_, "animator")) && void 0 !== Fs ? Fs : null;
+         PF = !(tF && !VF) && !0 === (null === (GF = FF.cJ) || void 0 === GF || null === (YF = GF[FF.lN]) || void 0 === YF || null === (zF = YF[cF.TE]) || void 0 === zF ? void 0 : zF.lockHeadToBody),
+         TF = null !== (BF = FF.dD.getState(cF.TE, "animator")) && void 0 !== BF ? BF : null;
```

#### 1742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13254` → after: `L13342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13342) · [Before (L13254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13254)

```diff
-       const Gs = (0, fs.e)().CE.B_.getNodeNames(ds),
+       const AF = (0, KF.h)().UG.Jw.getNodeNames(cF),
```

#### 1743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13298` → after: `L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13386) · [Before (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13298)

```diff
-       let bs = Ks ? 0 : null !== rs && void 0 !== rs ? rs : 0,
+       let eF = kF ? 0 : null !== bF && void 0 !== bF ? bF : 0,
```

#### 1744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13306` → after: `L13394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13394) · [Before (L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13306)

```diff
-           vs = Math.max(vs, null !== (Us = Vs[fs].rotationsPerSecond) && void 0 !== Us ? Us : Fs)
+           xF = Math.max(xF, null !== (aF = zF[KF].rotationsPerSecond) && void 0 !== aF ? aF : BF)
```

#### 1745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13312-L13313` → after: `L13400-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13400-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13400-L13401) · [Before (L13312-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13312-L13313)

```diff
-           xs = Ks ? 0 : null !== rs && void 0 !== rs ? rs : ss.softTolerance,
-           Ys = Ks ? null : null !== qs && void 0 !== qs ? qs : ss.hardTolerance,
+           IF = kF ? 0 : null !== bF && void 0 !== bF ? bF : FF.softTolerance,
+           uF = kF ? null : null !== rF && void 0 !== rF ? rF : FF.hardTolerance,
```

#### 1746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13317` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13405) · [Before (L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13317)

```diff
-         const Ns = Ks ? vs : null !== (Ts = ss.rotationsPerSecond) && void 0 !== Ts ? Ts : Fs,
+         const GF = kF ? xF : null !== (qF = FF.rotationsPerSecond) && void 0 !== qF ? qF : BF,
```

#### 1747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13322-L13323` → after: `L13410-L13411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13410-L13411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13410-L13411) · [Before (L13322-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13322-L13323)

```diff
-             xs = Gs.e.computeShortestRotation(Ss[fs], Xs[fs]);
-           xs < -bs ? Xs[fs] = Ss[fs] - bs : xs > bs && (Xs[fs] = Ss[fs] + bs);
+             IF = AF.d.computeShortestRotation(MF[KF], iF[KF]);
+           IF < -eF ? iF[KF] = MF[KF] - eF : IF > eF && (iF[KF] = MF[KF] + eF);
```

#### 1748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13326` → after: `L13414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13414) · [Before (L13326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13326)

```diff
-             const ss = Gs.e.computeShortestRotation(Ss[fs], Es[fs]),
+             const FF = AF.d.computeShortestRotation(MF[KF], oF[KF]),
```

#### 1749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13330` → after: `L13418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13418) · [Before (L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13330)

```diff
-           Bs || (Es[fs] = Gs.e.applyRotation(Es[fs], Xs[fs], ws)), Xs[fs] === ss && Es[fs] === ds || (Rs = !0)
+           sF || (oF[KF] = AF.d.applyRotation(oF[KF], iF[KF], QF)), iF[KF] === FF && oF[KF] === cF || (fF = !0)
```

#### 1750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13335` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13423) · [Before (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13335)

```diff
-       const ys = (0, fs.e)().CE.B_,
+       const PF = (0, KF.h)().UG.Jw,
```

#### 1751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13344` → after: `L13432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13432) · [Before (L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13344)

```diff
-         const Bs = Gs.e.computeShortestRotation(xs[1], Ss[1]);
+         const sF = AF.d.computeShortestRotation(IF[1], MF[1]);
```

#### 1752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13356` → after: `L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13444) · [Before (L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13356)

```diff
-   40880: (ss, ds, xs) => {
+   40659: (FF, cF, IF) => {
```

#### 1753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13361-L13364` → after: `L13449-L13452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13449-L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13449-L13452) · [Before (L13361-L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13361-L13364)

```diff
-     var fs = xs(40904),
-       Bs = xs(856),
-       Gs = xs(8215),
-       Ys = xs(467),
+     var KF = IF(40672),
+       sF = IF(879),
+       AF = IF(8275),
+       uF = IF(462),
```

#### 1754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13366-L13372` → after: `L13454-L13460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13454-L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13454-L13460) · [Before (L13366-L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13366-L13372)

```diff
-       rs = xs(40886),
-       Es = xs(11351),
-       qs = xs(40864),
-       Ns = xs(40871),
-       Ks = xs(40875);
-     var ws = xs(2304),
-       Ls = xs(456);
+       bF = IF(40662),
+       oF = IF(11284),
+       rF = IF(40638),
+       GF = IF(40643),
+       kF = IF(40652);
+     var QF = IF(2240),
+       YF = IF(450);
```

#### 1755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13377` → after: `L13465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13465) · [Before (L13377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13377)

```diff
-     const us = [0, 1, 8, 255, "length", "d", "e", 116, 110, 4, "undefined", void 0, 145, 181, "b", 63, 6, "fromCodePoint", 7, 12, "push", 195, 54, 3, "h", "c", 216, 9, "g", 91, "f", 8191, 88, 13, 14, 33554432, 2, 67108864, 203, "i", 221, 175, 245, "a", 226, 5, 103, 77, 184, 232,  … [truncated]
+     const tF = ["b", 0, 1, "h", "c", "a", 9, 7, "e", "f", 4, 8, 255, "length", 219, "undefined", void 0, 25, 187, 63, 6, "fromCodePoint", 12, "push", 174, 92, 181, 91, 184, 8191, 88, 13, 14, "d", 54, "g", 5, 3, 142, 1023, 90, 65536, 10, 55296, 56320, 223, 2, 128, 31, 15, 18, 161, … [truncated]
```

#### 1756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13380-L13385` → after: `L13468-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13468-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13468-L13471) · [Before (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13380-L13385)

```diff
-       return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(ss) {
-         var ds, xs, fs, Bs, Gs, Ys, Xs;
-         for (bs(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = us[0], Gs = us[0], Ys = -us[1]), Xs = us[0]; Xs < xs; Xs++) {
-           var rs = '>THlLohdsktABbcIOJmfjSNPXEqWFVCKapUrMQDZGgY}uxiR@{(5ne8%!<4*+~z_&2^#=:"67],|[v?`9./)1y30;$w'.indexOf(ds[Xs]);
-           if (rs !== -us[1])
-             if (Ys < us[0]) Ys = rs;
+       return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = function(...FF) {
+         for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = ')Wk,&H1@}ZR(^gPz]Ubpm_hXa8nDVs2eJN0vuS:7|CFwL>r93x6/$"K5<`Oq+l#d4cyA~.GoIiEMQ?*YBT=[{t;%!fj', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[0]].length, FF[tF[10]] = [], FF[tF[8]] = tF[1], FF[tF[9]] = tF[1], FF[tF[7]] = -tF[ … [truncated]
+           if (FF[tF[6]] = FF[tF[5]].indexOf(FF[tF[0]][FF[tF[3]]]), FF[tF[6]] !== -tF[2])
+             if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[tF[6]];
```

#### 1757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13387` → after: `L13473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13473) · [Before (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13387)

```diff
-               bs(Ys += rs * us[29], Bs |= Ys << Gs, Gs += (Ys & us[31]) > us[32] ? us[33] : us[34]);
+               MF(FF[tF[7]] += FF[tF[6]] * tF[27], FF[tF[8]] |= FF[tF[7]] << FF[tF[9]], FF[tF[9]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13389-L13399` → after: `L13475-L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13475-L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13475-L13479) · [Before (L13389-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13389-L13399)

```diff
-                 bs(fs.push(Bs & us[3]), Bs >>= us[2], Gs -= us[2])
-               } while (Gs > us[18]);
-               Ys = -us[1]
-             }
-         }
-         return Ys > -us[1] && fs.push((Bs | Ys << Gs) & us[3]), es(fs)
-       }(ps[ss[us[0]]]) : Os[ss[us[0]]]
-     }
- 
-     function es(...ss) {
-       return ss[us[4]] = us[1], typeof ls !== us[10] && ls ? (new ls).decode(new os(ss[us[0]])) : typeof ms !== us[10] && ms ? ms.from(ss[us[0]]).toString("utf-8") : ks(ss[us[0]])
+                 MF(FF[tF[10]].push(FF[tF[8]] & tF[12]), FF[tF[8]] >>= tF[11], FF[tF[9]] -= tF[11])
+               } while (FF[tF[9]] > tF[7]);
+               FF[tF[7]] = -tF[2]
+             } return FF[tF[7]] > -tF[2] && FF[tF[10]].push((FF[tF[8]] | FF[tF[7]] << FF[tF[9]]) & tF[12]), pF(FF[tF[10]])
+       }(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
```

#### 1759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13403-L13416` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13483) · [Before (L13403-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13403-L13416)

```diff
-       if (ss[us[4]] = us[23], ss[us[0]] === function(...ss) {
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(...ss) {
-             for (bs(ss[us[4]] = us[1], ss[-us[26]] = '_3#9AdvFPK>bp4z.Q8W]HN"s1@Oc(`,hU*/u{~tS0o|)k2TMw=DJ:Rm+xI6Ln<V?%lfgY[Gj;aB7$qCZEiX^yer}5&!', ss[-us[8]] = "" + (ss[us[0]] || ""), ss[us[25]] = ss[-us[8]].length, ss[us[9]] = [], ss[us[6]] = us[0], ss[us[30]] = us[0], ss[us[28 … [truncated]
-               if (ss[us[27]] = ss[-us[26]].indexOf(ss[-us[8]][ss[us[24]]]), ss[us[27]] !== -us[1])
-                 if (ss[us[28]] < us[0]) ss[us[28]] = ss[us[27]];
-                 else {
-                   bs(ss[us[28]] += ss[us[27]] * us[29], ss[us[6]] |= ss[us[28]] << ss[us[30]], ss[us[30]] += (ss[us[28]] & us[31]) > us[32] ? us[33] : us[34]);
-                   do {
-                     bs(ss[us[9]].push(ss[us[6]] & us[3]), ss[us[6]] >>= us[2], ss[us[30]] -= us[2])
-                   } while (ss[us[30]] > us[18]);
-                   ss[us[28]] = -us[1]
-                 } return ss[us[28]] > -us[1] && ss[us[9]].push((ss[us[6]] | ss[us[28]] << ss[us[30]]) & us[3]), es(ss[us[9]])
-           }(ps[ss[us[0]]]) : Os[ss[us[0]]]
-         }(us[89]) + us[85]) return ss[us[1]] + ss[us[36]]
+       return FF[tF[13]] = tF[2], typeof lF !== tF[15] && lF ? (new lF).decode(new HF(FF[tF[1]])) : typeof OF !== tF[15] && OF ? OF.from(FF[tF[1]]).toString("utf-8") : mF(FF[tF[1]])
```

#### 1760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13424-L13425` → after: `L13491-L13492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13491-L13492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13491-L13492) · [Before (L13424-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13424-L13425)

```diff
-     bs(Os = {}, ps = ["cGm|k+NsJ^kj&WKVcGB,I,7nR^k2^QHC", "Mq{hd.[XjfPh5DzM@<H", "GQR[WGMCO<c`>ZSGlkS%k+3G**D@A/?qZPyd1xOn}s>p5DLKGhL,}8)T", "^x:F}||<?*PJSMpMa<C%A@ogd", '*QVtVy,,C^fQg79UA}R{R=jM=b3Ns67KT<eK&1"BI_B=po', "ZJe,M9ERe8qlc~^Q1K|eFD.54*B4X*4FSB_[3[IdHk&!3:k", 'YBfV{"KV … [truncated]
-       bs(ss[us[4]] = us[0], ss[us[8]] = [function() {
+     MF(SF = {}, VF = ["!q^ejin$)yo+5O8Cqop?@#JkWK0I:=1", "n~+?([l9~ZybZ]]nd1HeP.TCJzSi#.qF", "#q]250Dvl#I?ek", "tVx1&Yc`rbXY#T#spKGi@6r4g_{Apq]|&y^@krtXBb|", '(~U1U`8"k^b#,Gie9om@', "4XSe5Y*$z_rqBzR8MUA}%`}GTZRI:G>7J3Gxt[N@cd[dYk%|;3dKslnk", 'Ecdiq"9vd<8Dcu42W^diyr:a)+/qu,UmS,)2Y … [truncated]
+       MF(FF[tF[13]] = tF[1], FF[tF[5]] = [function() {
```

#### 1761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13433` → after: `L13500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13500) · [Before (L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13433)

```diff
-       }], ss[us[5]] = us[11], ss[us[6]] = []);
+       }], FF[tF[2]] = tF[16], FF[tF[4]] = []);
```

#### 1762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13435` → after: `L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13502) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13435)

```diff
-         bs(ss[us[5]] = Object, ss[us[6]][us[20]]("".__proto__.constructor.name))
+         MF(FF[tF[2]] = Object, FF[tF[4]][tF[23]]("".__proto__.constructor.name))
```

#### 1763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13437-L13440` → after: `L13504-L13507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13504-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13504-L13507) · [Before (L13437-L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13437-L13440)

```diff
-       ss: for (ss[us[7]] = us[0]; ss[us[7]] < ss[us[8]][us[4]]; ss[us[7]]++) try {
-         for (ss[us[5]] = ss[us[8]][ss[us[7]]](), ss[us[9]] = us[0]; ss[us[9]] < ss[us[6]][us[4]]; ss[us[9]]++)
-           if (typeof ss[us[5]][ss[us[6]][ss[us[9]]]] === us[10]) continue ss;
-         return ss[us[5]]
+       FF: for (FF[-tF[14]] = tF[1]; FF[-tF[14]] < FF[tF[5]][tF[13]]; FF[-tF[14]]++) try {
+         for (FF[tF[2]] = FF[tF[5]][FF[-tF[14]]](), FF[tF[10]] = tF[1]; FF[tF[10]] < FF[tF[4]][tF[13]]; FF[tF[10]]++)
+           if (typeof FF[tF[2]][FF[tF[4]][FF[tF[10]]]] === tF[15]) continue FF;
+         return FF[tF[2]]
```

#### 1764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13442-L13444` → after: `L13509-L13511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13509-L13511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13509-L13511) · [Before (L13442-L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13442-L13444)

```diff
-       return ss[us[5]] || this
-     }() || {}, ls = as.TextDecoder, os = as.Uint8Array, ms = as.qE, Is = as.String || String, Qs = as.Array || Array, ks = function(...ss) {
-       return bs(ss[us[4]] = us[0], ss[us[21]] = new Qs(us[80]), ss[us[22]] = Is[us[17]] || Is.fromCharCode, ss[-us[12]] = []),
+       return FF[tF[2]] || this
+     }() || {}, lF = yF.TextDecoder, HF = yF.Uint8Array, OF = yF.zG, UF = yF.String || String, hF = yF.Array || Array, mF = function(...FF) {
+       return MF(FF[tF[13]] = tF[1], FF[-tF[24]] = new hF(tF[47]), FF[tF[25]] = UF[tF[21]] || UF.fromCharCode, FF[-tF[17]] = []),
```

#### 1765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13446-L13447` → after: `L13513-L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13513-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13513-L13514) · [Before (L13446-L13447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13446-L13447)

```diff
-           for (bs(ds[us[4]] = us[1], ds[us[1]] = us[11], ds[us[14]] = us[11], ds[us[13]] = ds[us[0]][us[4]], ss[-us[12]][us[4]] = us[0]), ds[us[5]] = us[0]; ds[us[5]] < ds[us[13]];) bs(ds[us[14]] = ds[us[0]][ds[us[5]]++], ds[us[14]] <= us[78] ? ds[us[1]] = ds[us[14]] : ds[us[14]] … [truncated]
-           return ss[-us[12]].join("")
+           for (MF(cF[tF[13]] = tF[2], cF[-tF[18]] = tF[16], cF[tF[0]] = tF[16], cF[tF[4]] = cF[tF[1]][tF[13]], FF[-tF[17]][tF[13]] = tF[1]), cF[tF[10]] = tF[1]; cF[tF[10]] < cF[tF[4]];) MF(cF[tF[0]] = cF[tF[1]][cF[tF[10]]++], cF[tF[0]] <= tF[57] ? cF[-tF[18]] = cF[tF[0]] : cF[tF[ … [truncated]
+           return FF[-tF[17]].join("")
```

#### 1766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13449` → after: `L13516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13516) · [Before (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13449)

```diff
-     }()), gs(96) in Ss && function() {
+     }()), RF(119) in fF && function(...FF) {
```

#### 1767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13451` → after: `L13518-L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13518-L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13518-L13527) · [Before (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13451)

```diff
-         return ss[us[4]] = us[1], ss[us[0]][us[1]] * us[37] + (ss[us[0]][us[0]] < us[0] ? us[35] | ss[us[0]][us[0]] : ss[us[0]][us[0]])
+         for (MF(FF[tF[13]] = tF[2], FF[tF[2]] = '=AVDtb&B1QSIY/kq<3.h[}sU@yEg6{?^iL#OMd4cvr;5p%NWK"XP`x0,TZ]7mo92_lj$JzFw>(u*8fHa!|n+CRe~)G:', FF[tF[26]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[26]].length, FF[tF[33]] = [], FF[-tF[28]] = tF[1], FF[tF[20]] = tF[1], FF[tF[7]] = … [truncated]
+           if (FF[tF[6]] = FF[tF[2]].indexOf(FF[tF[26]][FF[tF[3]]]), FF[tF[6]] !== -tF[2])
+             if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[tF[6]];
+             else {
+               MF(FF[tF[7]] += FF[tF[6]] * tF[27], FF[-tF[28]] |= FF[tF[7]] << FF[tF[20]], FF[tF[20]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+               do {
+                 MF(FF[tF[33]].push(FF[-tF[28]] & tF[12]), FF[-tF[28]] >>= tF[11], FF[tF[20]] -= tF[11])
+               } while (FF[tF[20]] > tF[7]);
+               FF[tF[7]] = -tF[2]
+             } return FF[tF[7]] > -tF[2] && FF[tF[33]].push((FF[-tF[28]] | FF[tF[7]] << FF[tF[20]]) & tF[12]), pF(FF[tF[33]])
```

#### 1768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13455-L13511` → after: `L13531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13531) · [Before (L13455-L13511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13455-L13511)

```diff
-         switch (ss[us[4]] = us[1], ((ss[us[0]] & us[35]) !== us[0]) * us[1] + (ss[us[0]] < us[0]) * us[36]) {
-           case us[0]:
-             return [ss[us[0]] % us[35], Math.trunc(ss[us[0]] / us[37])];
-           case us[1]:
-             return [ss[us[0]] % us[35] - us[35], Math.trunc(ss[us[0]] / us[37]) + us[1]];
-           case us[36]:
-             return [((ss[us[0]] + us[35]) % us[35] + us[35]) % us[35], Math.round(ss[us[0]] / us[37])];
-           case us[23]:
-             return [ss[us[0]] % us[35], Math.trunc(ss[us[0]] / us[37])]
-         }
-       }
-       let xs = ss([us[36], us[9]]),
-         fs = ss([us[1], us[36]]),
-         Bs = xs + fs,
-         Gs = Bs - fs,
-         Ys = Gs * us[36],
- ... (41 more removed lines; see GitHub link above)
+         return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = cF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
```

#### 1769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13513-L13525` → after: `L13533-L13546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13533-L13546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13533-L13546) · [Before (L13513-L13525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13513-L13525)

```diff
-       if ("heading" === xs[ds(111)]) {
-         function Ns(...ss) {
-           for (bs(ss[us[4]] = us[1], ss[us[1]] = 'OzAoBkXLZnHDsy(G$Ei46!3YUt"b~xh}NV&F21fPl]K_g7a0;r9+wWmeCvI*|J<5@Mup:8`S%j{=.QR/)d^>q,cT?#[', ss[-us[55]] = "" + (ss[us[0]] || ""), ss[us[23]] = ss[-us[55]].length, ss[us[40]] = [], ss[us[45]] = us[0], ss[us[30]] = us[0], ss[us[28 … [truncated]
-             if (ss[us[39]] = ss[us[1]].indexOf(ss[-us[55]][ss[us[2]]]), ss[us[39]] !== -us[1])
-               if (ss[us[28]] < us[0]) ss[us[28]] = ss[us[39]];
-               else {
-                 bs(ss[us[28]] += ss[us[39]] * us[29], ss[us[45]] |= ss[us[28]] << ss[us[30]], ss[us[30]] += (ss[us[28]] & us[31]) > us[32] ? us[33] : us[34]);
-                 do {
-                   bs(ss[us[40]].push(ss[us[45]] & us[3]), ss[us[45]] >>= us[2], ss[us[30]] -= us[2])
-                 } while (ss[us[30]] > us[18]);
-                 ss[us[28]] = -us[1]
-               } return ss[us[28]] > -us[1] && ss[us[40]].push((ss[us[45]] | ss[us[28]] << ss[us[30]]) & us[3]), es(ss[us[40]])
-         }
+       FF[tF[13]] = tF[1],
+         function(...FF) {
+           function cF(...FF) {
+             for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = 'q>m"WK,0H&a{rUSen$TV]Ihp4Cvj?b:!RB.NPX9w)~<O|=+xd2;%JM`F@1k5*z#/f8[76yDu_oQ(l3}^stYiEAGLZcg', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[6]] = FF[tF[0]].length, FF[tF[33]] = [], FF[tF[36]] = tF[1], FF[tF[9]] = tF[1], FF[tF[35]]  … [truncated]
+               if (FF[-tF[34]] = FF[tF[5]].indexOf(FF[tF[0]][FF[tF[11]]]), FF[-tF[34]] !== -tF[2])
+                 if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[-tF[34]];
+                 else {
+                   MF(FF[tF[35]] += FF[-tF[34]] * tF[27], FF[tF[36]] |= FF[tF[35]] << FF[tF[9]], FF[tF[9]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                   do {
+                     MF(FF[tF[33]].push(FF[tF[36]] & tF[12]), FF[tF[36]] >>= tF[11], FF[tF[9]] -= tF[11])
+                   } while (FF[tF[9]] > tF[7]);
+                   FF[tF[35]] = -tF[2]
+                 } return FF[tF[35]] > -tF[2] && FF[tF[33]].push((FF[tF[36]] | FF[tF[35]] << FF[tF[9]]) & tF[12]), pF(FF[tF[33]])
+           }
```

#### 1770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13527-L13535` → after: `L13548-L13549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13548-L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13548-L13549) · [Before (L13527-L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13527-L13535)

```diff
-         function is(...ss) {
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = Ns(ps[ss[us[0]]]) : Os[ss[us[0]]]
-         }
-         return void bs((us[0], Ks[us[5]])(ss[us[1]], ss[us[36]], ss[us[23]], ss[us[9]], ss[us[45]], ss[us[16]], ss[us[0]]), function(ss, ds, xs, fs) {
-           if (null === ss) return;
-           if (xs.RL[1] < -ss.maxFallSpeed) {
-             const Bs = fs / 1e3,
-               Gs = (ws.e.lerpWeight(Bs / ss.slowDownSeconds) * (-ss.maxFallSpeed - xs.RL[1]) - (ss.compensateGravity ? ds.physics.gravity[1] * xs.gravityMultiplier * Bs : 0)) * xs.BX / Bs;
-             Xs().set(Vs, 0, Gs, 0), xs.applyForce(Vs)
+           function IF(...FF) {
+             return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = cF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
```

#### 1771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13553-L13555` → after: `L13552-L13555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13552-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13552-L13555) · [Before (L13553-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13553-L13555)

```diff
-         function Ws(...ss) {
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = gs(ps[ss[us[0]]]) : Os[ss[us[0]]]
-         }
+           function KF(...FF) {
+             for (MF(FF[tF[13]] = tF[2], FF[tF[38]] = [], FF[tF[0]] = tF[1], FF[tF[37]] = FF[tF[1]].length, FF[tF[33]] = tF[16], FF[tF[36]] = tF[16]); FF[tF[0]] < FF[tF[37]];) MF(FF[tF[33]] = FF[tF[1]].charCodeAt(FF[tF[0]]++), FF[tF[33]] >= tF[43] && FF[tF[33]] <= tF[80] && FF[tF[ … [truncated]
+             return FF[tF[38]]
+           }
```

#### 1772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13557-L13584` → after: `L13557-L13560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13557-L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13557-L13560) · [Before (L13557-L13584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13557-L13584)

```diff
-         function cs(...ss) {
-           bs(ss[us[4]] = us[0], ss[us[14]] = function(...ds) {
-             return ds[us[4]] = us[36], ss[us[1]]({}, ds[us[0]], ds[us[1]])
-           }, ss[us[1]] = function(...ds) {
-             if (bs(ds[us[4]] = us[23], ds[us[43]] = {}), ds[us[0]][ds[us[1]] + ds[us[36]]] !== us[11]) return ds[us[0]][ds[us[1]] + ds[us[36]]];
-             if (ds[us[1]] === ds[us[36]]) return us[59];
-             for (ds[us[9]] = us[0]; ds[us[9]] < ds[us[1]].length; ds[us[9]]++) ds[us[43]][ds[us[1]][ds[us[9]]]] === us[11] && (ds[us[43]][ds[us[1]][ds[us[9]]]] = us[0]), ds[us[43]][ds[us[36]][ds[us[9]]]] === us[11] && (ds[us[43]][ds[us[36]][ds[us[9]]]] = us[0]), bs(ds[us[43]][ds[ … [truncated]
-             for (ds[us[25]] in ds[us[43]])
-               if (ds[us[43]][ds[us[25]]] !== us[0]) return ds[us[0]][ds[us[1]] + ds[us[36]]] = us[57], us[57];
-             for (ds[-us[58]] = us[1]; ds[-us[58]] < ds[us[1]].length; ds[-us[58]]++)
-               if (ss[us[1]](ds[us[0]], ds[us[1]].substr(us[0], ds[-us[58]]), ds[us[36]].substr(us[0], ds[-us[58]])) && ss[us[1]](ds[us[0]], ds[us[1]].substr(ds[-us[58]]), ds[us[36]].substr(ds[-us[58]])) || ss[us[1]](ds[us[0]], ds[us[1]].substr(us[0], ds[-us[58]]), ds[us[36]].subs … [truncated]
-             return ds[us[0]][ds[us[1]] + ds[us[36]]] = us[57], us[57]
-           }, console.log(ss[us[14]]))
-         }
-         Ws(us[7]) in Ss && cs(), bs(ss[us[23]][us[76]] = Xs()[Ws(us[65])](ss[us[45]][us[60]]), Xs()[Ws(us[105])](ss[us[23]][us[72]], ss[us[45]][us[60]]))
-       } else {
- ... (12 more removed lines; see GitHub link above)
+           function sF(...cF) {
+             for (MF(cF[tF[13]] = tF[2], cF[-tF[40]] = cF[tF[1]].length, cF[tF[0]] = -tF[2], cF[tF[37]] = tF[16], cF[tF[10]] = ""); ++cF[tF[0]] < cF[-tF[40]];) cF[tF[37]] = cF[tF[1]][cF[tF[0]]], cF[tF[37]] > tF[83] && MF(cF[tF[37]] -= tF[41], cF[tF[10]] += FF[tF[2]](cF[tF[37]] >>> … [truncated]
+             return cF[tF[10]]
+           }
```

#### 1773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13586-L13588` → after: `L13562-L13582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13562-L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13562-L13582) · [Before (L13586-L13588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13586-L13588)

```diff
-         function vs(...ss) {
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = Hs(ps[ss[us[0]]]) : Os[ss[us[0]]]
-         }
+           function AF(...FF) {
+             if (FF[tF[13]] = tF[2], FF[tF[1]] >= tF[43] && FF[tF[1]] <= tF[84]) {
+               function cF(...FF) {
+                 for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = ',M0La6b2Bu9:{4}hjyzo~Ofe>wR"m!X%dWYvZFKQ+]<&TC#;*$7_JgicIrVG1P/5)p.Eq^8Nl?D=|sxtA[3(nU@HS`k', FF[tF[46]] = "" + (FF[tF[1]] || ""), FF[tF[45]] = FF[tF[46]].length, FF[tF[10]] = [], FF[tF[36]] = tF[1], FF[tF[20]] = tF[1], FF[ … [truncated]
+                   if (FF[tF[6]] = FF[tF[5]].indexOf(FF[tF[46]][FF[tF[11]]]), FF[tF[6]] !== -tF[2])
+                     if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[tF[6]];
+                     else {
+                       MF(FF[tF[35]] += FF[tF[6]] * tF[27], FF[tF[36]] |= FF[tF[35]] << FF[tF[20]], FF[tF[20]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                       do {
+                         MF(FF[tF[10]].push(FF[tF[36]] & tF[12]), FF[tF[36]] >>= tF[11], FF[tF[20]] -= tF[11])
+                       } while (FF[tF[20]] > tF[7]);
+                       FF[tF[35]] = -tF[2]
+                     } return FF[tF[35]] > -tF[2] && FF[tF[10]].push((FF[tF[36]] | FF[tF[35]] << FF[tF[20]]) & tF[12]), pF(FF[tF[10]])
+               }
+ 
+               function IF(...FF) {
+ ... (5 more added lines; see GitHub link above)
```

#### 1774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13600-L13609` → after: `L13585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13585) · [Before (L13600-L13609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13600-L13609)

```diff
-             for (bs(ss[us[4]] = us[1], ss[us[43]] = 'INqVTjpGfgbPSUdstHKMJarkABYCnEDRFZlOXeQih;9L}c]1W*#5/m!u<z&v+w%.$7,x>0=6@`)|:(32y4_8?~{["o^', ss[us[14]] = "" + (ss[us[0]] || ""), ss[us[23]] = ss[us[14]].length, ss[us[5]] = [], ss[us[45]] = us[0], ss[us[16]] = us[0], ss[us[18 … [truncated]
-               if (ss[-us[71]] = ss[us[43]].indexOf(ss[us[14]][ss[-us[70]]]), ss[-us[71]] !== -us[1])
-                 if (ss[us[18]] < us[0]) ss[us[18]] = ss[-us[71]];
-                 else {
-                   bs(ss[us[18]] += ss[-us[71]] * us[29], ss[us[45]] |= ss[us[18]] << ss[us[16]], ss[us[16]] += (ss[us[18]] & us[31]) > us[32] ? us[33] : us[34]);
-                   do {
-                     bs(ss[us[5]].push(ss[us[45]] & us[3]), ss[us[45]] >>= us[2], ss[us[16]] -= us[2])
-                   } while (ss[us[16]] > us[18]);
-                   ss[us[18]] = -us[1]
-                 } return ss[us[18]] > -us[1] && ss[us[5]].push((ss[us[45]] | ss[us[18]] << ss[us[16]]) & us[3]), es(ss[us[5]])
+             return cF[tF[13]] = tF[46], FF[tF[2]](cF[tF[1]] >> cF[tF[2]] & tF[19] | tF[47])
```

#### 1775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13612-L13613` → after: `L13588-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13588-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13588-L13594) · [Before (L13612-L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13612-L13613)

```diff
-           function ys(ss) {
-             return typeof Os[ss] === us[10] ? Os[ss] = Ts(ps[ss]) : Os[ss]
+           function iF(...cF) {
+             return cF[tF[13]] = tF[2], (cF[tF[1]] & tF[85]) == tF[1] ? FF[tF[2]](cF[tF[1]]) : (cF[tF[2]] = "", (cF[tF[1]] & tF[86]) == tF[1] ? cF[tF[2]] = FF[tF[2]](cF[tF[1]] >> tF[20] & tF[48] | tF[61]) : (cF[tF[1]] & tF[88]) == tF[1] ? MF(AF(cF[tF[1]]), cF[tF[2]] = FF[tF[2]](cF … [truncated]
+           }
+ 
+           function bF(...FF) {
+             for (MF(FF[tF[13]] = tF[2], FF[-tF[51]] = KF(FF[tF[1]]), FF[tF[46]] = FF[-tF[51]].length, FF[tF[37]] = -tF[2], FF[tF[52]] = tF[16], FF[tF[36]] = ""); ++FF[tF[37]] < FF[tF[46]];) MF(FF[tF[52]] = FF[-tF[51]][FF[tF[37]]], FF[tF[36]] += iF(FF[tF[52]]));
+             return FF[tF[36]]
```

#### 1776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13615-L13616` → after: `L13596-L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13596-L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13596-L13597) · [Before (L13615-L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13615-L13616)

```diff
-           const Zs = Xs()[ys(121) + "t"](ss[us[45]][us[60]], ss[us[23]][us[72]]);
-           if (Zs > us[9] * xs[ys(us[51]) + ys(us[73]) + us[6]] * xs[ys(us[51]) + ys(us[73]) + us[6]]) {
+ 
+           function oF(...cF) {
```

#### 1777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13618-L13620` → after: `L13599-L13601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13599-L13601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13599-L13601) · [Before (L13618-L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13618-L13620)

```diff
-               for (bs(ss[us[4]] = us[1], ss[us[43]] = '^{,1u+.v$;%x7j?0|U!D&C@teo<RK95yZ=HOBMsnzlr#Aa(QfG`mLIp3:~JSN/cgk}W>b)4]d2F[T6VwPi*EXhY8"q_', ss[us[14]] = "" + (ss[us[0]] || ""), ss[us[74]] = ss[us[14]].length, ss[us[75]] = [], ss[us[6]] = us[0], ss[us[16]] = us[0], ss[us[ … [truncated]
-                 if (ss[us[39]] = ss[us[43]].indexOf(ss[us[14]][ss[-us[34]]]), ss[us[39]] !== -us[1])
-                   if (ss[us[18]] < us[0]) ss[us[18]] = ss[us[39]];
+               for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = 'YGrhAPBOCDmUQVfkgLeWIdpHEo8uv=z30jSR(5.![^7t_9Xw?sl4|2n&a`Z%x:>FJ,#yKNM6bc{~qiT*1+$<)];@}/"', FF[tF[46]] = "" + (FF[tF[1]] || ""), FF[tF[37]] = FF[tF[46]].length, FF[tF[10]] = [], FF[-tF[55]] = tF[1], FF[-tF[56]] = tF[1], FF[ … [truncated]
+                 if (FF[-tF[54]] = FF[tF[5]].indexOf(FF[tF[46]][FF[-tF[53]]]), FF[-tF[54]] !== -tF[2])
+                   if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[-tF[54]];
```

#### 1778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13622` → after: `L13603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13603) · [Before (L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13622)

```diff
-                     bs(ss[us[18]] += ss[us[39]] * us[29], ss[us[6]] |= ss[us[18]] << ss[us[16]], ss[us[16]] += (ss[us[18]] & us[31]) > us[32] ? us[33] : us[34]);
+                     MF(FF[tF[7]] += FF[-tF[54]] * tF[27], FF[-tF[55]] |= FF[tF[7]] << FF[-tF[56]], FF[-tF[56]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13624-L13627` → after: `L13605-L13608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13605-L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13605-L13608) · [Before (L13624-L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13624-L13627)

```diff
-                       bs(ss[us[75]].push(ss[us[6]] & us[3]), ss[us[6]] >>= us[2], ss[us[16]] -= us[2])
-                     } while (ss[us[16]] > us[18]);
-                     ss[us[18]] = -us[1]
-                   } return ss[us[18]] > -us[1] && ss[us[75]].push((ss[us[6]] | ss[us[18]] << ss[us[16]]) & us[3]), es(ss[us[75]])
+                       MF(FF[tF[10]].push(FF[-tF[55]] & tF[12]), FF[-tF[55]] >>= tF[11], FF[-tF[56]] -= tF[11])
+                     } while (FF[-tF[56]] > tF[7]);
+                     FF[tF[7]] = -tF[2]
+                   } return FF[tF[7]] > -tF[2] && FF[tF[10]].push((FF[-tF[55]] | FF[tF[7]] << FF[-tF[56]]) & tF[12]), pF(FF[tF[10]])
```

#### 1780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13631` → after: `L13612-L13631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13612-L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13612-L13631) · [Before (L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13631)

```diff
-               return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = Cs(ps[ss[us[0]]]) : Os[ss[us[0]]]
+               return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = IF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+             }
+             if (cF[tF[13]] = tF[1], FF[tF[46]] >= FF[tF[37]]) {
+               function sF(...FF) {
+                 for (MF(FF[tF[13]] = tF[2], FF[tF[58]] = '(cbojwDxKF$JO90?&UMH#@%I*y;T>ZCEP,!5XW:Vdk+2Bai|uhsv[{]pg~<^z"3LfeNR78A.Y1l_6q/mtS4`QG)=r}n', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[-tF[57]] = FF[tF[0]].length, FF[tF[10]] = [], FF[tF[36]] = tF[1], FF[tF[20]] = tF[1], FF[ … [truncated]
+                   if (FF[-tF[59]] = FF[tF[58]].indexOf(FF[tF[0]][FF[tF[11]]]), FF[-tF[59]] !== -tF[2])
+                     if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[-tF[59]];
+                     else {
+                       MF(FF[tF[35]] += FF[-tF[59]] * tF[27], FF[tF[36]] |= FF[tF[35]] << FF[tF[20]], FF[tF[20]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                       do {
+                         MF(FF[tF[10]].push(FF[tF[36]] & tF[12]), FF[tF[36]] >>= tF[11], FF[tF[20]] -= tF[11])
+                       } while (FF[tF[20]] > tF[7]);
+                       FF[tF[35]] = -tF[2]
+                     } return FF[tF[35]] > -tF[2] && FF[tF[10]].push((FF[tF[36]] | FF[tF[35]] << FF[tF[20]]) & tF[12]), pF(FF[tF[10]])
+               }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 1781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13635-L13647` → after: `L13639-L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13639-L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13639-L13681) · [Before (L13635-L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13635-L13647)

```diff
-               var ds;
-               bs(ss[us[4]] = us[0], ds = function(...ss) {
-                 bs(ss[us[4]] = us[1], this.capacity = ss[us[0]], this.length = us[0], this.map = {}, this.head = us[54], this.tail = us[54])
-               }, ds.prototype.get = function(...ss) {
-                 var ds;
-                 return bs(ss[us[4]] = us[1], ds = this.map[ss[us[0]]]), ds ? (this.remove(ds), this.insert(ds.key, ds.val), ds.val) : -us[1]
-               }, ds.prototype.put = function(...ss) {
-                 bs(ss[us[4]] = us[36], this.map[ss[us[0]]] ? (this.remove(this.map[ss[us[0]]]), this.insert(ss[us[0]], ss[us[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[us[0]], ss[us[1]])) : (this.insert(ss[us[0]], ss[us[1]]), this.length++))
-               }, ds.prototype.remove = function(...ss) {
-                 bs(ss[us[4]] = us[1], ss[us[1]] = ss[us[0]].prev, ss[us[36]] = ss[us[0]].next), ss[us[36]] && (ss[us[36]].prev = ss[us[1]]), ss[us[1]] && (ss[us[1]].next = ss[us[36]]), this.head === ss[us[0]] && (this.head = ss[us[36]]), this.tail === ss[us[0]] && (this.tail = ss … [truncated]
-               }, ds.prototype.insert = function(...ss) {
-                 bs(ss[us[4]] = us[36], ss[us[43]] = new List(ss[us[0]], ss[us[1]]), this.tail ? (this.tail.next = ss[us[43]], ss[us[43]].prev = this.tail, this.tail = ss[us[43]]) : (this.tail = ss[us[43]], this.head = ss[us[43]]), this.map[ss[us[0]]] = ss[us[43]])
-               }, console.log(ds))
+               for (MF(FF[tF[13]] = tF[2], FF[tF[63]] = 'L)BOCnYXUoHirlKsDIfAjRhpMtEbeSGFmNdJWPQk+=uZ9x?&VTcq3^ag">2y{0[}]6@v(15;_`7,%:4~.w!#<$/|z8*', FF[tF[46]] = "" + (FF[tF[1]] || ""), FF[-tF[62]] = FF[tF[46]].length, FF[-tF[66]] = [], FF[tF[65]] = tF[1], FF[tF[9]] = tF[1], FF[ … [truncated]
+                 if (FF[tF[64]] = FF[tF[63]].indexOf(FF[tF[46]][FF[tF[3]]]), FF[tF[64]] !== -tF[2])
+                   if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[tF[64]];
+                   else {
+                     MF(FF[tF[7]] += FF[tF[64]] * tF[27], FF[tF[65]] |= FF[tF[7]] << FF[tF[9]], FF[tF[9]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                     do {
+                       MF(FF[-tF[66]].push(FF[tF[65]] & tF[12]), FF[tF[65]] >>= tF[11], FF[tF[9]] -= tF[11])
+                     } while (FF[tF[9]] > tF[7]);
+                     FF[tF[7]] = -tF[2]
+                   } return FF[tF[7]] > -tF[2] && FF[-tF[66]].push((FF[tF[65]] | FF[tF[7]] << FF[tF[9]]) & tF[12]), pF(FF[-tF[66]])
+             }
+ 
+             function KF(...FF) {
+               return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = IF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+             }
+             if (cF[tF[13]] = tF[1], MF(cF[tF[0]] = tF[16], cF[tF[2]] = tF[16], cF[tF[46]] = tF[16], cF[tF[8]] = tF[16], cF[tF[9]] = tF[16]), FF[tF[46]] > FF[tF[37]]) throw Error(RF(tF[47]));
+ ... (27 more added lines; see GitHub link above)
```

#### 1782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13649` → after: `L13683-L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13683-L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13683-L13684) · [Before (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13649)

```diff
-             ys(us[70]) in Ss && zs(), bs(ss[us[23]][As(125)] = us[0], ss[us[23]][us[76]] = Math[As(126)](Zs))
+             if ((cF[tF[0]] & tF[104]) == tF[71] && (MF(cF[tF[2]] = oF(), cF[tF[46]] = oF(), cF[tF[8]] = oF(), cF[tF[9]] = (cF[tF[0]] & tF[7]) << tF[50] | cF[tF[2]] << tF[22] | cF[tF[46]] << tF[20] | cF[tF[8]]), cF[tF[9]] >= tF[41] && cF[tF[9]] <= tF[105])) return cF[tF[9]];
+             throw Error(KF(131))
```

#### 1783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13651` → after: `L13686-L13707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13686-L13707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13686-L13707) · [Before (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13651)

```diff
-         }
+ 
+           function GF(...cF) {
+             for (MF(cF[tF[13]] = tF[2], FF[tF[33]] = KF(cF[tF[1]]), FF[tF[37]] = FF[tF[33]].length, FF[tF[46]] = tF[1], cF[tF[2]] = [], cF[-tF[72]] = tF[16]);
+               (cF[-tF[72]] = rF()) !== tF[73];) cF[tF[2]].push(cF[-tF[72]]);
+             return sF(cF[tF[2]])
+           }
+           FF[tF[13]] = tF[2], FF[tF[2]] = String.fromCharCode, MF(FF[tF[33]] = tF[16], FF[tF[37]] = tF[16], FF[tF[46]] = tF[16]), MF(FF[tF[1]].version = IF(132), FF[tF[1]].encode = bF, FF[tF[1]].decode = GF)
+         }(typeof exports === IF(tF[132]) + IF(134) ? this.utf8 = {} : exports)
+     }(), JF = (...FF) => {
+       function cF(...FF) {
+         return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = function(...FF) {
+           for (MF(FF[tF[13]] = tF[2], FF[-tF[74]] = '6~*Ri,wMUx|5#KJOe%y0?ZhH+!_d/bF7j&DQSN3>4vzTVkgro];{=`X<@9nY$1G.cCqB[:safuLpAIW}lPm(^E8t"2)', FF[-tF[75]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[-tF[75]].length, FF[tF[77]] = [], FF[tF[36]] = tF[1], FF[tF[9]] = tF[1], FF[tF[7 … [truncated]
+             if (FF[tF[76]] = FF[-tF[74]].indexOf(FF[-tF[75]][FF[tF[3]]]), FF[tF[76]] !== -tF[2])
+               if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[tF[76]];
+               else {
+                 MF(FF[tF[7]] += FF[tF[76]] * tF[27], FF[tF[36]] |= FF[tF[7]] << FF[tF[9]], FF[tF[9]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+ ... (6 more added lines; see GitHub link above)
```

#### 1784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13653-L13657` → after: `L13709-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13709-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13709-L13713) · [Before (L13653-L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13653-L13657)

```diff
-       if (ss[us[27]] = us[1], ss[us[23]][us[76]] > us[0]) {
-         function as(...ss) {
-           for (bs(ss[us[4]] = us[1], ss[us[1]] = 'OZJaHELlUorbifdDF)/$e~XSPmkN|;cGsxhIgyCj1pqR:%z5#(TYtM`.QnB>!AK^,Wwv=8@2"<{0}49?3u7]+_&*6V[', ss[us[36]] = "" + (ss[us[0]] || ""), ss[us[25]] = ss[us[36]].length, ss[us[9]] = [], ss[us[6]] = us[0], ss[-us[77]] = us[0], ss[us[18]]  … [truncated]
-             if (ss[us[27]] = ss[us[1]].indexOf(ss[us[36]][ss[us[24]]]), ss[us[27]] !== -us[1])
-               if (ss[us[18]] < us[0]) ss[us[18]] = ss[us[27]];
+       FF[tF[13]] = tF[6], cF(tF[109]) in fF && function(...FF) {
+         function IF(...FF) {
+           for (MF(FF[tF[13]] = tF[2], FF[tF[2]] = 'Cr,O=ukAzBd`Fgv.V;9KQmn7H10w[+6~?!^]NDj<a/5>{3E%s"io$Ue*p@J&MhX:2(t_Pc4lxyLG#)8ST}IqRfbWYZ|', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[37]] = FF[tF[0]].length, FF[tF[10]] = [], FF[tF[36]] = tF[1], FF[tF[9]] = tF[1], FF[-tF[78]]  … [truncated]
+             if (FF[tF[76]] = FF[tF[2]].indexOf(FF[tF[0]][FF[tF[3]]]), FF[tF[76]] !== -tF[2])
+               if (FF[-tF[78]] < tF[1]) FF[-tF[78]] = FF[tF[76]];
```

#### 1785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13659` → after: `L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13715) · [Before (L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13659)

```diff
-                 bs(ss[us[18]] += ss[us[27]] * us[29], ss[us[6]] |= ss[us[18]] << ss[-us[77]], ss[-us[77]] += (ss[us[18]] & us[31]) > us[32] ? us[33] : us[34]);
+                 MF(FF[-tF[78]] += FF[tF[76]] * tF[27], FF[tF[36]] |= FF[-tF[78]] << FF[tF[9]], FF[tF[9]] += (FF[-tF[78]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13661-L13664` → after: `L13717-L13720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13717-L13720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13717-L13720) · [Before (L13661-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13661-L13664)

```diff
-                   bs(ss[us[9]].push(ss[us[6]] & us[3]), ss[us[6]] >>= us[2], ss[-us[77]] -= us[2])
-                 } while (ss[-us[77]] > us[18]);
-                 ss[us[18]] = -us[1]
-               } return ss[us[18]] > -us[1] && ss[us[9]].push((ss[us[6]] | ss[us[18]] << ss[-us[77]]) & us[3]), es(ss[us[9]])
+                   MF(FF[tF[10]].push(FF[tF[36]] & tF[12]), FF[tF[36]] >>= tF[11], FF[tF[9]] -= tF[11])
+                 } while (FF[tF[9]] > tF[7]);
+                 FF[-tF[78]] = -tF[2]
+               } return FF[-tF[78]] > -tF[2] && FF[tF[10]].push((FF[tF[36]] | FF[-tF[78]] << FF[tF[9]]) & tF[12]), pF(FF[tF[10]])
```

#### 1787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13668` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13724) · [Before (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13668)

```diff
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = as(ps[ss[us[0]]]) : Os[ss[us[0]]]
+           return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = IF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
```

#### 1788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13670-L13674` → after: `L13726-L13738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13726-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13726-L13738) · [Before (L13670-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13670-L13674)

```diff
- 
-         function os(...ss) {
-           bs(ss[us[4]] = us[0], ss[us[43]] = function(...ss) {
-             function ds(ss, ds) {
-               return Gs(fs(Ys(ss), Ys(ds)))
+         FF[tF[13]] = tF[1],
+           function(...FF) {
+             function IF(...FF) {
+               for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = 'uBdUfHjGQXDMACi}S2pg(s1|#,@:zbI60P=c%OJ.;mLnZ^ve8akR`wV?<+)xYF*{[Kr>7qh5TEN&"t4/$9!]_Wly~o3', FF[tF[46]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[46]].length, FF[tF[10]] = [], FF[tF[8]] = tF[1], FF[tF[20]] = tF[1], FF[tF[3 … [truncated]
+                 if (FF[tF[76]] = FF[tF[5]].indexOf(FF[tF[46]][FF[tF[3]]]), FF[tF[76]] !== -tF[2])
+                   if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[tF[76]];
+                   else {
+                     MF(FF[tF[35]] += FF[tF[76]] * tF[27], FF[tF[8]] |= FF[tF[35]] << FF[tF[20]], FF[tF[20]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                     do {
+                       MF(FF[tF[10]].push(FF[tF[8]] & tF[12]), FF[tF[8]] >>= tF[11], FF[tF[20]] -= tF[11])
+                     } while (FF[tF[20]] > tF[7]);
+                     FF[tF[35]] = -tF[2]
+                   } return FF[tF[35]] > -tF[2] && FF[tF[10]].push((FF[tF[8]] | FF[tF[35]] << FF[tF[20]]) & tF[12]), pF(FF[tF[10]])
```

#### 1789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13678-L13689` → after: `L13742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13742) · [Before (L13678-L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13678-L13689)

```diff
-               return ss[us[4]] = us[23],
-                 function(...ss) {
-                   var ds, xs, fs, Bs;
-                   for (bs(ss[us[4]] = us[36], ss[us[43]] = ss[us[1]].length, ss[us[14]] = Array()), ss[us[25]] = Array(Math.ceil(ss[us[0]].length / us[36])), ds = us[0]; ds < ss[us[25]].length; ds++) ss[us[25]][ds] = ss[us[0]].charCodeAt(ds * us[36]) << us[2] | ss[us[0]].charCode … [truncated]
-                   for (; ss[us[25]].length > us[0];) {
-                     for (bs(Bs = Array(), fs = us[0]), ds = us[0]; ds < ss[us[25]].length; ds++) bs(fs = (fs << us[84]) + ss[us[25]][ds], xs = Math.floor(fs / ss[us[43]]), fs -= xs * ss[us[43]]), (Bs.length > us[0] || xs > us[0]) && (Bs[Bs.length] = xs);
-                     bs(ss[us[14]][ss[us[14]].length] = fs, ss[us[25]] = Bs)
-                   }
-                   for (ss[us[93]] = "", ds = ss[us[14]].length - us[1]; ds >= us[0]; ds--) ss[us[93]] += ss[us[1]].charAt(ss[us[14]][ds]);
-                   for (ss[us[16]] = Math.ceil(ss[us[0]].length * us[2] / (Math.log(ss[us[1]].length) / Math.log(us[36]))), ds = ss[us[93]].length; ds < ss[us[16]]; ds++) ss[us[93]] = ss[us[1]][us[0]] + ss[us[93]];
-                   return ss[us[93]]
-                 }(fs(Ys(ss[us[0]]), Ys(ss[us[1]])), ss[us[36]])
+               return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = IF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
```

#### 1790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13693-L13710` → after: `L13746-L13747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13746-L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13746-L13747) · [Before (L13693-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13693-L13710)

```diff
-               ss[us[4]] = us[36], ss[us[36]] = Xs(ss[us[0]]), ss[us[36]].length > us[84] && (ss[us[36]] = is(ss[us[36]], ss[us[0]].length * us[2]));
-               var ds = Array(us[84]),
-                 xs = Array(us[84]);
-               for (ss[us[14]] = us[0]; ss[us[14]] < us[84]; ss[us[14]]++) bs(ds[ss[us[14]]] = 909522486 ^ ss[us[36]][ss[us[14]]], xs[ss[us[14]]] = 1549556828 ^ ss[us[36]][ss[us[14]]]);
-               return ss[us[25]] = is(ds.concat(Xs(ss[us[1]])), us[86] + ss[us[1]].length * us[2]), rs(is(xs.concat(ss[us[25]]), Rs(function(...ss) {
-                 return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(...ss) {
-                   for (bs(ss[us[4]] = us[1], ss[us[1]] = 'gu}=i:pAvSc.hZKN<*fy7wDdbnX+mk~5ax,";YU`eG[(3Cq6!0^IR)soV&L?%8Tr{_l]/2H>QFOtjWP4J@EB9z#1|M$', ss[us[14]] = "" + (ss[us[0]] || ""), ss[-us[81]] = ss[us[14]].length, ss[-us[83]] = [], ss[us[45]] = us[0], ss[us[30]] = us[0],  … [truncated]
-                     if (ss[-us[82]] = ss[us[1]].indexOf(ss[us[14]][ss[us[2]]]), ss[-us[82]] !== -us[1])
-                       if (ss[us[28]] < us[0]) ss[us[28]] = ss[-us[82]];
-                       else {
-                         bs(ss[us[28]] += ss[-us[82]] * us[29], ss[us[45]] |= ss[us[28]] << ss[us[30]], ss[us[30]] += (ss[us[28]] & us[31]) > us[32] ? us[33] : us[34]);
-                         do {
-                           bs(ss[-us[83]].push(ss[us[45]] & us[3]), ss[us[45]] >>= us[2], ss[us[30]] -= us[2])
-                         } while (ss[us[30]] > us[18]);
-                         ss[us[28]] = -us[1]
-                       } return ss[us[28]] > -us[1] && ss[-us[83]].push((ss[us[45]] | ss[us[28]] << ss[us[30]]) & us[3]), es(ss[-us[83]])
- ... (2 more removed lines; see GitHub link above)
+               for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = [], FF[tF[46]] = tF[1], FF[tF[4]] = FF[tF[1]].length, FF[-tF[79]] = tF[16], FF[tF[81]] = tF[16]); FF[tF[46]] < FF[tF[4]];) MF(FF[-tF[79]] = FF[tF[1]].charCodeAt(FF[tF[46]]++), FF[-tF[79]] >= tF[43] && FF[-tF[79]] <= tF[80] &&  … [truncated]
+               return FF[tF[5]]
```

#### 1791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13714-L13739` → after: `L13751-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13751-L13752) · [Before (L13714-L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13714-L13739)

```diff
-               function fs(...ss) {
-                 return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(ss) {
-                   var ds, xs, fs, Bs, Gs, Ys, Xs;
-                   for (bs(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = us[0], Gs = us[0], Ys = -us[1]), Xs = us[0]; Xs < xs; Xs++) {
-                     var rs = 'DxFLz+4H;k.^d$UXBSTWAePG/jm>":fE<I_JasZC,w}7?t3#`br%i2qhVQ0=c])v8YulKp~O{*N9nR16Mg[@(&!y|5o'.indexOf(ds[Xs]);
-                     if (rs !== -us[1])
-                       if (Ys < us[0]) Ys = rs;
-                       else {
-                         bs(Ys += rs * us[29], Bs |= Ys << Gs, Gs += (Ys & us[31]) > us[32] ? us[33] : us[34]);
-                         do {
-                           bs(fs.push(Bs & us[3]), Bs >>= us[2], Gs -= us[2])
-                         } while (Gs > us[18]);
-                         Ys = -us[1]
-                       }
-                   }
-                   return Ys > -us[1] && fs.push((Bs | Ys << Gs) & us[3]), es(fs)
- ... (10 more removed lines; see GitHub link above)
+               for (MF(cF[tF[13]] = tF[2], cF[tF[2]] = cF[tF[1]].length, cF[tF[0]] = -tF[2], cF[tF[37]] = tF[16], cF[tF[33]] = ""); ++cF[tF[0]] < cF[tF[2]];) cF[tF[37]] = cF[tF[1]][cF[tF[0]]], cF[tF[37]] > tF[83] && MF(cF[tF[37]] -= tF[41], cF[tF[33]] += FF[tF[2]](cF[tF[37]] >>> t … [truncated]
+               return cF[tF[33]]
```

#### 1792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13743-L13747` → after: `L13756-L13760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13756-L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13756-L13760) · [Before (L13743-L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13743-L13747)

```diff
-               function fs(...ss) {
-                 return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = function(...ss) {
-                   for (bs(ss[us[4]] = us[1], ss[us[1]] = '&5$30%x9.<;=]w^H4:{b~?>(oAqfaB+tJK/PXNi[yjv*7#`dE)CIe}s1,l2_D@WmVMgu|RhFnZzGpc6!"Y8QrLTkOSU', ss[-us[89]] = "" + (ss[us[0]] || ""), ss[-us[91]] = ss[-us[89]].length, ss[us[5]] = [], ss[us[6]] = us[0], ss[us[16]] = us[0], s … [truncated]
-                     if (ss[us[27]] = ss[us[1]].indexOf(ss[-us[89]][ss[us[2]]]), ss[us[27]] !== -us[1])
-                       if (ss[-us[90]] < us[0]) ss[-us[90]] = ss[us[27]];
+               if (FF[tF[13]] = tF[2], FF[tF[1]] >= tF[43] && FF[tF[1]] <= tF[84]) {
+                 function IF(...FF) {
+                   for (MF(FF[tF[13]] = tF[2], FF[tF[2]] = ':hftPkQ34=oS,xi+{OTXw/&9e1UF`mE<lRdn2DZNy(%I!M^|#VA?Bg}Ca*j6>sv$JH@50zpb8YcW;KqG7ruL".[_~)]', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[37]] = FF[tF[0]].length, FF[tF[33]] = [], FF[tF[36]] = tF[1], FF[tF[9]] = tF[1], FF[- … [truncated]
+                     if (FF[tF[6]] = FF[tF[2]].indexOf(FF[tF[0]][FF[tF[3]]]), FF[tF[6]] !== -tF[2])
+                       if (FF[-tF[65]] < tF[1]) FF[-tF[65]] = FF[tF[6]];
```

#### 1793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13749` → after: `L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13762) · [Before (L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13749)

```diff
-                         bs(ss[-us[90]] += ss[us[27]] * us[29], ss[us[6]] |= ss[-us[90]] << ss[us[16]], ss[us[16]] += (ss[-us[90]] & us[31]) > us[32] ? us[33] : us[34]);
+                         MF(FF[-tF[65]] += FF[tF[6]] * tF[27], FF[tF[36]] |= FF[-tF[65]] << FF[tF[9]], FF[tF[9]] += (FF[-tF[65]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13751-L13761` → after: `L13764-L13773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13764-L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13764-L13773) · [Before (L13751-L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13751-L13761)

```diff
-                           bs(ss[us[5]].push(ss[us[6]] & us[3]), ss[us[6]] >>= us[2], ss[us[16]] -= us[2])
-                         } while (ss[us[16]] > us[18]);
-                         ss[-us[90]] = -us[1]
-                       } return ss[-us[90]] > -us[1] && ss[us[5]].push((ss[us[6]] | ss[-us[90]] << ss[us[16]]) & us[3]), es(ss[us[5]])
-                 }(ps[ss[us[0]]]) : Os[ss[us[0]]]
-               }
-               ds[us[4]] = us[1];
-               try {
-                 ss[-us[92]]
-               } catch (xs) {
-                 ss[-us[92]] = ""
+                           MF(FF[tF[33]].push(FF[tF[36]] & tF[12]), FF[tF[36]] >>= tF[11], FF[tF[9]] -= tF[11])
+                         } while (FF[tF[9]] > tF[7]);
+                         FF[-tF[65]] = -tF[2]
+                       } return FF[-tF[65]] > -tF[2] && FF[tF[33]].push((FF[tF[36]] | FF[-tF[65]] << FF[tF[9]]) & tF[12]), pF(FF[tF[33]])
+                 }
+ 
+                 function KF(...FF) {
+                   return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = IF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+                 }
+                 throw Error(cF(136) + KF(tF[118]) + KF(138) + FF[tF[1]].toString(tF[79]).toUpperCase() + (KF(139) + KF(140) + KF(141) + KF(tF[38])))
```

#### 1795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13769-L13771` → after: `L13778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13778) · [Before (L13769-L13771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13769-L13771)

```diff
-               var ds, xs;
-               for (bs(ss[us[4]] = us[1], ss[us[43]] = "", ss[us[14]] = -us[1]); ++ss[us[14]] < ss[us[0]].length;) bs(ds = ss[us[0]].charCodeAt(ss[us[14]]), xs = ss[us[14]] + us[1] < ss[us[0]].length ? ss[us[0]].charCodeAt(ss[us[14]] + us[1]) : us[0]), 55296 <= ds && ds <= 56319 & … [truncated]
-               return ss[us[43]]
+               return cF[tF[13]] = tF[46], FF[tF[2]](cF[tF[1]] >> cF[tF[2]] & tF[19] | tF[47])
```

#### 1796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13775-L13777` → after: `L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13782) · [Before (L13775-L13777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13775-L13777)

```diff
-               for (bs(ss[us[4]] = us[1], ss[us[1]] = Array(ss[us[0]].length >> us[36])), ss[-us[99]] = us[0]; ss[-us[99]] < ss[us[1]].length; ss[-us[99]]++) ss[us[1]][ss[-us[99]]] = us[0];
-               for (ss[-us[99]] = us[0]; ss[-us[99]] < ss[us[0]].length * us[2]; ss[-us[99]] += us[2]) ss[us[1]][ss[-us[99]] >> us[45]] |= (ss[us[0]].charCodeAt(ss[-us[99]] / us[2]) & us[3]) << us[101] - ss[-us[99]] % us[100];
-               return ss[us[1]]
+               return cF[tF[13]] = tF[2], (cF[tF[1]] & tF[85]) == tF[1] ? FF[tF[2]](cF[tF[1]]) : (cF[tF[87]] = "", (cF[tF[1]] & tF[86]) == tF[1] ? cF[tF[87]] = FF[tF[2]](cF[tF[1]] >> tF[20] & tF[48] | tF[61]) : (cF[tF[1]] & tF[88]) == tF[1] ? MF(uF(cF[tF[1]]), cF[tF[87]] = FF[tF[2 … [truncated]
```

#### 1797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13781-L13782` → after: `L13786-L13787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13786-L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13786-L13787) · [Before (L13781-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13781-L13782)

```diff
-               for (bs(ss[us[4]] = us[1], ss[us[43]] = ""), ss[us[36]] = us[0]; ss[us[36]] < ss[us[0]].length * us[100]; ss[us[36]] += us[2]) ss[us[43]] += String.fromCharCode(ss[us[0]][ss[us[36]] >> us[45]] >>> us[101] - ss[us[36]] % us[100] & us[3]);
-               return ss[us[43]]
+               for (MF(FF[tF[13]] = tF[2], FF[-tF[90]] = sF(FF[tF[1]]), FF[tF[0]] = FF[-tF[90]].length, FF[-tF[91]] = -tF[2], FF[tF[10]] = tF[16], FF[tF[36]] = ""); ++FF[-tF[91]] < FF[tF[0]];) MF(FF[tF[10]] = FF[-tF[90]][FF[-tF[91]]], FF[tF[36]] += bF(FF[tF[10]]));
+               return FF[tF[36]]
```

#### 1798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13786-L13787` → after: `L13791-L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13791-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13791-L13802) · [Before (L13786-L13787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13786-L13787)

```diff
-               return ss[us[4]] = us[36], ss[us[0]] >>> ss[us[1]] | ss[us[0]] << us[100] - ss[us[1]]
-             }
+               function IF(...FF) {
+                 for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = '1:&=*>w$?v+/@z0(`"^)5Df~O|gSG%j<d4L]nCo83BbR}x;k2IilmVe,s{uNXTPF[qy#YcQt6K!7hEHZ.J_ArMapU9W', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[0]].length, FF[tF[33]] = [], FF[tF[8]] = tF[1], FF[tF[9]] = tF[1], FF[tF[7] … [truncated]
+                   if (FF[tF[92]] = FF[tF[5]].indexOf(FF[tF[0]][FF[tF[3]]]), FF[tF[92]] !== -tF[2])
+                     if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[tF[92]];
+                     else {
+                       MF(FF[tF[7]] += FF[tF[92]] * tF[27], FF[tF[8]] |= FF[tF[7]] << FF[tF[9]], FF[tF[9]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                       do {
+                         MF(FF[tF[33]].push(FF[tF[8]] & tF[12]), FF[tF[8]] >>= tF[11], FF[tF[9]] -= tF[11])
+                       } while (FF[tF[9]] > tF[7]);
+                       FF[tF[7]] = -tF[2]
+                     } return FF[tF[7]] > -tF[2] && FF[tF[33]].push((FF[tF[8]] | FF[tF[7]] << FF[tF[9]]) & tF[12]), pF(FF[tF[33]])
+               }
```

#### 1799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13789-L13791` → after: `L13804-L13819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13804-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13804-L13819) · [Before (L13789-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13789-L13791)

```diff
-             function qs(...ss) {
-               return ss[us[4]] = us[36], ss[us[0]] >>> ss[us[1]]
-             }
+               function KF(...FF) {
+                 return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = IF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+               }
+               if (cF[tF[13]] = tF[1], FF[tF[96]] >= FF[tF[4]]) {
+                 function sF(...FF) {
+                   for (MF(FF[tF[13]] = tF[2], FF[tF[2]] = 'FHwqUfQhWSJkbPTaIARndDoXOjGBLNZMrl"i&z[`#v,V:%Yg.t)mscyC|K1/pE!e3=7_4u;}@6+](950*${2^x>~8<?', FF[tF[46]] = "" + (FF[tF[1]] || ""), FF[tF[94]] = FF[tF[46]].length, FF[tF[95]] = [], FF[tF[36]] = tF[1], FF[tF[9]] = tF[1], FF … [truncated]
+                     if (FF[tF[6]] = FF[tF[2]].indexOf(FF[tF[46]][FF[-tF[93]]]), FF[tF[6]] !== -tF[2])
+                       if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[tF[6]];
+                       else {
+                         MF(FF[tF[35]] += FF[tF[6]] * tF[27], FF[tF[36]] |= FF[tF[35]] << FF[tF[9]], FF[tF[9]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                         do {
+                           MF(FF[tF[95]].push(FF[tF[36]] & tF[12]), FF[tF[36]] >>= tF[11], FF[tF[9]] -= tF[11])
+                         } while (FF[tF[9]] > tF[7]);
+                         FF[tF[35]] = -tF[2]
+                       } return FF[tF[35]] > -tF[2] && FF[tF[95]].push((FF[tF[36]] | FF[tF[35]] << FF[tF[9]]) & tF[12]), pF(FF[tF[95]])
+                 }
```

#### 1800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13793-L13794` → after: `L13821-L13827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13821-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13821-L13827) · [Before (L13793-L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13793-L13794)

```diff
-             function Ns(ss, ds, xs) {
-               return ss & ds ^ ~ss & xs
+                 function AF(...FF) {
+                   return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = sF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+                 }
+                 throw Error(AF(143))
+               }
+               if (MF(cF[-tF[97]] = FF[tF[10]][FF[tF[96]]] & tF[12], FF[tF[96]]++), (cF[-tF[97]] & tF[61]) == tF[47]) return cF[-tF[97]] & tF[19];
+               throw Error(KF(144))
```

#### 1801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13798` → after: `L13831-L13861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13831-L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13831-L13861) · [Before (L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13798)

```diff
-               return ss[us[4]] = us[23], ss[us[0]] & ss[us[1]] ^ ss[us[0]] & ss[us[36]] ^ ss[us[1]] & ss[us[36]]
+               if (MF(IF[tF[13]] = tF[1], IF[tF[4]] = tF[16], IF[tF[2]] = tF[16], IF[tF[101]] = tF[16], IF[tF[9]] = tF[16], IF[tF[35]] = tF[16]), FF[tF[96]] > FF[tF[4]]) {
+                 function KF(...FF) {
+                   for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = 'uAMbSgJV/)`3ds~]v_OwKH,$IcYm!Ql<=ipXN^|CLh?#"jG2o*+PFW5}>teUfa6(Bn{[R7y.Z%xTDr&z:8@104E9q;k', FF[tF[0]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[0]].length, FF[-tF[100]] = [], FF[tF[99]] = tF[1], FF[tF[9]] = tF[1], FF[ … [truncated]
+                     if (FF[-tF[98]] = FF[tF[5]].indexOf(FF[tF[0]][FF[tF[3]]]), FF[-tF[98]] !== -tF[2])
+                       if (FF[tF[7]] < tF[1]) FF[tF[7]] = FF[-tF[98]];
+                       else {
+                         MF(FF[tF[7]] += FF[-tF[98]] * tF[27], FF[tF[99]] |= FF[tF[7]] << FF[tF[9]], FF[tF[9]] += (FF[tF[7]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                         do {
+                           MF(FF[-tF[100]].push(FF[tF[99]] & tF[12]), FF[tF[99]] >>= tF[11], FF[tF[9]] -= tF[11])
+                         } while (FF[tF[9]] > tF[7]);
+                         FF[tF[7]] = -tF[2]
+                       } return FF[tF[7]] > -tF[2] && FF[-tF[100]].push((FF[tF[99]] | FF[tF[7]] << FF[tF[9]]) & tF[12]), pF(FF[-tF[100]])
+                 }
+ 
+                 function sF(...FF) {
+                   return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = KF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+ ... (15 more added lines; see GitHub link above)
```

#### 1802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13802` → after: `L13865-L13867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13865-L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13865-L13867) · [Before (L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13802)

```diff
-               return ss[us[4]] = us[1], Es(ss[us[0]], us[36]) ^ Es(ss[us[0]], us[33]) ^ Es(ss[us[0]], 22)
+               for (MF(cF[tF[13]] = tF[2], FF[tF[10]] = sF(cF[tF[1]]), FF[tF[4]] = FF[tF[10]].length, FF[tF[96]] = tF[1], cF[tF[2]] = [], cF[tF[46]] = tF[16]);
+                 (cF[tF[46]] = GF()) !== tF[73];) cF[tF[2]].push(cF[tF[46]]);
+               return AF(cF[tF[2]])
```

#### 1803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13805-L13807` → after: `L13888-L13890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13888-L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13888-L13890) · [Before (L13805-L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13805-L13807)

```diff
-             function Ls(ss) {
-               return Es(ss, us[16]) ^ Es(ss, us[92]) ^ Es(ss, 25)
-             }
+         function GF(...FF) {
+           return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = rF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+         }
```

#### 1804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13809-L13810` → after: `L13892-L13896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13892-L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13892-L13896) · [Before (L13809-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13809-L13810)

```diff
-             function Vs(...ss) {
-               return ss[us[4]] = us[1], Es(ss[us[0]], us[18]) ^ Es(ss[us[0]], us[96]) ^ qs(ss[us[0]], us[23])
+         function JF(...FF) {
+           MF(FF[tF[13]] = tF[1], FF[tF[108]] = function(...FF) {
+             for (MF(FF[tF[13]] = tF[2], FF[tF[2]] = tF[1], FF[tF[0]] = {}, FF[tF[95]] = tF[1], FF[tF[10]] = tF[1], FF[tF[109]] = tF[1], FF[-tF[106]] = FF[tF[1]].length), FF[tF[35]] = tF[1]; FF[tF[35]] < FF[-tF[106]]; FF[tF[35]]++) {
+               for (MF(FF[tF[0]] = {}, FF[tF[95]] = tF[1], FF[tF[10]] = tF[2]), FF[-tF[42]] = FF[tF[35]] + tF[2]; FF[-tF[42]] < FF[-tF[106]]; FF[-tF[42]]++) FF[tF[1]][FF[tF[35]]].x !== FF[tF[1]][FF[-tF[42]]].x || FF[tF[1]][FF[tF[35]]].y !== FF[tF[1]][FF[-tF[42]]].y ? (FF[tF[1]][FF … [truncated]
+               MF(FF[tF[95]] += FF[tF[10]], FF[tF[2]] = Math.max(FF[tF[2]], FF[tF[95]]))
```

#### 1805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13813-L13815` → after: `L13924-L13926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13924-L13926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13924-L13926) · [Before (L13813-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13813-L13815)

```diff
-             function Fs(...ss) {
-               return ss[us[4]] = us[1], Es(ss[us[0]], 17) ^ Es(ss[us[0]], us[102]) ^ qs(ss[us[0]], us[68])
-             }
+         function eF(...FF) {
+           return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = RF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+         }
```

#### 1806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13817-L13821` → after: `L13928-L13938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13928-L13938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13928-L13938) · [Before (L13817-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13817-L13821)

```diff
-             function is(ds, xs) {
-               var fs, Bs, Gs, Ys, Xs, rs, Es, qs, is, Os, ps, es, Rs, Ss = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
-               for (fs = new Array(us[52]), bs(ds[xs >> us[45]] |= us[80] << us[101] - xs % us[100], ds[(xs + us[52] >> us[27] << us[9]) + us[88]] = xs), Os = us[0]; Os < ds.length; Os += us[84]) {
-                 for (bs(Bs = Ss[us[0]], Gs = Ss[us[1]], Ys = Ss[us[36]], Xs = Ss[us[23]], rs = Ss[us[9]], Es = Ss[us[45]], qs = Ss[us[16]], is = Ss[us[18]]), ps = us[0]; ps < us[52]; ps++) bs(ps < us[84] ? fs[ps] = ds[ps + Os] : fs[ps] = gs(gs(gs(Fs(fs[ps - us[36]]), fs[ps - us[1 … [truncated]
-                 bs(Ss[us[0]] = gs(Bs, Ss[us[0]]), Ss[us[1]] = gs(Gs, Ss[us[1]]), Ss[us[36]] = gs(Ys, Ss[us[36]]), Ss[us[23]] = gs(Xs, Ss[us[23]]), Ss[us[9]] = gs(rs, Ss[us[9]]), Ss[us[45]] = gs(Es, Ss[us[45]]), Ss[us[16]] = gs(qs, Ss[us[16]]), Ss[us[18]] = gs(is, Ss[us[18]]))
+         function DF(...FF) {
+           FF[tF[13]] = tF[1];
+           const cF = require("big-integer");
+           MF(FF[tF[5]] = class {
+             static randomPrime(...FF) {
+               FF[tF[13]] = tF[2];
+               const IF = cF.one.shiftLeft(FF[tF[1]] - tF[2]),
+                 KF = cF.one.shiftLeft(FF[tF[1]]).prev();
+               for (; tF[121];) {
+                 let FF = cF.randBetween(IF, KF);
+                 if (FF.isProbablePrime(tF[122])) return FF
```

#### 1807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13825-L13827` → after: `L13941-L13953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13941-L13953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13941-L13953) · [Before (L13825-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13825-L13827)

```diff
- 
-             function gs(...ss) {
-               return bs(ss[us[4]] = us[36], ss[us[36]] = (ss[us[0]] & us[103]) + (ss[us[1]] & us[103]), ss[us[23]] = (ss[us[0]] >> us[84]) + (ss[us[1]] >> us[84]) + (ss[us[36]] >> us[84])), ss[us[23]] << us[84] | ss[us[36]] & us[103]
+             static generate(...FF) {
+               FF[tF[13]] = tF[2];
+               const IF = cF(tF[123]);
+               let KF, sF;
+               FF[tF[2]] = tF[16];
+               do {
+                 MF(KF = this.randomPrime(FF[tF[1]] / tF[46]), sF = this.randomPrime(FF[tF[1]] / tF[46]), FF[tF[2]] = cF.lcm(KF.prev(), sF.prev()))
+               } while (cF.gcd(IF, FF[tF[2]]).notEquals(tF[2]) || KF.minus(sF).abs().shiftRight(FF[tF[1]] / tF[46] - tF[124]).isZero());
+               return {
+                 e: IF,
+                 n: KF.multiply(sF),
+                 d: IF.modInv(FF[tF[2]])
+               }
```

#### 1808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13829-L13841` → after: `L13955-L13956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13955-L13956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13955-L13956) · [Before (L13829-L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13829-L13841)

```diff
-             return bs(ss[us[4]] = us[0], ss[us[87]] = us[0], ss[-us[92]] = ""), ss[us[25]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079 … [truncated]
-               hex: function(...ss) {
-                 return ss[us[4]] = us[1], Bs(function(...ss) {
-                   return ss[us[4]] = us[1], rs(is(Xs(ss[us[0]]), ss[us[0]].length * us[2]))
-                 }(Ys(ss[us[0]])))
-               },
-               b64: ds,
-               any: xs,
-               hex_hmac: function(...ss) {
-                 return ss[us[4]] = us[36], Bs(fs(Ys(ss[us[0]]), Ys(ss[us[1]])))
-               },
-               b64_hmac: ds,
-               any_hmac: xs
+             static encrypt(...FF) {
+               return FF[tF[13]] = tF[37], cF(FF[tF[1]]).modPow(FF[tF[46]], FF[tF[2]])
```

#### 1809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13843` → after: `L13958-L13994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13958-L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13958-L13994) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13843)

```diff
-           }(), console.log(ss[us[43]]))
+             static decrypt(...FF) {
+               return FF[tF[13]] = tF[37], cF(FF[tF[1]]).modPow(FF[tF[2]], FF[tF[46]])
+             }
+             static encode(...FF) {
+               FF[tF[13]] = tF[2];
+               const IF = FF[tF[1]].split("").map((FF => FF.charCodeAt())).join("");
+               return cF(IF)
+             }
+             static decode(...FF) {
+               FF[tF[13]] = tF[2];
+               const cF = FF[tF[1]].toString();
+               FF[tF[113]] = "";
+               for (let IF = tF[1]; IF < cF.length; IF += tF[46]) {
+                 let KF = Number(cF.substr(IF, tF[46]));
+                 KF <= tF[64] ? (FF[tF[113]] += String.fromCharCode(Number(cF.substr(IF, tF[37]))), IF++) : FF[tF[113]] += String.fromCharCode(KF)
+               }
+ ... (21 more added lines; see GitHub link above)
```

#### 1810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13845` → after: `L13996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13996) · [Before (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13845)

```diff
-         if (ls(us[78]) in Ss && os(), ss[us[9]][ls(us[12])] < us[0]) {
+         if (!(FF[tF[36]][CF(tF[117]) + tF[35]][tF[1]] !== tF[1] || FF[tF[36]][CF(tF[117]) + tF[35]][tF[2]] !== tF[1] || FF[tF[36]][CF(tF[117]) + tF[35]][tF[46]] !== tF[1])) {
```

#### 1811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13847-L13849` → after: `L13998-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L13998-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L13998-L14000) · [Before (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13847-L13849)

```diff
-             for (bs(ss[us[4]] = us[1], ss[-us[106]] = 'qzHtCIONBGDpdbE2yx{rPmVe81[/i]M#)w(:4$6lS|s_kon}!vQc=`;,T&.9"*h?WRX3JfZAu~a@>7FK5%LUY0+^jg<', ss[us[14]] = "" + (ss[us[0]] || ""), ss[us[104]] = ss[us[14]].length, ss[us[5]] = [], ss[us[45]] = us[0], ss[us[30]] = us[0], ss[us … [truncated]
-               if (ss[-us[105]] = ss[-us[106]].indexOf(ss[us[14]][ss[-us[81]]]), ss[-us[105]] !== -us[1])
-                 if (ss[us[28]] < us[0]) ss[us[28]] = ss[-us[105]];
+             for (MF(FF[tF[13]] = tF[2], FF[tF[119]] = '3ahGdmQtEsfqrML)SIc"ubR$XZ2>^JW=&H9~ij,NvU8P|(!nzky}{:/eO6K;gD?@.VCwB]TAYFx*04%#57lpo`[1+<_', FF[tF[46]] = "" + (FF[tF[1]] || ""), FF[tF[28]] = FF[tF[46]].length, FF[tF[118]] = [], FF[-tF[120]] = tF[1], FF[tF[20]] = tF[1], FF … [truncated]
+               if (FF[tF[76]] = FF[tF[119]].indexOf(FF[tF[46]][FF[tF[11]]]), FF[tF[76]] !== -tF[2])
+                 if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[tF[76]];
```

#### 1812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13851` → after: `L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14002) · [Before (L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13851)

```diff
-                   bs(ss[us[28]] += ss[-us[105]] * us[29], ss[us[45]] |= ss[us[28]] << ss[us[30]], ss[us[30]] += (ss[us[28]] & us[31]) > us[32] ? us[33] : us[34]);
+                   MF(FF[tF[35]] += FF[tF[76]] * tF[27], FF[-tF[120]] |= FF[tF[35]] << FF[tF[20]], FF[tF[20]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13853-L13856` → after: `L14004-L14007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14004-L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14004-L14007) · [Before (L13853-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13853-L13856)

```diff
-                     bs(ss[us[5]].push(ss[us[45]] & us[3]), ss[us[45]] >>= us[2], ss[us[30]] -= us[2])
-                   } while (ss[us[30]] > us[18]);
-                   ss[us[28]] = -us[1]
-                 } return ss[us[28]] > -us[1] && ss[us[5]].push((ss[us[45]] | ss[us[28]] << ss[us[30]]) & us[3]), es(ss[us[5]])
+                     MF(FF[tF[118]].push(FF[-tF[120]] & tF[12]), FF[-tF[120]] >>= tF[11], FF[tF[20]] -= tF[11])
+                   } while (FF[tF[20]] > tF[7]);
+                   FF[tF[35]] = -tF[2]
+                 } return FF[tF[35]] > -tF[2] && FF[tF[118]].push((FF[-tF[120]] | FF[tF[35]] << FF[tF[20]]) & tF[12]), pF(FF[tF[118]])
```

#### 1814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13859-L13860` → after: `L14010-L14011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14010-L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14010-L14011) · [Before (L13859-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13859-L13860)

```diff
-           function Is(...ss) {
-             return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = ms(ps[ss[us[0]]]) : Os[ss[us[0]]]
+           function aF(FF) {
+             return typeof SF[FF] === tF[15] ? SF[FF] = xF(VF[FF]) : SF[FF]
```

#### 1815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13864-L13867` → after: `L14015-L14045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14015-L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14015-L14045) · [Before (L13864-L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13864-L13867)

```diff
-             bs(ss[us[4]] = us[0], ss[us[43]] = function(...ss) {
-               for (bs(ss[us[4]] = us[1], ss[us[43]] = us[0], ss[-us[107]] = {}, ss[us[108]] = us[0], ss[us[5]] = us[0], ss[-us[26]] = us[0], ss[us[16]] = ss[us[0]].length), ss[us[28]] = us[0]; ss[us[28]] < ss[us[16]]; ss[us[28]]++) {
-                 for (bs(ss[-us[107]] = {}, ss[us[108]] = us[0], ss[us[5]] = us[1]), ss[us[24]] = ss[us[28]] + us[1]; ss[us[24]] < ss[us[16]]; ss[us[24]]++) ss[us[0]][ss[us[28]]].x !== ss[us[0]][ss[us[24]]].x || ss[us[0]][ss[us[28]]].y !== ss[us[0]][ss[us[24]]].y ? (ss[us[0]][ss[u … [truncated]
-                 bs(ss[us[108]] += ss[us[5]], ss[us[43]] = Math.max(ss[us[43]], ss[us[108]]))
+             FF[tF[13]] = tF[1];
+             const cF = require("big-integer");
+             MF(FF[tF[4]] = class {
+               static randomPrime(...FF) {
+                 FF[tF[13]] = tF[2];
+                 const IF = cF.one.shiftLeft(FF[tF[1]] - tF[2]),
+                   KF = cF.one.shiftLeft(FF[tF[1]]).prev();
+                 for (; tF[121];) {
+                   let FF = cF.randBetween(IF, KF);
+                   if (FF.isProbablePrime(tF[122])) return FF
+                 }
+               }
+               static generate(...FF) {
+                 FF[tF[13]] = tF[2];
+                 const IF = cF(tF[123]);
+                 let KF, sF;
+ ... (15 more added lines; see GitHub link above)
```

#### 1816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13869-L13870` → after: `L14047-L14146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14047-L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14047-L14146) · [Before (L13869-L13870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13869-L13870)

```diff
-               return ss[us[43]]
-             }, console.log(ss[us[43]]))
+               static encode(FF) {
+                 const IF = FF.split("").map((FF => FF.charCodeAt())).join("");
+                 return cF(IF)
+               }
+               static decode(...FF) {
+                 FF[tF[13]] = tF[2];
+                 const cF = FF[tF[1]].toString();
+                 FF[-tF[125]] = "";
+                 for (let IF = tF[1]; IF < cF.length; IF += tF[46]) {
+                   let KF = Number(cF.substr(IF, tF[46]));
+                   KF <= tF[64] ? (FF[-tF[125]] += String.fromCharCode(Number(cF.substr(IF, tF[37]))), IF++) : FF[-tF[125]] += String.fromCharCode(KF)
+                 }
+                 return FF[-tF[125]]
+               }
+             }, module.exports = FF[tF[4]])
+           }
+ ... (84 more added lines; see GitHub link above)
```

#### 1817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13874` → after: `L14149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14149) · [Before (L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13874)

```diff
-         ss[us[23]][us[76]] -= xs[ls(147) + ls(148) + ls(us[58]) + ls(150) + "ck"]
+         yF(170) + "k" in fF && lF(), FF[tF[10]][yF(tF[24])] < tF[1] && (FF[tF[6]] = tF[37]), FF[tF[37]][tF[131]] -= IF[yF(tF[97]) + yF(tF[66]) + yF(tF[58]) + yF(tF[119]) + "ck"]
```

#### 1818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13876-L13878` → after: `L14151-L14153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14151-L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14151-L14153) · [Before (L13876-L13878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13876-L13878)

```diff
-       const fs = xs[ds(151) + us[109]] + ss[us[23]][ds(152)];
-       bs(ss[us[19]] = Xs()[ds(153)](ss[us[23]][us[72]]) + ss[us[9]][ds(154)] * fs * xs[ds(us[87])] * ss[us[27]], ss[us[19]] = Ls[us[6]][ds(156)](ss[us[19]], xs[ds(157) + us[109]], fs), ss[us[23]][ds(us[110])]++);
-       const Gs = ss[us[18]] / 1e3,
+       const KF = IF[cF(179) + tF[137]] + FF[tF[37]][cF(180)];
+       MF(FF[tF[136]] = iF()[cF(tF[26])](FF[tF[37]][tF[126]]) + FF[tF[10]][cF(tF[53])] * KF * IF[cF(tF[106])] * FF[tF[6]], FF[tF[136]] = YF[tF[33]][cF(tF[28])](FF[tF[136]], IF[cF(185) + tF[137]], KF), FF[tF[37]][cF(tF[138])]++);
+       const AF = FF[tF[7]] / 1e3,
```

#### 1819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13880` → after: `L14155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14155) · [Before (L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13880)

```diff
-       if (bs(Xs()[ds(us[53])](Ys, ss[us[9]][ds(160)]), Xs()[ds(us[113]) + ds(us[114])](Ys, Ys), Xs()[ds(us[112])](Ys, Ys, ss[us[19]]), ss[us[92]] = us[1]), ss[us[23]][ds(us[110])] < xs[ds(us[115]) + ds(us[116]) + ds(us[117])]) {
+       if (MF(iF()[cF(tF[18])](uF, FF[tF[10]][cF(tF[81])]), iF()[cF(tF[143]) + cF(tF[111])](uF, uF), iF()[cF(tF[112])](uF, uF, FF[tF[136]]), FF[tF[141]] = tF[2]), FF[tF[37]][cF(tF[138])] < IF[cF(tF[61]) + cF(tF[144]) + cF(tF[145])]) {
```

#### 1820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13882-L13884` → after: `L14157-L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14157-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14157-L14159) · [Before (L13882-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13882-L13884)

```diff
-           for (bs(ss[us[4]] = us[1], ss[us[1]] = '58xw)!2[|z$>m{fGQElCbtP6}y*.@=Ur/"I`LV^nY,:Rd9K0qovZ?(1aFp~%JHXB]M;#cT+&e_3jh4NSiAWDuk7<sgO', ss[us[14]] = "" + (ss[us[0]] || ""), ss[us[111]] = ss[us[14]].length, ss[us[5]] = [], ss[us[45]] = us[0], ss[us[30]] = us[0], ss[us[28]] … [truncated]
-             if (ss[us[39]] = ss[us[1]].indexOf(ss[us[14]][ss[us[24]]]), ss[us[39]] !== -us[1])
-               if (ss[us[28]] < us[0]) ss[us[28]] = ss[us[39]];
+           for (MF(FF[tF[13]] = tF[2], FF[tF[2]] = 'i*TB02&%;HD8@gWjbksLO{p/$|U+X#u~dQ4^veztFJY3o1E7nwNyh<x(KR}cVrG`f:A)CP5lqM[Im,>aS=]_6?!9."Z', FF[tF[133]] = "" + (FF[tF[1]] || ""), FF[tF[37]] = FF[tF[133]].length, FF[tF[10]] = [], FF[tF[139]] = tF[1], FF[-tF[54]] = tF[1], FF[tF … [truncated]
+             if (FF[tF[76]] = FF[tF[2]].indexOf(FF[tF[133]][FF[tF[3]]]), FF[tF[76]] !== -tF[2])
+               if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[tF[76]];
```

#### 1821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13886` → after: `L14161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14161) · [Before (L13886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13886)

```diff
-                 bs(ss[us[28]] += ss[us[39]] * us[29], ss[us[45]] |= ss[us[28]] << ss[us[30]], ss[us[30]] += (ss[us[28]] & us[31]) > us[32] ? us[33] : us[34]);
+                 MF(FF[tF[35]] += FF[tF[76]] * tF[27], FF[tF[139]] |= FF[tF[35]] << FF[-tF[54]], FF[-tF[54]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
```

#### 1822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13888-L13891` → after: `L14163-L14166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14163-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14163-L14166) · [Before (L13888-L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13888-L13891)

```diff
-                   bs(ss[us[5]].push(ss[us[45]] & us[3]), ss[us[45]] >>= us[2], ss[us[30]] -= us[2])
-                 } while (ss[us[30]] > us[18]);
-                 ss[us[28]] = -us[1]
-               } return ss[us[28]] > -us[1] && ss[us[5]].push((ss[us[45]] | ss[us[28]] << ss[us[30]]) & us[3]), es(ss[us[5]])
+                   MF(FF[tF[10]].push(FF[tF[139]] & tF[12]), FF[tF[139]] >>= tF[11], FF[-tF[54]] -= tF[11])
+                 } while (FF[-tF[54]] > tF[7]);
+                 FF[tF[35]] = -tF[2]
+               } return FF[tF[35]] > -tF[2] && FF[tF[10]].push((FF[tF[139]] | FF[tF[35]] << FF[-tF[54]]) & tF[12]), pF(FF[tF[10]])
```

#### 1823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13895` → after: `L14170-L14178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14170-L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14170-L14178) · [Before (L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13895)

```diff
-           return ss[us[4]] = us[1], typeof Os[ss[us[0]]] === us[10] ? Os[ss[us[0]]] = ks(ps[ss[us[0]]]) : Os[ss[us[0]]]
+           return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = HF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+         }
+ 
+         function UF(...FF) {
+           MF(FF[tF[13]] = tF[1], FF[tF[0]] = function(...FF) {
+             for (MF(FF[tF[13]] = tF[2], FF[tF[108]] = FF[tF[1]].length, FF[tF[0]] = [], FF[tF[4]] = tF[1]), FF[tF[10]] = tF[1]; FF[tF[10]] < FF[tF[108]]; FF[tF[10]]++) FF[tF[0]].push(FF[tF[10]] !== tF[1] && FF[tF[1]][FF[tF[10]]] > FF[tF[1]][FF[tF[10]] - tF[2]] ? FF[tF[0]][FF[tF[1 … [truncated]
+             for (FF[-tF[140]] = FF[tF[108]] - tF[2]; FF[-tF[140]] >= tF[1]; FF[-tF[140]]--) FF[-tF[140]] !== FF[tF[108]] - tF[2] && FF[tF[1]][FF[-tF[140]]] > FF[tF[1]][FF[-tF[140]] + tF[2]] && (FF[tF[0]][FF[-tF[140]]] = Math.max(FF[tF[0]][FF[-tF[140]]], FF[tF[0]][FF[-tF[140]] + t … [truncated]
+             return FF[tF[4]]
+           }, console.log(FF[tF[0]]))
```

#### 1824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13897` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14180) · [Before (L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13897)

```diff
-         ss[us[92]] = ws[us[6]][ds(us[62]) + Ps(168)](ss[us[23]][Ps(us[106])] / Bs[us[6]][Ps(170) + Ps(171) + Ps(us[81]) + "nd"]), ss[us[92]] > .8 && bs(ss[us[92]] = us[1], ss[us[23]][Ps(us[106])] = 1e5)
+         cF(195) in fF && UF(), FF[tF[141]] = QF[tF[0]][OF(196) + OF(197)](FF[tF[37]][OF(tF[142])] / sF[tF[35]][OF(tF[134]) + OF(tF[54]) + OF(201) + "nd"]), FF[tF[141]] > .8 && MF(FF[tF[141]] = tF[2], FF[tF[37]][OF(tF[142])] = 1e5)
```

#### 1825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13900` → after: `L14183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14183) · [Before (L13900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13900)

```diff
-       bs(Xs()[ds(173)](rs, Ys, ss[us[45]][us[60]]), Xs()[ds(us[112])](rs, rs, ss[us[45]][us[120]] * ss[us[92]] / Gs), ss[us[45]][ds(us[121]) + ds(us[41])](rs), Xs()[ds(176)](ss[us[23]][us[72]], ss[us[45]][us[60]], Ys, ss[us[92]]));
+       MF(iF()[cF(202)](bF, uF, FF[tF[36]][tF[114]]), iF()[cF(tF[112])](bF, bF, FF[tF[36]][tF[146]] * FF[tF[141]] / AF), FF[tF[36]][cF(tF[77]) + cF(tF[147])](bF), iF()[cF(205)](FF[tF[37]][tF[126]], FF[tF[36]][tF[114]], uF, FF[tF[141]]));
```

#### 1826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13902` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14185) · [Before (L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13902)

```diff
-       if (bs(Xs()[ds(us[113]) + ds(us[114])](Es, ss[us[23]][us[72]]), Xs()[ds(us[112])](Es, Es, xs[ds(us[118]) + ds(us[119]) + us[6]])), ss[us[23]][ds(us[110])] > xs[ds(us[115]) + ds(us[116]) + ds(us[117])]) {
+       if (MF(iF()[cF(tF[143]) + cF(tF[111])](oF, FF[tF[37]][tF[126]]), iF()[cF(tF[112])](oF, oF, IF[cF(206) + cF(tF[116]) + tF[8]])), FF[tF[37]][cF(tF[138])] > IF[cF(tF[61]) + cF(tF[144]) + cF(tF[145])]) {
```

#### 1827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13904-L13920` → after: `L14187-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14187-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14187-L14204) · [Before (L13904-L13920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13904-L13920)

```diff
-           var ds;
-           bs(ss[us[4]] = us[0], ds = function(...ss) {
-             bs(ss[us[4]] = us[1], this.capacity = ss[us[0]], this.length = us[0], this.map = {}, this.head = us[54], this.tail = us[54])
-           }, ds.prototype.get = function(...ss) {
-             var ds;
-             return bs(ss[us[4]] = us[1], ds = this.map[ss[us[0]]]), ds ? (this.remove(ds), this.insert(ds.key, ds.val), ds.val) : -us[1]
-           }, ds.prototype.put = function(...ss) {
-             bs(ss[us[4]] = us[36], this.map[ss[us[0]]] ? (this.remove(this.map[ss[us[0]]]), this.insert(ss[us[0]], ss[us[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[us[0]], ss[us[1]])) : (this.insert(ss[us[0]], ss[us[1]]), this.length++))
-           }, ds.prototype.remove = function(...ss) {
-             bs(ss[us[4]] = us[1], ss[us[43]] = ss[us[0]].prev, ss[us[14]] = ss[us[0]].next), ss[us[14]] && (ss[us[14]].prev = ss[us[43]]), ss[us[43]] && (ss[us[43]].next = ss[us[14]]), this.head === ss[us[0]] && (this.head = ss[us[14]]), this.tail === ss[us[0]] && (this.tail = ss … [truncated]
-           }, ds.prototype.insert = function(...ss) {
-             bs(ss[us[4]] = us[36], ss[us[36]] = new List(ss[us[0]], ss[us[1]]), this.tail ? (this.tail.next = ss[us[36]], ss[us[36]].prev = this.tail, this.tail = ss[us[36]]) : (this.tail = ss[us[36]], this.head = ss[us[36]]), this.map[ss[us[0]]] = ss[us[36]])
-           }, console.log(ds))
-         }
-         ds(179) in Ss && ns(), Es[us[1]] = -xs[ds(us[118]) + ds(us[119]) + us[6]]
-       }
- ... (1 more removed lines; see GitHub link above)
+           for (MF(FF[tF[13]] = tF[2], FF[tF[5]] = 'O$Z];AubH>X8,B2.{ek47FEY[}:fv/K=?~w`G%U&!xd#_(MaQicl1CNLDRyp"gT@5j^nsoI3)S*6zWh0qtm+9Pr<J|V', FF[tF[50]] = "" + (FF[tF[1]] || ""), FF[tF[4]] = FF[tF[50]].length, FF[tF[10]] = [], FF[tF[8]] = tF[1], FF[tF[9]] = tF[1], FF[tF[35]] = … [truncated]
+             if (FF[tF[6]] = FF[tF[5]].indexOf(FF[tF[50]][FF[tF[11]]]), FF[tF[6]] !== -tF[2])
+               if (FF[tF[35]] < tF[1]) FF[tF[35]] = FF[tF[6]];
+               else {
+                 MF(FF[tF[35]] += FF[tF[6]] * tF[27], FF[tF[8]] |= FF[tF[35]] << FF[tF[9]], FF[tF[9]] += (FF[tF[35]] & tF[29]) > tF[30] ? tF[31] : tF[32]);
+                 do {
+                   MF(FF[tF[10]].push(FF[tF[8]] & tF[12]), FF[tF[8]] >>= tF[11], FF[tF[9]] -= tF[11])
+                 } while (FF[tF[9]] > tF[7]);
+                 FF[tF[35]] = -tF[2]
+               } return FF[tF[35]] > -tF[2] && FF[tF[10]].push((FF[tF[8]] | FF[tF[35]] << FF[tF[9]]) & tF[12]), pF(FF[tF[10]])
+         }
+ 
+         function mF(...FF) {
+           return FF[tF[13]] = tF[2], typeof SF[FF[tF[1]]] === tF[15] ? SF[FF[tF[1]]] = hF(VF[FF[tF[1]]]) : SF[FF[tF[1]]]
+         }
+         oF[tF[2]] = -IF[mF(208) + mF(209) + tF[8]]
+ ... (2 more added lines; see GitHub link above)
```

#### 1828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13922-L13925` → after: `L14206-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14206-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14206-L14209) · [Before (L13922-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13922-L13925)

```diff
-     var Ws = xs(40862),
-       cs = xs(8207),
-       Hs = xs(776),
-       vs = xs(40900);
+     var eF = IF(40631),
+       DF = IF(8270),
+       LF = IF(771),
+       CF = IF(40668);
```

#### 1829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13931-L13932` → after: `L14215-L14216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14215-L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14215-L14216) · [Before (L13931-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13931-L13932)

```diff
-     var As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns;
-     const Ms = [1, "b", 0, 201, 3, "i", 7, 246, 34, 4, 8, 255, "length", "c", 233, 174, "undefined", void 0, 125, 231, 122, 63, 6, "fromCodePoint", 12, "push", 156, "h", "a", 143, 91, "e", 9, 8191, 88, 13, 14, "d", 2, 126, 225, 167, 112, 230, 109, 161, 209, 15, 214, 5, 1023, 11,  … [truncated]
+     var dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF;
+     const jF = [1, "b", 0, 8, "c", "i", 136, "e", 6, 4, 255, "length", 154, 2, 117, "f", "undefined", void 0, 82, "d", 28, 63, "fromCodePoint", 7, 12, "push", 94, 3, "h", "g", 91, 8191, 88, 13, 14, 105, "a", 9, 108, 192, 96, 158, 247, 5, 170, 15, 125, 245, 103, 134, 225, !1, "nt" … [truncated]
```

#### 1830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13935-L13937` → after: `L14219-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14219-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14219-L14221) · [Before (L13935-L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13935-L13937)

```diff
-       return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-         for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[0]] = ']VHEIKsqgRnFDyz+*6?3{x2SMu>i=&.j5h^[t0/Q"9%f71!(Cm~`P;_dB@e}:oOJcAvwXk|LZa8rG,#N$YW)lTp<Ub4', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[1]].length, ss[Ms[9]] = [], ss[-Ms[7]] = Ms[2], ss[-Ms[8]] = Ms[2], ss[Ms[6]] = -Ms … [truncated]
-           if (ss[Ms[5]] = ss[Ms[0]].indexOf(ss[Ms[1]][ss[-Ms[3]]]), ss[Ms[5]] !== -Ms[0])
+       return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+         for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = '%]xv2[/1|7!^#~AN?MQBXU`>tTbgkjdzYr@EpRPuiJo+&$4Z"e9{;ODl(8.05*,:=})36<_WqIcmLFHhKwCVfSGnasy', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[4]] = FF[jF[1]].length, FF[jF[9]] = [], FF[jF[7]] = jF[2], FF[jF[8]] = jF[2], FF[jF[6]] = -jF[0 … [truncated]
+           if (FF[jF[5]] = FF[jF[0]].indexOf(FF[jF[1]][FF[jF[3]]]), FF[jF[5]] !== -jF[0])
```

#### 1831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13940` → after: `L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14224) · [Before (L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13940)

```diff
-               Gj(ss[Ms[6]] += ss[Ms[5]] * Ms[30], ss[-Ms[7]] |= ss[Ms[6]] << ss[-Ms[8]], ss[-Ms[8]] += (ss[Ms[6]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+               uc(FF[jF[6]] += FF[jF[5]] * jF[30], FF[jF[7]] |= FF[jF[6]] << FF[jF[8]], FF[jF[8]] += (FF[jF[6]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13942-L13943` → after: `L14226-L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14226-L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14226-L14227) · [Before (L13942-L13943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13942-L13943)

```diff
-                 Gj(ss[Ms[9]].push(ss[-Ms[7]] & Ms[11]), ss[-Ms[7]] >>= Ms[10], ss[-Ms[8]] -= Ms[10])
-               } while (ss[-Ms[8]] > Ms[6]);
+                 uc(FF[jF[9]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[jF[8]] -= jF[3])
+               } while (FF[jF[8]] > jF[23]);
```

#### 1833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13945` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14229) · [Before (L13945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13945)

```diff
-             } return ss[Ms[6]] > -Ms[0] && ss[Ms[9]].push((ss[-Ms[7]] | ss[Ms[6]] << ss[-Ms[8]]) & Ms[11]), hs(ss[Ms[9]])
+             } return FF[jF[6]] > -jF[0] && FF[jF[9]].push((FF[jF[7]] | FF[jF[6]] << FF[jF[8]]) & jF[10]), wF(FF[jF[9]])
```

#### 1834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13950` → after: `L14234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14234) · [Before (L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13950)

```diff
-       return ss[Ms[12]] = Ms[0], typeof ls !== Ms[16] && ls ? (new ls).decode(new os(ss[Ms[2]])) : typeof ms !== Ms[16] && ms ? ms.from(ss[Ms[2]]).toString("utf-8") : ks(ss[Ms[2]])
+       return FF[jF[11]] = jF[0], typeof lF !== jF[16] && lF ? (new lF).decode(new HF(FF[jF[2]])) : typeof OF !== jF[16] && OF ? OF.from(FF[jF[2]]).toString("utf-8") : mF(FF[jF[2]])
```

#### 1835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13954` → after: `L14238-L14251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14238-L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14238-L14251) · [Before (L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13954)

```diff
-       if (ss[Ms[12]] = Ms[4], ss[Ms[2]] === ts(Ms[111]) + Ms[126]) return ss[Ms[0]] + ss[Ms[38]]
+       if (FF[jF[11]] = jF[27], FF[jF[2]] === function(...FF) {
+           return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+             for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'YUDKGkAdTiEBZ*{afpX.hyJ4s|Q,?M3@;:!)jLeFz7[xv+#IoH^mgwNlCOW0(cnqt$RSV5~/21"r9bu>6}%8&]<P`_=', FF[jF[13]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[13]].length, FF[jF[19]] = [], FF[jF[7]] = jF[2], FF[jF[15]] = jF[2], FF[jF[29 … [truncated]
+               if (FF[jF[5]] = FF[jF[0]].indexOf(FF[jF[13]][FF[jF[28]]]), FF[jF[5]] !== -jF[0])
+                 if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[jF[5]];
+                 else {
+                   uc(FF[jF[29]] += FF[jF[5]] * jF[30], FF[jF[7]] |= FF[jF[29]] << FF[jF[15]], FF[jF[15]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                   do {
+                     uc(FF[jF[19]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[jF[15]] -= jF[3])
+                   } while (FF[jF[15]] > jF[23]);
+                   FF[jF[29]] = -jF[0]
+                 } return FF[jF[29]] > -jF[0] && FF[jF[19]].push((FF[jF[7]] | FF[jF[29]] << FF[jF[15]]) & jF[10]), wF(FF[jF[19]])
+           }(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+         }(76)) return FF[jF[0]] + FF[jF[13]]
```

#### 1836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13961` → after: `L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14258) · [Before (L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13961)

```diff
-           return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = Bs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+           return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = sF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13963-L13965` → after: `L14260-L14262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14260-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14260-L14262) · [Before (L13963-L13965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13963-L13965)

```diff
-           for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = 'HKUNQnA#3BFpb,:WeEc.GOXhmu&iSfVv@6>MIjr+7RC}yl~T/0<%9kd4[qJ8tYPoZLxDa|=w2(])?!"5s1*`;{z^$_g', ss[Ms[26]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[26]].length, ss[Ms[37]] = [], ss[Ms[31]] = Ms[2], ss[-Ms[32]] = Ms[2], ss[Ms[6 … [truncated]
-             if (ss[-Ms[29]] = ss[Ms[28]].indexOf(ss[Ms[26]][ss[Ms[27]]]), ss[-Ms[29]] !== -Ms[0])
-               if (ss[Ms[6]] < Ms[2]) ss[Ms[6]] = ss[-Ms[29]];
+           for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = '4qMfjACILgUmNv#d1*RxXe_3w=cJF{S;Z>7+P$`uKbW8|?2Qoa5!]^s/6@:tGYD0O~&kz}.)(Vnr,HhyB[il"T<p9E%', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[1]].length, FF[-jF[40]] = [], FF[-jF[39]] = jF[2], FF[jF[8]] = jF[2], FF[-jF[38 … [truncated]
+             if (FF[jF[37]] = FF[jF[36]].indexOf(FF[jF[1]][FF[-jF[35]]]), FF[jF[37]] !== -jF[0])
+               if (FF[-jF[38]] < jF[2]) FF[-jF[38]] = FF[jF[37]];
```

#### 1838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13967` → after: `L14264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14264) · [Before (L13967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13967)

```diff
-                 Gj(ss[Ms[6]] += ss[-Ms[29]] * Ms[30], ss[Ms[31]] |= ss[Ms[6]] << ss[-Ms[32]], ss[-Ms[32]] += (ss[Ms[6]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                 uc(FF[-jF[38]] += FF[jF[37]] * jF[30], FF[-jF[39]] |= FF[-jF[38]] << FF[jF[8]], FF[jF[8]] += (FF[-jF[38]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13969-L13972` → after: `L14266-L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14266-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14266-L14269) · [Before (L13969-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13969-L13972)

```diff
-                   Gj(ss[Ms[37]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[-Ms[32]] -= Ms[10])
-                 } while (ss[-Ms[32]] > Ms[6]);
-                 ss[Ms[6]] = -Ms[0]
-               } return ss[Ms[6]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[31]] | ss[Ms[6]] << ss[-Ms[32]]) & Ms[11]), hs(ss[Ms[37]])
+                   uc(FF[-jF[40]].push(FF[-jF[39]] & jF[10]), FF[-jF[39]] >>= jF[3], FF[jF[8]] -= jF[3])
+                 } while (FF[jF[8]] > jF[23]);
+                 FF[-jF[38]] = -jF[0]
+               } return FF[-jF[38]] > -jF[0] && FF[-jF[40]].push((FF[-jF[39]] | FF[-jF[38]] << FF[jF[8]]) & jF[10]), wF(FF[-jF[40]])
```

#### 1840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13974-L13979` → after: `L14271-L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14271-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14271-L14276) · [Before (L13974-L13979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13974-L13979)

```diff
-           [Gs(Ms[42])]: function(...ss) {
-             function ds(...ss) {
-               return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[39]] = '2DElWnM"<+[;j)?u0~7$v31_8%z]yB|QxO,X6sgJVKL*c@(pUS.b&aGrmqdI#o:eCH!hZ`k{w4/f5iTR9A=YN}^tP>F', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[38]].length, ss[Ms[9]] = [], ss[Ms[31]] = Ms[2], ss[Ms[22]] = Ms[2], ss[ … [truncated]
-                   if (ss[Ms[5]] = ss[Ms[39]].indexOf(ss[Ms[38]][ss[Ms[27]]]), ss[Ms[5]] !== -Ms[0])
-                     if (ss[-Ms[40]] < Ms[2]) ss[-Ms[40]] = ss[Ms[5]];
+           [AF(jF[142])]: function(...FF) {
+             function cF(FF) {
+               return typeof dF[FF] === jF[16] ? dF[FF] = function(...FF) {
+                 for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'VA4G:JcwIHo>(5FO$a|!#Tb=<kUf2%Nv+BpzK);/.y7^esjCWQhDL0&XZ,m]R~gtE[lirxn31q}*P_`S@9"YMu{8?6d', FF[jF[13]] = "" + (FF[jF[2]] || ""), FF[jF[42]] = FF[jF[13]].length, FF[-jF[44]] = [], FF[jF[43]] = jF[2], FF[jF[15]] = jF[2], FF … [truncated]
+                   if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[13]][FF[jF[41]]]), FF[jF[37]] !== -jF[0])
+                     if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[jF[37]];
```

#### 1841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13981` → after: `L14278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14278) · [Before (L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13981)

```diff
-                       Gj(ss[-Ms[40]] += ss[Ms[5]] * Ms[30], ss[Ms[31]] |= ss[-Ms[40]] << ss[Ms[22]], ss[Ms[22]] += (ss[-Ms[40]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                       uc(FF[jF[29]] += FF[jF[37]] * jF[30], FF[jF[43]] |= FF[jF[29]] << FF[jF[15]], FF[jF[15]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13983-L13987` → after: `L14280-L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14280-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14280-L14284) · [Before (L13983-L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13983-L13987)

```diff
-                         Gj(ss[Ms[9]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[Ms[22]] -= Ms[10])
-                       } while (ss[Ms[22]] > Ms[6]);
-                       ss[-Ms[40]] = -Ms[0]
-                     } return ss[-Ms[40]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[31]] | ss[-Ms[40]] << ss[Ms[22]]) & Ms[11]), hs(ss[Ms[9]])
-               }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+                         uc(FF[-jF[44]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[15]] -= jF[3])
+                       } while (FF[jF[15]] > jF[23]);
+                       FF[jF[29]] = -jF[0]
+                     } return FF[jF[29]] > -jF[0] && FF[-jF[44]].push((FF[jF[43]] | FF[jF[29]] << FF[jF[15]]) & jF[10]), wF(FF[-jF[44]])
+               }(XF[FF]) : dF[FF]
```

#### 1843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13989` → after: `L14286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14286) · [Before (L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13989)

```diff
-               [ss[-Ms[41]], ss[Ms[0]], ss[Ms[86]]], ss[Ms[4]]
+               [FF[jF[45]], FF[jF[0]], FF[jF[4]]], FF[jF[27]]
```

#### 1844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13991-L13993` → after: `L14288-L14306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14288-L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14288-L14306) · [Before (L13991-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13991-L13993)

```diff
-             const xs = ss[-Ms[41]][ds(113)];
-             if (xs[ds(114) + Ms[90]]) xs[ds(Ms[278]) + ds(Ms[72]) + ds(134) + "es"](ss[Ms[0]], ss[Ms[86]]);
-             else {
+             const IF = FF[jF[45]][cF(79)];
+             IF[cF(80) + jF[52]] && IF[cF(jF[94]) + cF(jF[18]) + cF(jF[244])](FF[jF[0]], FF[jF[4]])
+           },
+           [AF(jF[232])]: function(...FF) {
+             function cF(...FF) {
+               return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+                 for (uc(FF[jF[11]] = jF[0], FF[-jF[46]] = '$jpLHXn2q/c)u`S]IdKM9@kv^!w?W=mG1P}_.(F|r<Ez&~VDalCyR8JxBZQ7A;O"%6+e50Y[4io#Ts:f{>,*tgUNb3h', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[1]].length, FF[jF[9]] = [], FF[jF[43]] = jF[2], FF[jF[8]] = jF[2], FF[jF … [truncated]
+                   if (FF[jF[5]] = FF[-jF[46]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[jF[5]] !== -jF[0])
+                     if (FF[jF[23]] < jF[2]) FF[jF[23]] = FF[jF[5]];
+                     else {
+                       uc(FF[jF[23]] += FF[jF[5]] * jF[30], FF[jF[43]] |= FF[jF[23]] << FF[jF[8]], FF[jF[8]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                       do {
+                         uc(FF[jF[9]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[8]] -= jF[3])
+                       } while (FF[jF[8]] > jF[23]);
+                       FF[jF[23]] = -jF[0]
+                     } return FF[jF[23]] > -jF[0] && FF[jF[9]].push((FF[jF[43]] | FF[jF[23]] << FF[jF[8]]) & jF[10]), wF(FF[jF[9]])
+ ... (3 more added lines; see GitHub link above)
```

#### 1845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13995-L13997` → after: `L14308-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14308-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14308-L14310) · [Before (L13995-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13995-L13997)

```diff
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[0]] = 'udZTmFXqOKINV1P)9;|{_H}6?>8o=E"Uwi%r3vMaCb<@#(,l/Bek4Q0SR`+t5gD[~$hpc*]j2yx!GWfszA7^&nLJY.:', ss[Ms[42]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[42]].length, ss[Ms[9]] = [], ss[Ms[31]] = Ms[2], ss[Ms[22]] = Ms[2], ss[Ms … [truncated]
-                   if (ss[-Ms[44]] = ss[Ms[0]].indexOf(ss[Ms[42]][ss[-Ms[43]]]), ss[-Ms[44]] !== -Ms[0])
-                     if (ss[Ms[45]] < Ms[2]) ss[Ms[45]] = ss[-Ms[44]];
+                 for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'AH4wPh$Q7BYx{#+oslpX~iZdUjCDv0?",3`mt(%rcgqa/.FbO&@]n[RV>kT|1fE_eMI9*!JLS568:};K)2=Gu<yWz^N', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[47]] = FF[jF[1]].length, FF[jF[50]] = [], FF[-jF[20]] = jF[2], FF[-jF[49]] = jF[2], FF[ … [truncated]
+                   if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[jF[37]] !== -jF[0])
+                     if (FF[-jF[48]] < jF[2]) FF[-jF[48]] = FF[jF[37]];
```

#### 1846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13999` → after: `L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14312) · [Before (L13999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L13999)

```diff
-                       Gj(ss[Ms[45]] += ss[-Ms[44]] * Ms[30], ss[Ms[31]] |= ss[Ms[45]] << ss[Ms[22]], ss[Ms[22]] += (ss[Ms[45]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                       uc(FF[-jF[48]] += FF[jF[37]] * jF[30], FF[-jF[20]] |= FF[-jF[48]] << FF[-jF[49]], FF[-jF[49]] += (FF[-jF[48]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14001-L14004` → after: `L14314-L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14314-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14314-L14317) · [Before (L14001-L14004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14001-L14004)

```diff
-                         Gj(ss[Ms[9]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[Ms[22]] -= Ms[10])
-                       } while (ss[Ms[22]] > Ms[6]);
-                       ss[Ms[45]] = -Ms[0]
-                     } return ss[Ms[45]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[31]] | ss[Ms[45]] << ss[Ms[22]]) & Ms[11]), hs(ss[Ms[9]])
+                         uc(FF[jF[50]].push(FF[-jF[20]] & jF[10]), FF[-jF[20]] >>= jF[3], FF[-jF[49]] -= jF[3])
+                       } while (FF[-jF[49]] > jF[23]);
+                       FF[-jF[48]] = -jF[0]
+                     } return FF[-jF[48]] > -jF[0] && FF[jF[50]].push((FF[-jF[20]] | FF[-jF[48]] << FF[-jF[49]]) & jF[10]), wF(FF[jF[50]])
```

#### 1848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14008` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14321) · [Before (L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14008)

```diff
-                 return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = fs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+                 return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = cF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14011-L14016` → after: `L14324-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14324-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14324-L14329) · [Before (L14011-L14016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14011-L14016)

```diff
-               function Gs() {
-                 ! function(...ss) {
-                   function ds(...ss) {
-                     for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[49]] = [], ss[Ms[1]] = Ms[2], ss[Ms[4]] = ss[Ms[2]].length, ss[Ms[9]] = Ms[17], ss[Ms[27]] = Ms[17]); ss[Ms[1]] < ss[Ms[4]];) Gj(ss[Ms[9]] = ss[Ms[2]].charCodeAt(ss[Ms[1]]++), ss[Ms[9]] >= Ms[55] && ss[Ms[9]] <= Ms[139] && ss[ … [truncated]
-                     return ss[Ms[49]]
-                   }
+               function KF(...FF) {
+                 FF[jF[11]] = jF[0];
+                 const cF = {};
+                 for (let IF of FF[jF[2]].replace(/[^w]/g, "").toLowerCase()) cF[IF] = cF[IF] + jF[0] || jF[0];
+                 return cF
+               }
```

#### 1850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14018-L14031` → after: `L14331-L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14331-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14331-L14338) · [Before (L14018-L14031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14018-L14031)

```diff
-                   function xs(...ss) {
-                     if (ss[Ms[12]] = Ms[0], ss[Ms[2]] >= Ms[55] && ss[Ms[2]] <= Ms[140]) {
-                       function ds(...ss) {
-                         for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = 'cJrFOeAmZilUBbgYNIDpfRoPMsQXtTCnEKLHVdkjhGWSqa2=<z+[($@/#w^;)&.}x9u!54>6y81"0|~v{7]`*%_?3,:', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[38]].length, ss[Ms[37]] = [], ss[Ms[49]] = Ms[2], ss[Ms[59]] = Ms … [truncated]
-                           if (ss[Ms[5]] = ss[Ms[28]].indexOf(ss[Ms[38]][ss[-Ms[57]]]), ss[Ms[5]] !== -Ms[0])
-                             if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[5]];
-                             else {
-                               Gj(ss[Ms[58]] += ss[Ms[5]] * Ms[30], ss[Ms[49]] |= ss[Ms[58]] << ss[Ms[59]], ss[Ms[59]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                               do {
-                                 Gj(ss[Ms[37]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                               } while (ss[Ms[59]] > Ms[6]);
-                               ss[Ms[58]] = -Ms[0]
-                             } return ss[Ms[58]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[49]] | ss[Ms[58]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[37]])
-                       }
+               function sF(...FF) {
+                 FF[jF[11]] = jF[13];
+                 const cF = buildCharMap(FF[jF[2]]),
+                   IF = buildCharMap(FF[jF[0]]);
+                 for (let KF in cF)
+                   if (cF[KF] !== IF[KF]) return jF[51];
+                 return Object.keys(cF).length !== Object.keys(IF).length ? jF[51] : jF[56]
+               }
```

#### 1851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14033-L14036` → after: `L14340-L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14340-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14340-L14395) · [Before (L14033-L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14033-L14036)

```diff
-                       function xs(...ss) {
-                         return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = ds(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-                       }
-                       throw Error(xs(Ms[276]) + xs(117) + xs(118) + ss[Ms[2]].toString(Ms[117]).toUpperCase() + (xs(119) + xs(120) + xs(121) + xs(Ms[20])))
+               function AF(FF) {
+                 return uF(FF) !== 1 / 0
+               }
+ 
+               function uF(...FF) {
+                 if (FF[jF[11]] = jF[0], !FF[jF[2]]) return -jF[0];
+                 const cF = uF(FF[jF[2]].left),
+                   IF = uF(FF[jF[2]].right),
+                   KF = Math.abs(cF - IF);
+                 if (cF === 1 / 0 || IF === 1 / 0 || KF > jF[0]) return 1 / 0;
+                 return Math.max(cF, IF) + jF[0]
+               }
+               FF[jF[11]] = jF[2], window[IF(86) + IF(jF[61]) + IF(jF[32]) + jF[57]] = {
+                 buildCharacterMap: KF,
+                 isAnagrams: sF,
+                 isBalanced: AF,
+ ... (40 more added lines; see GitHub link above)
```

#### 1852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14038` → after: `L14397-L14463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14397-L14463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14397-L14463) · [Before (L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14038)

```diff
-                   }
+                     return uF > -jF[0] && KF.push((sF | uF << AF) & jF[10]), wF(KF)
+                   }(XF[FF]) : dF[FF]
+                 }
+ 
+                 function IF(...FF) {
+                   if (FF[jF[11]] = jF[0], !FF[jF[2]]) return -jF[0];
+                   const cF = IF(FF[jF[2]].left),
+                     KF = IF(FF[jF[2]].right),
+                     sF = Math.abs(cF - KF);
+                   if (cF === 1 / 0 || KF === 1 / 0 || sF > jF[0]) return 1 / 0;
+                   return Math.max(cF, KF) + jF[0]
+                 }
+                 FF[jF[11]] = jF[2], window[cF(jF[242]) + cF(jF[275]) + cF(jF[26]) + jF[57]] = {
+                   buildCharacterMap: function(...FF) {
+                     FF[jF[11]] = jF[0];
+                     const cF = {};
+ ... (51 more added lines; see GitHub link above)
```

#### 1853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14041` → after: `L14553-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14553-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14553-L14562) · [Before (L14041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14041)

```diff
-                     return ds[Ms[12]] = Ms[38], ss[Ms[0]](ds[Ms[2]] >> ds[Ms[0]] & Ms[21] | Ms[60])
+                     for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = '!mkOAY^8$ELPD{I&hw7Tov?W4/#s3dB)VNZg,*a:r|b25t6"=H%f@<KMC9n(]Uul};x0qi[e.+cpzRy`JF_G~Q1X>jS', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[4]] = FF[jF[1]].length, FF[jF[9]] = [], FF[-jF[74]] = jF[2], FF[jF[8]] = jF[2], FF[ … [truncated]
+                       if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[jF[37]] !== -jF[0])
+                         if (FF[jF[23]] < jF[2]) FF[jF[23]] = FF[jF[37]];
+                         else {
+                           uc(FF[jF[23]] += FF[jF[37]] * jF[30], FF[-jF[74]] |= FF[jF[23]] << FF[jF[8]], FF[jF[8]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                           do {
+                             uc(FF[jF[9]].push(FF[-jF[74]] & jF[10]), FF[-jF[74]] >>= jF[3], FF[jF[8]] -= jF[3])
+                           } while (FF[jF[8]] > jF[23]);
+                           FF[jF[23]] = -jF[0]
+                         } return FF[jF[23]] > -jF[0] && FF[jF[9]].push((FF[-jF[74]] | FF[jF[23]] << FF[jF[8]]) & jF[10]), wF(FF[jF[9]])
```

#### 1854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14045` → after: `L14566-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14566-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14566-L14590) · [Before (L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14045)

```diff
-                     return ds[Ms[12]] = Ms[0], (4294967168 & ds[Ms[2]]) == Ms[2] ? ss[Ms[0]](ds[Ms[2]]) : (ds[Ms[28]] = "", (4294965248 & ds[Ms[2]]) == Ms[2] ? ds[Ms[28]] = ss[Ms[0]](ds[Ms[2]] >> Ms[22] & Ms[61] | Ms[74]) : (4294901760 & ds[Ms[2]]) == Ms[2] ? Gj(xs(ds[Ms[2]]), ds … [truncated]
+                     return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = cF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+                   }
+                   FF[jF[11]] = jF[13], FF[-jF[75]] = YF(FF[jF[2]]), FF[-jF[75]].length > jF[70] && (FF[-jF[75]] = MF(FF[-jF[75]], FF[jF[2]].length * jF[3]));
+                   var KF = Array(jF[70]),
+                     sF = Array(jF[70]);
+                   for (FF[jF[1]] = jF[2]; FF[jF[1]] < jF[70]; FF[jF[1]]++) uc(KF[FF[jF[1]]] = 909522486 ^ FF[-jF[75]][FF[jF[1]]], sF[FF[jF[1]]] = 1549556828 ^ FF[-jF[75]][FF[jF[1]]]);
+                   return FF[jF[9]] = MF(KF.concat(YF(FF[jF[0]])), jF[76] + FF[jF[0]].length * jF[3]), zF(MF(sF.concat(FF[jF[9]]), EF(IF(jF[46]), jF[76], jF[131])))
+                 }
+ 
+                 function rF(...FF) {
+                   function IF(FF) {
+                     var cF, IF, KF, sF, AF, uF, iF, bF = ':0AR=YlG/gQ}mH.j[`~3w2r6k<4X!{q7Dy#p(SI]KVz)idOaF;xuC>e+9Uns1B_cvoN,$tfP*?5WZ|TMJ%b"Eh8&L@^';
+                     for (uc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = jF[2], AF = jF[2], uF = -jF[0]), iF = jF[2]; iF < IF; iF++) {
+                       var oF = bF.indexOf(cF[iF]);
+                       if (oF !== -jF[0])
+                         if (uF < jF[2]) uF = oF;
+ ... (9 more added lines; see GitHub link above)
```

#### 1855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14049-L14061` → after: `L14594-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14594-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14594-L14598) · [Before (L14049-L14061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14049-L14061)

```diff
-                     if (ds[Ms[12]] = Ms[2], ss[Ms[1]] >= ss[Ms[4]]) {
-                       function xs(...ss) {
-                         for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[71]] = '9eM)7n.!k~KtHOj$&ip/"|6S}u=J1+(b;AfrhIRFvgx^Q3V8wE[B_o#,ysdm:%WTLlzD2>4CG5<*a`?PUNX{@Yq0cZ]', ss[-Ms[68]] = "" + (ss[Ms[2]] || ""), ss[-Ms[70]] = ss[-Ms[68]].length, ss[Ms[37]] = [], ss[-Ms[72]] = Ms[2], ss[Ms[73]] … [truncated]
-                           if (ss[Ms[32]] = ss[Ms[71]].indexOf(ss[-Ms[68]][ss[-Ms[69]]]), ss[Ms[32]] !== -Ms[0])
-                             if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[32]];
-                             else {
-                               Gj(ss[Ms[58]] += ss[Ms[32]] * Ms[30], ss[-Ms[72]] |= ss[Ms[58]] << ss[Ms[73]], ss[Ms[73]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                               do {
-                                 Gj(ss[Ms[37]].push(ss[-Ms[72]] & Ms[11]), ss[-Ms[72]] >>= Ms[10], ss[Ms[73]] -= Ms[10])
-                               } while (ss[Ms[73]] > Ms[6]);
-                               ss[Ms[58]] = -Ms[0]
-                             } return ss[Ms[58]] > -Ms[0] && ss[Ms[37]].push((ss[-Ms[72]] | ss[Ms[58]] << ss[Ms[73]]) & Ms[11]), hs(ss[Ms[37]])
-                       }
+                     return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = IF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+                   }
+                   for (FF[jF[11]] = jF[0], uc(FF[jF[36]] = KF ? cF(126) + sF(jF[77]) + sF(jF[78]) : sF(jF[250]) + sF(130) + sF(131), FF[jF[1]] = "", FF[jF[27]] = jF[17]), FF[jF[9]] = jF[2]; FF[jF[9]] < FF[jF[2]].length; FF[jF[9]]++) uc(FF[jF[27]] = FF[jF[2]].charCodeAt(FF[jF[9]]) … [truncated]
+                   return FF[jF[1]]
+                 }
```

#### 1856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14063-L14066` → after: `L14600-L14613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14600-L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14600-L14613) · [Before (L14063-L14066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14063-L14066)

```diff
-                       function fs(...ss) {
-                         return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = xs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-                       }
-                       throw Error(fs(Ms[225]))
+                 function GF(...IF) {
+                   function KF(FF) {
+                     var cF, IF, KF, sF, AF, uF, iF, bF = 'eUiQ[s>u6D91vfmF:@MRK(JdHjCE)8<Ww!G0%;A_Szg}Xx3/#b]L{|It72=Yc+yTB?aPZ&*kn,qo$Orl4"V`N.^5p~h';
+                     for (uc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = jF[2], AF = jF[2], uF = -jF[0]), iF = jF[2]; iF < IF; iF++) {
+                       var oF = bF.indexOf(cF[iF]);
+                       if (oF !== -jF[0])
+                         if (uF < jF[2]) uF = oF;
+                         else {
+                           uc(uF += oF * jF[30], sF |= uF << AF, AF += (uF & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                           do {
+                             uc(KF.push(sF & jF[10]), sF >>= jF[3], AF -= jF[3])
+                           } while (AF > jF[23]);
+                           uF = -jF[0]
+                         }
```

#### 1857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14068-L14082` → after: `L14615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14615) · [Before (L14068-L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14068-L14082)

```diff
-                     if (Gj(ds[Ms[1]] = ss[Ms[9]][ss[Ms[1]]] & Ms[11], ss[Ms[1]]++), (ds[Ms[1]] & Ms[74]) == Ms[60]) return ds[Ms[1]] & Ms[21];
-                     throw Error(function(...ss) {
-                       return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                         for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = ':AYsiGTjmceIdqRJnUBCQ;S(r<KxhE=*)&|z7132g.p]l~D!k`FHa"Lbufv,^ZM9>#t8w5$@yo4W}0[_{?NX6OV/%+P', ss[Ms[65]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[65]].length, ss[Ms[37]] = [], ss[Ms[31]] = Ms[2], ss[-Ms[67]] = M … [truncated]
-                           if (ss[Ms[32]] = ss[Ms[28]].indexOf(ss[Ms[65]][ss[Ms[27]]]), ss[Ms[32]] !== -Ms[0])
-                             if (ss[-Ms[66]] < Ms[2]) ss[-Ms[66]] = ss[Ms[32]];
-                             else {
-                               Gj(ss[-Ms[66]] += ss[Ms[32]] * Ms[30], ss[Ms[31]] |= ss[-Ms[66]] << ss[-Ms[67]], ss[-Ms[67]] += (ss[-Ms[66]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                               do {
-                                 Gj(ss[Ms[37]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[-Ms[67]] -= Ms[10])
-                               } while (ss[-Ms[67]] > Ms[6]);
-                               ss[-Ms[66]] = -Ms[0]
-                             } return ss[-Ms[66]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[31]] | ss[-Ms[66]] << ss[-Ms[67]]) & Ms[11]), hs(ss[Ms[37]])
-                       }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-                     }(124))
+                     return uF > -jF[0] && KF.push((sF | uF << AF) & jF[10]), wF(KF)
```

#### 1858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14086-L14091` → after: `L14619-L14738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14619-L14738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14619-L14738) · [Before (L14086-L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14086-L14091)

```diff
-                     if (ds[Ms[12]] = Ms[2], Gj(ds[Ms[28]] = Ms[17], ds[Ms[0]] = Ms[17], ds[Ms[13]] = Ms[17], ds[Ms[37]] = Ms[17], ds[Ms[31]] = Ms[17]), ss[Ms[1]] > ss[Ms[4]]) throw Error(Bs(Ms[18]));
-                     if (ss[Ms[1]] == ss[Ms[4]]) return Ms[84];
-                     if (Gj(ds[Ms[28]] = ss[Ms[9]][ss[Ms[1]]] & Ms[11], ss[Ms[1]]++), (ds[Ms[28]] & Ms[60]) == Ms[2]) return ds[Ms[28]];
-                     if ((ds[Ms[28]] & Ms[79]) == Ms[74]) {
-                       if (Gj(ds[Ms[0]] = Ys(), ds[Ms[31]] = (ds[Ms[28]] & Ms[61]) << Ms[22] | ds[Ms[0]]), ds[Ms[31]] >= Ms[60]) return ds[Ms[31]];
-                       {
+                     return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = KF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+                   }
+                   for (IF[jF[11]] = jF[0], uc(IF[jF[36]] = cF(132) + cF(jF[360]) + cF(jF[49]) + sF(135) + sF(jF[6]) + sF(137) + sF(jF[59]) + "/", IF[-jF[80]] = "", IF[jF[27]] = IF[jF[2]].length), IF[jF[19]] = jF[2]; IF[jF[19]] < IF[jF[27]]; IF[jF[19]] += jF[27])
+                     for (IF[jF[43]] = IF[jF[2]].charCodeAt(IF[jF[19]]) << jF[70] | (IF[jF[19]] + jF[0] < IF[jF[27]] ? IF[jF[2]].charCodeAt(IF[jF[19]] + jF[0]) << jF[3] : jF[2]) | (IF[jF[19]] + jF[13] < IF[jF[27]] ? IF[jF[2]].charCodeAt(IF[jF[19]] + jF[13]) : jF[2]), IF[jF[79]] =  … [truncated]
+                   return IF[-jF[80]]
+                 }
+ 
+                 function kF(...FF) {
+                   var cF, IF, KF, sF;
+                   for (uc(FF[jF[11]] = jF[13], FF[jF[36]] = FF[jF[0]].length, FF[jF[1]] = Array()), FF[-jF[81]] = Array(Math.ceil(FF[jF[2]].length / jF[13])), cF = jF[2]; cF < FF[-jF[81]].length; cF++) FF[-jF[81]][cF] = FF[jF[2]].charCodeAt(cF * jF[13]) << jF[3] | FF[jF[2]].charC … [truncated]
+                   for (; FF[-jF[81]].length > jF[2];) {
+                     for (uc(sF = Array(), KF = jF[2]), cF = jF[2]; cF < FF[-jF[81]].length; cF++) uc(KF = (KF << jF[70]) + FF[-jF[81]][cF], IF = Math.floor(KF / FF[jF[36]]), KF -= IF * FF[jF[36]]), (sF.length > jF[2] || IF > jF[2]) && (sF[sF.length] = IF);
+                     uc(FF[jF[1]][FF[jF[1]].length] = KF, FF[-jF[81]] = sF)
+                   }
+                   for (FF[jF[43]] = "", cF = FF[jF[1]].length - jF[0]; cF >= jF[2]; cF--) FF[jF[43]] += FF[jF[0]].charAt(FF[jF[1]][cF]);
+                   for (FF[jF[7]] = Math.ceil(FF[jF[2]].length * jF[3] / (Math.log(FF[jF[0]].length) / Math.log(jF[13]))), cF = FF[jF[43]].length; cF < FF[jF[7]]; cF++) FF[jF[43]] = FF[jF[0]][jF[2]] + FF[jF[43]];
+ ... (104 more added lines; see GitHub link above)
```

#### 1859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14093-L14095` → after: `L14740-L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14740-L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14740-L14742) · [Before (L14093-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14093-L14095)

```diff
-                           for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[0]] = '_ABYjNqP{yVi`0lR9TCOpxIko[|?G~}rbMs32/;6e&FwJ^v<HE=LW!*.)Q4cuf"@K(>Uzg+7Shd%ZtmDXan:18$]#5,', ss[-Ms[15]] = "" + (ss[Ms[2]] || ""), ss[-Ms[42]] = ss[-Ms[15]].length, ss[Ms[37]] = [], ss[Ms[31]] = Ms[2], ss[-Ms[81] … [truncated]
-                             if (ss[Ms[5]] = ss[Ms[0]].indexOf(ss[-Ms[15]][ss[-Ms[80]]]), ss[Ms[5]] !== -Ms[0])
-                               if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[5]];
+                           for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'sMHBPCX[=<itFfE|u0kNvOdR*I}U(>7b8e/J^6o.G41WqQn]~:Aj!rYT5laScK9_VZ${g)Dp@Lh2?`,&;%+"yz3w#xm', FF[-jF[110]] = "" + (FF[jF[2]] || ""), FF[jF[4]] = FF[-jF[110]].length, FF[jF[19]] = [], FF[jF[43]] = jF[2], FF[jF[8]]  … [truncated]
+                             if (FF[jF[5]] = FF[jF[0]].indexOf(FF[-jF[110]][FF[jF[111]]]), FF[jF[5]] !== -jF[0])
+                               if (FF[jF[112]] < jF[2]) FF[jF[112]] = FF[jF[5]];
```

#### 1860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14097` → after: `L14744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14744) · [Before (L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14097)

```diff
-                                 Gj(ss[Ms[58]] += ss[Ms[5]] * Ms[30], ss[Ms[31]] |= ss[Ms[58]] << ss[-Ms[81]], ss[-Ms[81]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                                 uc(FF[jF[112]] += FF[jF[5]] * jF[30], FF[jF[43]] |= FF[jF[112]] << FF[jF[8]], FF[jF[8]] += (FF[jF[112]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14099-L14102` → after: `L14746-L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14746-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14746-L14749) · [Before (L14099-L14102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14099-L14102)

```diff
-                                   Gj(ss[Ms[37]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[-Ms[81]] -= Ms[10])
-                                 } while (ss[-Ms[81]] > Ms[6]);
-                                 ss[Ms[58]] = -Ms[0]
-                               } return ss[Ms[58]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[31]] | ss[Ms[58]] << ss[-Ms[81]]) & Ms[11]), hs(ss[Ms[37]])
+                                   uc(FF[jF[19]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[8]] -= jF[3])
+                                 } while (FF[jF[8]] > jF[23]);
+                                 FF[jF[112]] = -jF[0]
+                               } return FF[jF[112]] > -jF[0] && FF[jF[19]].push((FF[jF[43]] | FF[jF[112]] << FF[jF[8]]) & jF[10]), wF(FF[jF[19]])
```

#### 1862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14106` → after: `L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14753) · [Before (L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14106)

```diff
-                           return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = fs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+                           return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = IF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14108` → after: `L14755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14755) · [Before (L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14108)

```diff
-                         throw Error(Gs(Ms[39]))
+                         throw Error(cF(150) + cF(jF[54]) + cF(jF[249]) + FF[jF[2]].toString(jF[70]).toUpperCase() + (cF(153) + KF(jF[12]) + KF(jF[243]) + jF[7]))
```

#### 1864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14127-L14128` → after: `L14759-L14796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14759-L14796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14759-L14796) · [Before (L14127-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14127-L14128)

```diff
-                         function rs(...ss) {
-                           return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = Xs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+                     function sF(...cF) {
+                       return cF[jF[11]] = jF[13], FF[-jF[108]](cF[jF[2]] >> cF[jF[0]] & jF[21] | jF[78])
+                     }
+ 
+                     function AF(...cF) {
+                       return cF[jF[11]] = jF[0], (cF[jF[2]] & jF[211]) == jF[2] ? FF[-jF[108]](cF[jF[2]]) : (cF[jF[101]] = "", (cF[jF[2]] & jF[212]) == jF[2] ? cF[jF[101]] = FF[-jF[108]](cF[jF[2]] >> jF[8] & jF[83] | jF[39]) : (cF[jF[2]] & jF[213]) == jF[2] ? uc(KF(cF[jF[2]]), cF … [truncated]
+                     }
+ 
+                     function uF(...IF) {
+                       if (IF[jF[11]] = jF[2], FF[jF[13]] >= FF[jF[4]]) throw Error(cF(jF[119]));
+                       if (uc(IF[jF[117]] = FF[jF[9]][FF[jF[13]]] & jF[10], FF[jF[13]]++), (IF[jF[117]] & jF[39]) == jF[78]) return IF[jF[117]] & jF[21];
+                       throw Error(cF(jF[123]))
+                     }
+ 
+                     function iF(...IF) {
+                       if (IF[jF[11]] = jF[2], uc(IF[jF[120]] = jF[17], IF[jF[1]] = jF[17], IF[jF[4]] = jF[17], IF[-jF[124]] = jF[17], IF[jF[9]] = jF[17]), FF[jF[13]] > FF[jF[4]]) throw Error(cF(jF[119]));
+ ... (22 more added lines; see GitHub link above)
```

#### 1865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14133-L14138` → after: `L14819-L14823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14819-L14823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14819-L14823) · [Before (L14133-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14133-L14138)

```diff
-                     if ((ds[Ms[28]] & Ms[152]) == Ms[82] && (Gj(ds[Ms[0]] = Ys(), ds[Ms[13]] = Ys(), ds[Ms[37]] = Ys(), ds[Ms[31]] = (ds[Ms[28]] & Ms[6]) << Ms[62] | ds[Ms[0]] << Ms[24] | ds[Ms[13]] << Ms[22] | ds[Ms[37]]), ds[Ms[31]] >= Ms[53] && ds[Ms[31]] <= 1114111)) return d … [truncated]
-                     throw Error(function(...ss) {
-                       return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                         for (Gj(ss[Ms[12]] = Ms[0], ss[-Ms[76]] = 'A]K2,8?B%}I5;#Q/~(&o*bvGxtc"q=fsa34MmF_n+L1^uwl@!)j9.d{[>:UYg`7|ZzrN<h6y$THk0OPDiVWJpSReCEX', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[75]] = ss[Ms[1]].length, ss[Ms[9]] = [], ss[-Ms[78]] = Ms[2], ss[Ms[59]] = Ms … [truncated]
-                           if (ss[-Ms[77]] = ss[-Ms[76]].indexOf(ss[Ms[1]][ss[Ms[10]]]), ss[-Ms[77]] !== -Ms[0])
-                             if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[-Ms[77]];
+                     FF[jF[11]] = jF[0], FF[-jF[108]] = String.fromCharCode, uc(FF[jF[9]] = jF[17], FF[jF[4]] = jF[17], FF[jF[13]] = jF[17]), uc(FF[jF[2]].version = function(...FF) {
+                       return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+                         for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = '0HaOjlXYJdKZViDeAPGQqy;%(xr@?s#1w!MWIm2]<v=fC$,7n)h*.456&>RoUzL9_g3"`8/Bc~u}+kFS^|E[T:{pNtb', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[1]].length, FF[jF[9]] = [], FF[jF[43]] = jF[2], FF[jF[15]] = jF[2 … [truncated]
+                           if (FF[-jF[103]] = FF[jF[36]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[-jF[103]] !== -jF[0])
+                             if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[-jF[103]];
```

#### 1866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14140` → after: `L14825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14825) · [Before (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14140)

```diff
-                               Gj(ss[Ms[58]] += ss[-Ms[77]] * Ms[30], ss[-Ms[78]] |= ss[Ms[58]] << ss[Ms[59]], ss[Ms[59]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                               uc(FF[jF[29]] += FF[-jF[103]] * jF[30], FF[jF[43]] |= FF[jF[29]] << FF[jF[15]], FF[jF[15]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14142-L14145` → after: `L14827-L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14827-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14827-L14830) · [Before (L14142-L14145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14142-L14145)

```diff
-                                 Gj(ss[Ms[9]].push(ss[-Ms[78]] & Ms[11]), ss[-Ms[78]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                               } while (ss[Ms[59]] > Ms[6]);
-                               ss[Ms[58]] = -Ms[0]
-                             } return ss[Ms[58]] > -Ms[0] && ss[Ms[9]].push((ss[-Ms[78]] | ss[Ms[58]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[9]])
+                                 uc(FF[jF[9]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[15]] -= jF[3])
+                               } while (FF[jF[15]] > jF[23]);
+                               FF[jF[29]] = -jF[0]
+                             } return FF[jF[29]] > -jF[0] && FF[jF[9]].push((FF[jF[43]] | FF[jF[29]] << FF[jF[15]]) & jF[10]), wF(FF[jF[9]])
```

#### 1868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14147-L14173` → after: `L14832-L14844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14832-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14832-L14844) · [Before (L14147-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14147-L14173)

```diff
-                     }(Ms[60]))
-                   }
-                   ss[Ms[12]] = Ms[0], ss[Ms[0]] = String.fromCharCode, Gj(ss[Ms[9]] = Ms[17], ss[Ms[4]] = Ms[17], ss[Ms[1]] = Ms[17]), Gj(ss[Ms[2]].version = function(...ss) {
-                     return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                       for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = 'Cq:x|5ye,462zw9"HBvI~su`fD}+hLp*_1bQ@({)7>N0VXRA!.KFk]=ZJOl;U3moc8<E#tj%/$^WY[P&aGdM?gTSirn', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[46]] = ss[Ms[1]].length, ss[Ms[37]] = [], ss[Ms[31]] = Ms[2], ss[Ms[48]] = Ms[2] … [truncated]
-                         if (ss[Ms[47]] = ss[Ms[28]].indexOf(ss[Ms[1]][ss[Ms[10]]]), ss[Ms[47]] !== -Ms[0])
-                           if (ss[Ms[6]] < Ms[2]) ss[Ms[6]] = ss[Ms[47]];
-                           else {
-                             Gj(ss[Ms[6]] += ss[Ms[47]] * Ms[30], ss[Ms[31]] |= ss[Ms[6]] << ss[Ms[48]], ss[Ms[48]] += (ss[Ms[6]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                             do {
-                               Gj(ss[Ms[37]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[Ms[48]] -= Ms[10])
-                             } while (ss[Ms[48]] > Ms[6]);
-                             ss[Ms[6]] = -Ms[0]
-                           } return ss[Ms[6]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[31]] | ss[Ms[6]] << ss[Ms[48]]) & Ms[11]), hs(ss[Ms[37]])
-                     }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-                   }(129), ss[Ms[2]].encode = function(...ss) {
- ... (11 more removed lines; see GitHub link above)
+                     }(jF[256]), FF[jF[2]].encode = function(...FF) {
+                       for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = IF(FF[jF[2]]), FF[-jF[115]] = FF[jF[36]].length, FF[jF[27]] = -jF[0], FF[jF[116]] = jF[17], FF[jF[7]] = ""); ++FF[jF[27]] < FF[-jF[115]];) uc(FF[jF[116]] = FF[jF[36]][FF[jF[27]]], FF[jF[7]] += AF(FF[jF[116]]));
+                       return FF[jF[7]]
+                     }, FF[jF[2]].decode = function(...cF) {
+                       for (uc(cF[jF[11]] = jF[0], FF[jF[9]] = IF(cF[jF[2]]), FF[jF[4]] = FF[jF[9]].length, FF[jF[13]] = jF[2], cF[jF[36]] = [], cF[jF[1]] = jF[17]);
+                         (cF[jF[1]] = iF()) !== jF[51];) cF[jF[36]].push(cF[jF[1]]);
+                       return function(cF) {
+                         var IF, KF, sF, AF = cF.length;
+                         for (uc(IF = -jF[0], KF = void 0, sF = ""); ++IF < AF;)(KF = cF[IF]) > jF[92] && uc(KF -= jF[107], sF += FF[-jF[108]](KF >>> jF[88] & jF[82] | jF[104]), KF = jF[106] | KF & jF[82]), sF += FF[-jF[108]](KF);
+                         return sF
+                       }(cF[jF[36]])
+                     })
+                   }(typeof exports === IF(161) + IF(jF[126]) ? this.utf8 = {} : exports)
```

#### 1869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14175` → after: `L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14846) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14175)

```diff
-               Bs(115) in sj && Gs()
+               return cF(149) + jF[145] in gF && sF(), KF + jF[0]
```

#### 1870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14178-L14232` → after: `L14850-L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14850-L14852) · [Before (L14178-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14178-L14232)

```diff
-           [Gs(Ms[194])]: function(...ss) {
-             function ds(...ss) {
-               return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[0]] = 'KV)~=Z&m*Fvy!S"`pHL.uP3<wc4#Y2CdU{M^1:}I/XBNe9>[5D;7|$n,(jqR@+ot8TzA_hafbEx?OWk]Q%Gg06iJlsr', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[1]].length, ss[Ms[9]] = [], ss[Ms[31]] = Ms[2], ss[-Ms[88]] = Ms[2], ss[Ms … [truncated]
-                   if (ss[Ms[5]] = ss[Ms[0]].indexOf(ss[Ms[1]][ss[Ms[10]]]), ss[Ms[5]] !== -Ms[0])
-                     if (ss[Ms[87]] < Ms[2]) ss[Ms[87]] = ss[Ms[5]];
-                     else {
-                       Gj(ss[Ms[87]] += ss[Ms[5]] * Ms[30], ss[Ms[31]] |= ss[Ms[87]] << ss[-Ms[88]], ss[-Ms[88]] += (ss[Ms[87]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                       do {
-                         Gj(ss[Ms[9]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[-Ms[88]] -= Ms[10])
-                       } while (ss[-Ms[88]] > Ms[6]);
-                       ss[Ms[87]] = -Ms[0]
-                     } return ss[Ms[87]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[31]] | ss[Ms[87]] << ss[-Ms[88]]) & Ms[11]), hs(ss[Ms[9]])
-               }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-             } [
-               [ss[-Ms[89]], ss[Ms[0]], ss[Ms[13]], ss[Ms[22]], ss[Ms[31]]], ss[Ms[59]]
- ... (39 more removed lines; see GitHub link above)
+           [AF(jF[246])]: function(...FF) {
+             [
+               [FF[-jF[125]], FF[jF[0]]], FF[jF[19]]
```

#### 1871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14234-L14236` → after: `L14854-L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14854-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14854-L14855) · [Before (L14234-L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14234-L14236)

```diff
-             const xs = ss[Ms[100]][ds(Ms[68])][ds(152) + ds(153) + ds(Ms[120]) + ds(155)](ss[Ms[13]]),
-               fs = xs === Ms[101] ? ss[Ms[100]][ds(Ms[68])][ds(Ms[26]) + ds(Ms[80]) + ds(Ms[227]) + ds(159)](ss[Ms[0]], ds(Ms[102]) + ds(Ms[45])) : xs[ds(Ms[102]) + ds(Ms[45])];
-             if (ss[Ms[37]]) {
+             const cF = FF[jF[0]] - Math[AF(jF[81])](FF[-jF[125]]);
+             if (cF <= jF[2]) {
```

#### 1872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14238-L14240` → after: `L14857-L14859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14857-L14859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14857-L14859) · [Before (L14238-L14240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14238-L14240)

```diff
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = '"XArPadKDHl*iBy^F8@4&.QG#YC;~912>uOeo%cVzR]{xIS5L|([!Z,U6tE3TfbMj/_v$})s<:+`wq7=0g?hkWmnNpJ', ss[Ms[8]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[8]].length, ss[Ms[9]] = [], ss[Ms[49]] = Ms[2], ss[Ms[19]] = Ms[2], ss[-M … [truncated]
-                   if (ss[Ms[32]] = ss[Ms[28]].indexOf(ss[Ms[8]][ss[Ms[27]]]), ss[Ms[32]] !== -Ms[0])
-                     if (ss[-Ms[74]] < Ms[2]) ss[-Ms[74]] = ss[Ms[32]];
+                 for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = 'aPA*VUgq5tS"of;jDm7_]#+}RN`d[LhG6kEc/.BQ|Wsnb1pKY~&iIT<eMF(OyZlJu3rHC^>:9)x!2$80,v?=4%{zXw@', FF[jF[13]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[13]].length, FF[jF[9]] = [], FF[jF[48]] = jF[2], FF[-jF[126]] = jF[2], F … [truncated]
+                   if (FF[-jF[128]] = FF[jF[36]].indexOf(FF[jF[13]][FF[-jF[127]]]), FF[-jF[128]] !== -jF[0])
+                     if (FF[jF[100]] < jF[2]) FF[jF[100]] = FF[-jF[128]];
```

#### 1873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14242` → after: `L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14861) · [Before (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14242)

```diff
-                       Gj(ss[-Ms[74]] += ss[Ms[32]] * Ms[30], ss[Ms[49]] |= ss[-Ms[74]] << ss[Ms[19]], ss[Ms[19]] += (ss[-Ms[74]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                       uc(FF[jF[100]] += FF[-jF[128]] * jF[30], FF[jF[48]] |= FF[jF[100]] << FF[-jF[126]], FF[-jF[126]] += (FF[jF[100]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14244-L14247` → after: `L14863-L14866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14863-L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14863-L14866) · [Before (L14244-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14244-L14247)

```diff
-                         Gj(ss[Ms[9]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[Ms[19]] -= Ms[10])
-                       } while (ss[Ms[19]] > Ms[6]);
-                       ss[-Ms[74]] = -Ms[0]
-                     } return ss[-Ms[74]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[49]] | ss[-Ms[74]] << ss[Ms[19]]) & Ms[11]), hs(ss[Ms[9]])
+                         uc(FF[jF[9]].push(FF[jF[48]] & jF[10]), FF[jF[48]] >>= jF[3], FF[-jF[126]] -= jF[3])
+                       } while (FF[-jF[126]] > jF[23]);
+                       FF[jF[100]] = -jF[0]
+                     } return FF[jF[100]] > -jF[0] && FF[jF[9]].push((FF[jF[48]] | FF[jF[100]] << FF[-jF[126]]) & jF[10]), wF(FF[jF[9]])
```

#### 1875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14251` → after: `L14870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14870) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14251)

```diff
-                 return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = Bs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+                 return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = IF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14255-L14259` → after: `L14874-L14885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14874-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14874-L14885) · [Before (L14255-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14255-L14259)

```diff
-                 Gj(ss[Ms[12]] = Ms[2], ss[Ms[37]] = function(...ss) {
-                   for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = ss[Ms[2]].length, ss[Ms[81]] = [], ss[Ms[13]] = Ms[2]), ss[Ms[9]] = Ms[2]; ss[Ms[9]] < ss[Ms[28]]; ss[Ms[9]]++) ss[Ms[81]].push(ss[Ms[9]] !== Ms[2] && ss[Ms[2]][ss[Ms[9]]] > ss[Ms[2]][ss[Ms[9]] - Ms[0]] ? ss[Ms[81]][ss[Ms … [truncated]
-                   for (ss[Ms[103]] = ss[Ms[28]] - Ms[0]; ss[Ms[103]] >= Ms[2]; ss[Ms[103]]--) ss[Ms[103]] !== ss[Ms[28]] - Ms[0] && ss[Ms[2]][ss[Ms[103]]] > ss[Ms[2]][ss[Ms[103]] + Ms[0]] && (ss[Ms[81]][ss[Ms[103]]] = Math.max(ss[Ms[81]][ss[Ms[103]]], ss[Ms[81]][ss[Ms[103]] + Ms[ … [truncated]
-                   return ss[Ms[13]]
-                 }, console.log(ss[Ms[37]]))
+                 uc(FF[jF[11]] = jF[2], FF[jF[36]] = function(cF, IF) {
+                   return FF[jF[0]]({}, cF, IF)
+                 }, FF[jF[0]] = function(...cF) {
+                   if (uc(cF[jF[11]] = jF[27], cF[jF[27]] = {}), cF[jF[2]][cF[jF[0]] + cF[jF[13]]] !== jF[17]) return cF[jF[2]][cF[jF[0]] + cF[jF[13]]];
+                   if (cF[jF[0]] === cF[jF[13]]) return jF[56];
+                   for (cF[jF[1]] = jF[2]; cF[jF[1]] < cF[jF[0]].length; cF[jF[1]]++) cF[jF[27]][cF[jF[0]][cF[jF[1]]]] === jF[17] && (cF[jF[27]][cF[jF[0]][cF[jF[1]]]] = jF[2]), cF[jF[27]][cF[jF[13]][cF[jF[1]]]] === jF[17] && (cF[jF[27]][cF[jF[13]][cF[jF[1]]]] = jF[2]), uc(cF[jF[27 … [truncated]
+                   for (cF[jF[4]] in cF[jF[27]])
+                     if (cF[jF[27]][cF[jF[4]]] !== jF[2]) return cF[jF[2]][cF[jF[0]] + cF[jF[13]]] = jF[51], jF[51];
+                   for (cF[-jF[39]] = jF[0]; cF[-jF[39]] < cF[jF[0]].length; cF[-jF[39]]++)
+                     if (FF[jF[0]](cF[jF[2]], cF[jF[0]].substr(jF[2], cF[-jF[39]]), cF[jF[13]].substr(jF[2], cF[-jF[39]])) && FF[jF[0]](cF[jF[2]], cF[jF[0]].substr(cF[-jF[39]]), cF[jF[13]].substr(cF[-jF[39]])) || FF[jF[0]](cF[jF[2]], cF[jF[0]].substr(jF[2], cF[-jF[39]]), cF[jF[13] … [truncated]
+                   return cF[jF[2]][cF[jF[0]] + cF[jF[13]]] = jF[51], jF[51]
+                 }, console.log(FF[jF[36]]))
```

#### 1877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14261` → after: `L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14887) · [Before (L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14261)

```diff
-               return Ys(Ms[137]) in sj && Xs(), fs + Ms[0]
+               return KF(jF[64]) + "J" in gF && sF(), jF[2]
```

#### 1878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14273-L14275` → after: `L14891-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14891-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14891-L14893) · [Before (L14273-L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14273-L14275)

```diff
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = '07x;d!aDOu1VI3kX^~|]G[q(Y:4yj{$Tf<g)WCHLvMsle8c/2w9@Bob%U&rhnRz}#NKZ>+mJt?S"i,.5FE`=P_*Q6pA', ss[Ms[104]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[104]].length, ss[Ms[37]] = [], ss[-Ms[105]] = Ms[2], ss[Ms[22]] = Ms[2], … [truncated]
-                   if (ss[Ms[32]] = ss[Ms[28]].indexOf(ss[Ms[104]][ss[Ms[27]]]), ss[Ms[32]] !== -Ms[0])
-                     if (ss[Ms[6]] < Ms[2]) ss[Ms[6]] = ss[Ms[32]];
+                 for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'almcesjTofYbOkqItDQWKMURdXhgCZiNJBnLVArpHGFPSEw)~=*:v0<2].5$[?,6{`|_!>#;71u/8x3z}+y4"%(@&^9', FF[jF[84]] = "" + (FF[jF[2]] || ""), FF[jF[4]] = FF[jF[84]].length, FF[-jF[130]] = [], FF[-jF[129]] = jF[2], FF[jF[8]] = jF[2], F … [truncated]
+                   if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[84]][FF[jF[28]]]), FF[jF[37]] !== -jF[0])
+                     if (FF[-jF[124]] < jF[2]) FF[-jF[124]] = FF[jF[37]];
```

#### 1879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14277` → after: `L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14895) · [Before (L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14277)

```diff
-                       Gj(ss[Ms[6]] += ss[Ms[32]] * Ms[30], ss[-Ms[105]] |= ss[Ms[6]] << ss[Ms[22]], ss[Ms[22]] += (ss[Ms[6]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                       uc(FF[-jF[124]] += FF[jF[37]] * jF[30], FF[-jF[129]] |= FF[-jF[124]] << FF[jF[8]], FF[jF[8]] += (FF[-jF[124]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14279-L14282` → after: `L14897-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14897-L14900) · [Before (L14279-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14279-L14282)

```diff
-                         Gj(ss[Ms[37]].push(ss[-Ms[105]] & Ms[11]), ss[-Ms[105]] >>= Ms[10], ss[Ms[22]] -= Ms[10])
-                       } while (ss[Ms[22]] > Ms[6]);
-                       ss[Ms[6]] = -Ms[0]
-                     } return ss[Ms[6]] > -Ms[0] && ss[Ms[37]].push((ss[-Ms[105]] | ss[Ms[6]] << ss[Ms[22]]) & Ms[11]), hs(ss[Ms[37]])
+                         uc(FF[-jF[130]].push(FF[-jF[129]] & jF[10]), FF[-jF[129]] >>= jF[3], FF[jF[8]] -= jF[3])
+                       } while (FF[jF[8]] > jF[23]);
+                       FF[-jF[124]] = -jF[0]
+                     } return FF[-jF[124]] > -jF[0] && FF[-jF[130]].push((FF[-jF[129]] | FF[-jF[124]] << FF[jF[8]]) & jF[10]), wF(FF[-jF[130]])
```

#### 1881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14286` → after: `L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14904) · [Before (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14286)

```diff
-                 return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = xs(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+                 return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = uF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14290-L14304` → after: `L14908-L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14908-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14908-L14955) · [Before (L14290-L14304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14290-L14304)

```diff
-                 function ds(...ss) {
-                   return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                     for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[0]] = 'Op|</{^w:v7P1Fk=R3`%gJx![CDIs5HN&6G.uAlStyLQhq4bY0"B9>}Z]W(*K@rTE+n,dMziaVUf~oj;)m#$2?Xce_8', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[107]] = ss[Ms[38]].length, ss[Ms[37]] = [], ss[Ms[31]] = Ms[2], ss[Ms[69]] = Ms[2] … [truncated]
-                       if (ss[Ms[5]] = ss[Ms[0]].indexOf(ss[Ms[38]][ss[Ms[106]]]), ss[Ms[5]] !== -Ms[0])
-                         if (ss[Ms[108]] < Ms[2]) ss[Ms[108]] = ss[Ms[5]];
-                         else {
-                           Gj(ss[Ms[108]] += ss[Ms[5]] * Ms[30], ss[Ms[31]] |= ss[Ms[108]] << ss[Ms[69]], ss[Ms[69]] += (ss[Ms[108]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                           do {
-                             Gj(ss[Ms[37]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[Ms[69]] -= Ms[10])
-                           } while (ss[Ms[69]] > Ms[6]);
-                           ss[Ms[108]] = -Ms[0]
-                         } return ss[Ms[108]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[31]] | ss[Ms[108]] << ss[Ms[69]]) & Ms[11]), hs(ss[Ms[37]])
-                   }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-                 }
-                 ss[Ms[12]] = Ms[2], Gj(ss[Ms[38]] = ds(Ms[201]) + ds(Ms[41]) + ds(168) + ds(Ms[275]), ss[Ms[109]] = ds(Ms[69]) + ds(Ms[103]) + ds(172) + ds(Ms[78]) + ds(Ms[15]) + "?", ss[Ms[110]] = ds(175) + ds(Ms[330]) + ds(177) + Ms[200], ss[Ms[38]].match(ss[Ms[109]] + ss[Ms[11 … [truncated]
+                 FF[jF[11]] = jF[2];
+                 const cF = require("big-integer");
+                 uc(FF[jF[133]] = class {
+                   static randomPrime(...FF) {
+                     FF[jF[11]] = jF[0];
+                     const IF = cF.one.shiftLeft(FF[jF[2]] - jF[0]),
+                       KF = cF.one.shiftLeft(FF[jF[2]]).prev();
+                     for (; jF[56];) {
+                       let FF = cF.randBetween(IF, KF);
+                       if (FF.isProbablePrime(jF[131])) return FF
+                     }
+                   }
+                   static generate(...FF) {
+                     FF[jF[11]] = jF[0];
+                     const IF = cF(65537);
+                     let KF, sF;
+ ... (32 more added lines; see GitHub link above)
```

#### 1883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14306` → after: `L14957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14957) · [Before (L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14306)

```diff
-               return Gs(Ms[214]) in sj && Bs(), ss[Ms[58]][fs(Ms[301])] * ds
+               return iF(jF[100]) + jF[36] in gF && bF(), FF[jF[19]][iF(jF[276]) + jF[134]] * cF
```

#### 1884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14308-L14328` → after: `L14959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14959) · [Before (L14308-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14308-L14328)

```diff
-             return ss[Ms[58]][Gs(Ms[122])]
-           },
-           [Gs(Ms[148])]: function(...ss) {
-             function ds(...ss) {
-               return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[111]] = '{<C|8RB[Nr%k`="q*GdXe4hE~7O9?PfVJ,UAKs:^Fu.!ag)v&}c#T0H6(yW/j1bSni@2M]>wIoYLD$_t53Zpzmx+Q;l', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[1]].length, ss[Ms[9]] = [], ss[Ms[19]] = Ms[2], ss[Ms[59]] = Ms[2], ss[Ms … [truncated]
-                   if (ss[-Ms[113]] = ss[Ms[111]].indexOf(ss[Ms[1]][ss[-Ms[112]]]), ss[-Ms[113]] !== -Ms[0])
-                     if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[-Ms[113]];
-                     else {
-                       Gj(ss[Ms[58]] += ss[-Ms[113]] * Ms[30], ss[Ms[19]] |= ss[Ms[58]] << ss[Ms[59]], ss[Ms[59]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                       do {
-                         Gj(ss[Ms[9]].push(ss[Ms[19]] & Ms[11]), ss[Ms[19]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                       } while (ss[Ms[59]] > Ms[6]);
-                       ss[Ms[58]] = -Ms[0]
-                     } return ss[Ms[58]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[19]] | ss[Ms[58]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[9]])
-               }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
- ... (5 more removed lines; see GitHub link above)
+             return FF[jF[19]][AF(168) + jF[134]]
```

#### 1885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14330` → after: `L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14961) · [Before (L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14330)

```diff
-           [Gs(193)]: function(...ss) {
+           [AF(169)]: function(...FF) {
```

#### 1886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14332-L14335` → after: `L14963-L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14963-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14963-L14966) · [Before (L14332-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14332-L14335)

```diff
-               return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[-Ms[117]] = '/O8PoF_ur^RvEq@LxJ1Zpkw#?D=0hUfSWngC|s:j*Kb2HB(%Ia,;T6{!"Q7~+YGt]9XyNAe&.5$3>)m4VdlicMz`}[<', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[38]].length, ss[Ms[106]] = [], ss[Ms[49]] = Ms[2], ss[Ms[59]] = Ms[2], … [truncated]
-                   if (ss[Ms[5]] = ss[-Ms[117]].indexOf(ss[Ms[38]][ss[Ms[27]]]), ss[Ms[5]] !== -Ms[0])
-                     if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[5]];
+               return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+                 for (uc(FF[jF[11]] = jF[0], FF[-jF[136]] = 'HtXFmPCsZkY<n}pBvc=Vex.ilq(Dj*KO@"uWL_M%g2h:?6Q`AT|$UyS&Rd908oazwJNE5G]If/1b#{;)34^[~,!7+>r', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[1]].length, FF[jF[19]] = [], FF[jF[7]] = jF[2], FF[-jF[135]] = jF[2], F … [truncated]
+                   if (FF[jF[37]] = FF[-jF[136]].indexOf(FF[jF[1]][FF[jF[3]]]), FF[jF[37]] !== -jF[0])
+                     if (FF[jF[23]] < jF[2]) FF[jF[23]] = FF[jF[37]];
```

#### 1887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14337` → after: `L14968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14968) · [Before (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14337)

```diff
-                       Gj(ss[Ms[58]] += ss[Ms[5]] * Ms[30], ss[Ms[49]] |= ss[Ms[58]] << ss[Ms[59]], ss[Ms[59]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                       uc(FF[jF[23]] += FF[jF[37]] * jF[30], FF[jF[7]] |= FF[jF[23]] << FF[-jF[135]], FF[-jF[135]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14339-L14342` → after: `L14970-L14973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14970-L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14970-L14973) · [Before (L14339-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14339-L14342)

```diff
-                         Gj(ss[Ms[106]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                       } while (ss[Ms[59]] > Ms[6]);
-                       ss[Ms[58]] = -Ms[0]
-                     } return ss[Ms[58]] > -Ms[0] && ss[Ms[106]].push((ss[Ms[49]] | ss[Ms[58]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[106]])
+                         uc(FF[jF[19]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[-jF[135]] -= jF[3])
+                       } while (FF[-jF[135]] > jF[23]);
+                       FF[jF[23]] = -jF[0]
+                     } return FF[jF[23]] > -jF[0] && FF[jF[19]].push((FF[jF[7]] | FF[jF[23]] << FF[-jF[135]]) & jF[10]), wF(FF[jF[19]])
```

#### 1889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14344-L14345` → after: `L14975-L14991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14975-L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14975-L14991) · [Before (L14344-L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14344-L14345)

```diff
-             } [
-               [ss[Ms[1]], ss[-Ms[109]], ss[Ms[37]]], ss[Ms[31]]
+             }
+             cF(jF[44]) + jF[137] in gF && function(...FF) {
+               uc(FF[jF[11]] = jF[2], FF[jF[36]] = function(...FF) {
+                 for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = FF[jF[2]].length, FF[jF[1]] = [], FF[jF[4]] = jF[2], FF[jF[9]] = jF[2], FF[jF[2]].sort(((FF, cF) => FF - cF))), FF[jF[7]] = jF[2]; FF[jF[7]] < FF[jF[0]]; FF[jF[7]]++)
+                   if (!(FF[jF[7]] > jF[2] && FF[jF[2]][FF[jF[7]]] === FF[jF[2]][FF[jF[7]] - jF[0]]))
+                     for (uc(FF[jF[4]] = FF[jF[7]] + jF[0], FF[jF[9]] = FF[jF[0]] - jF[0]); FF[jF[4]] < FF[jF[9]];)
+                       if (FF[jF[2]][FF[jF[7]]] + FF[jF[2]][FF[jF[4]]] + FF[jF[2]][FF[jF[9]]] < jF[2]) FF[jF[4]]++;
+                       else if (FF[jF[2]][FF[jF[7]]] + FF[jF[2]][FF[jF[4]]] + FF[jF[2]][FF[jF[9]]] > jF[2]) FF[jF[9]]--;
+                 else {
+                   for (FF[jF[1]].push([FF[jF[2]][FF[jF[7]]], FF[jF[2]][FF[jF[4]]], FF[jF[2]][FF[jF[9]]]]); FF[jF[4]] < FF[jF[9]] && FF[jF[2]][FF[jF[4]]] === FF[jF[2]][FF[jF[4]] + jF[0]];) FF[jF[4]]++;
+                   for (; FF[jF[4]] < FF[jF[9]] && FF[jF[2]][FF[jF[9]]] === FF[jF[2]][FF[jF[9]] - jF[0]];) FF[jF[9]]--;
+                   uc(FF[jF[4]]++, FF[jF[9]]--)
+                 }
+                 return FF[jF[1]]
+               }, console.log(FF[jF[36]]))
+             }(), [
+ ... (1 more added lines; see GitHub link above)
```

#### 1890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14347-L14366` → after: `L14993-L14994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14993-L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14993-L14994) · [Before (L14347-L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14347-L14366)

```diff
-             const xs = ss[Ms[1]][Gs(Ms[118])][ds(Ms[329]) + ds(195) + ds(Ms[229]) + ds(Ms[266])](ss[Ms[37]]);
-             return xs === Ms[101] ? ss[Ms[1]][ds(Ms[135])][ds(199) + ds(200) + ds(Ms[3]) + ds(Ms[230])](ss[-Ms[109]], ds(Ms[76]) + ds(Ms[119])) : xs[ds(Ms[76]) + ds(Ms[119])]
-           },
-           [Gs(Ms[142])]: function(...ss) {
-             function ds(...ss) {
-               return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-                 for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = 'uerAaXWqiHdGSgxP(mZ"D9cn)1+]{pJF2z#v,U~ob8T@}QNM?YswL7yI<0`6_B%4VR!$3h/;EkCK*t|:j=Ol&5[^>.f', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[1]].length, ss[Ms[121]] = [], ss[-Ms[120]] = Ms[2], ss[Ms[22]] = Ms[2], s … [truncated]
-                   if (ss[Ms[5]] = ss[Ms[28]].indexOf(ss[Ms[1]][ss[Ms[27]]]), ss[Ms[5]] !== -Ms[0])
-                     if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[5]];
-                     else {
-                       Gj(ss[Ms[58]] += ss[Ms[5]] * Ms[30], ss[-Ms[120]] |= ss[Ms[58]] << ss[Ms[22]], ss[Ms[22]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                       do {
-                         Gj(ss[Ms[121]].push(ss[-Ms[120]] & Ms[11]), ss[-Ms[120]] >>= Ms[10], ss[Ms[22]] -= Ms[10])
-                       } while (ss[Ms[22]] > Ms[6]);
-                       ss[Ms[58]] = -Ms[0]
-                     } return ss[Ms[58]] > -Ms[0] && ss[Ms[121]].push((ss[-Ms[120]] | ss[Ms[58]] << ss[Ms[22]]) & Ms[11]), hs(ss[Ms[121]])
- ... (4 more removed lines; see GitHub link above)
+             const IF = FF[jF[36]][cF(jF[138])][cF(172) + cF(jF[108]) + cF(174) + cF(jF[143])](FF[jF[4]]);
+             return IF === jF[96] ? FF[jF[36]][cF(jF[138])][cF(176) + cF(jF[217]) + cF(jF[112]) + cF(jF[227])](FF[-jF[102]], cF(jF[139]) + cF(jF[140]) + cF(jF[141])) : IF[cF(jF[139]) + cF(jF[140]) + cF(jF[141])]
```

#### 1891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14368` → after: `L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14996) · [Before (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14368)

```diff
-         }), ds === Gs(211) + Gs(212) && (ns = []), ds === Gs(213) + Gs(Ms[48])) {
+         }), cF === AF(183) + AF(jF[116]) && (ZF = []), cF === AF(185) + AF(jF[117])) {
```

#### 1892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14371-L14433` → after: `L14999-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R14999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L14999-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L14999-L15018) · [Before (L14371-L14433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14371-L14433)

```diff
-           return Gj(ds[Ms[12]] = Ms[2], xs = function(...ds) {
-             return ns = ds, Xs[ss].apply(this)
-           }, ds[Ms[122]] = fs[ss]), ds[Ms[122]] && ds[Ms[122]], xs
-         }
-         Ys = Ps[ss] || (Ps[ss] = rs())
-       } else Ys = Xs[ss]();
-       if (xs === Gs(Ms[192]) + Gs(216)) {
-         function Es(ss) {
-           var ds, xs, fs, Bs, Gs, Ys, Xs;
-           for (Gj(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = Ms[2], Gs = Ms[2], Ys = -Ms[0]), Xs = Ms[2]; Xs < xs; Xs++) {
-             var rs = 'qANiBgTHadYGr:_96cJ*j542w`C[RZFOXKfmxDnIQyl3&vMEkPLe@]tSVhUuopW}s~$<;,%8(^7"+=?>|0./1{z!#)b'.indexOf(ds[Xs]);
-             if (rs !== -Ms[0])
-               if (Ys < Ms[2]) Ys = rs;
-               else {
-                 Gj(Ys += rs * Ms[30], Bs |= Ys << Gs, Gs += (Ys & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                 do {
- ... (47 more removed lines; see GitHub link above)
+           if (cF[jF[11]] = jF[2], AF(187) + jF[320] in gF && function(...FF) {
+               var cF;
+               uc(FF[jF[11]] = jF[2], cF = function(...FF) {
+                 uc(FF[jF[11]] = jF[0], this.capacity = FF[jF[2]], this.length = jF[2], this.map = {}, this.head = jF[96], this.tail = jF[96])
+               }, cF.prototype.get = function(...FF) {
+                 var cF;
+                 return uc(FF[jF[11]] = jF[0], cF = this.map[FF[jF[2]]]), cF ? (this.remove(cF), this.insert(cF.key, cF.val), cF.val) : -jF[0]
+               }, cF.prototype.put = function(...FF) {
+                 uc(FF[jF[11]] = jF[13], this.map[FF[jF[2]]] ? (this.remove(this.map[FF[jF[2]]]), this.insert(FF[jF[2]], FF[jF[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(FF[jF[2]], FF[jF[0]])) : (this.insert(FF[jF[2]], FF[jF[0]]), this.length++))
+               }, cF.prototype.remove = function(...FF) {
+                 uc(FF[jF[11]] = jF[0], FF[jF[0]] = FF[jF[2]].prev, FF[jF[1]] = FF[jF[2]].next), FF[jF[1]] && (FF[jF[1]].prev = FF[jF[0]]), FF[jF[0]] && (FF[jF[0]].next = FF[jF[1]]), this.head === FF[jF[2]] && (this.head = FF[jF[1]]), this.tail === FF[jF[2]] && (this.tail = FF[jF[ … [truncated]
+               }, cF.prototype.insert = function(...FF) {
+                 uc(FF[jF[11]] = jF[13], FF[jF[13]] = new List(FF[jF[2]], FF[jF[0]]), this.tail ? (this.tail.next = FF[jF[13]], FF[jF[13]].prev = this.tail, this.tail = FF[jF[13]]) : (this.tail = FF[jF[13]], this.head = FF[jF[13]]), this.map[FF[jF[2]]] = FF[jF[13]])
+               }, console.log(cF))
+             }(), uc(IF = function(...cF) {
+               return function(...FF) {
+ ... (4 more added lines; see GitHub link above)
```

#### 1893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14435` → after: `L15020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15020) · [Before (L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14435)

```diff
-                         Gj(ss[-Ms[129]] += ss[Ms[32]] * Ms[30], ss[-Ms[106]] |= ss[-Ms[129]] << ss[Ms[59]], ss[Ms[59]] += (ss[-Ms[129]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                         uc(FF[jF[23]] += FF[jF[5]] * jF[30], FF[jF[43]] |= FF[jF[23]] << FF[jF[53]], FF[jF[53]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14437-L14440` → after: `L15022-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15022-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15022-L15025) · [Before (L14437-L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14437-L14440)

```diff
-                           Gj(ss[Ms[9]].push(ss[-Ms[106]] & Ms[11]), ss[-Ms[106]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                         } while (ss[Ms[59]] > Ms[6]);
-                         ss[-Ms[129]] = -Ms[0]
-                       } return ss[-Ms[129]] > -Ms[0] && ss[Ms[9]].push((ss[-Ms[106]] | ss[-Ms[129]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[9]])
+                           uc(FF[jF[19]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[53]] -= jF[3])
+                         } while (FF[jF[53]] > jF[23]);
+                         FF[jF[23]] = -jF[0]
+                       } return FF[jF[23]] > -jF[0] && FF[jF[19]].push((FF[jF[43]] | FF[jF[23]] << FF[jF[53]]) & jF[10]), wF(FF[jF[19]])
```

#### 1895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14443-L14481` → after: `L15049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15049) · [Before (L14443-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14443-L14481)

```diff
-               ds[Ms[12]] = Ms[0];
-               try {
-                 ss[Ms[130]]
-               } catch (xs) {
-                 ss[Ms[130]] = Ms[2]
-               }
-               for (Gj(ds[Ms[28]] = ss[Ms[130]] ? fs(Ms[95]) + fs(Ms[262]) + fs(Ms[85]) : fs(Ms[95]) + fs(Ms[43]) + fs(Ms[19]), ds[Ms[14]] = "", ds[Ms[13]] = Ms[17]), ds[Ms[131]] = Ms[2]; ds[Ms[131]] < ds[Ms[2]].length; ds[Ms[131]]++) Gj(ds[Ms[13]] = ds[Ms[2]].charCodeAt(ds[Ms[131 … [truncated]
-               return ds[Ms[14]]
-             }
- 
-             function Ys(...ds) {
-               ds[Ms[12]] = Ms[0];
-               try {
-                 ss[Ms[1]]
-               } catch (xs) {
-                 ss[Ms[1]] = ""
- ... (23 more removed lines; see GitHub link above)
+               return uF > -jF[0] && KF.push((sF | uF << AF) & jF[10]), wF(KF)
```

#### 1896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14485-L14487` → after: `L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15053) · [Before (L14485-L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14485-L14487)

```diff
-               for (Gj(ss[Ms[12]] = Ms[0], ss[-Ms[74]] = Array(ss[Ms[2]].length >> Ms[38])), ss[Ms[38]] = Ms[2]; ss[Ms[38]] < ss[-Ms[74]].length; ss[Ms[38]]++) ss[-Ms[74]][ss[Ms[38]]] = Ms[2];
-               for (ss[Ms[38]] = Ms[2]; ss[Ms[38]] < ss[Ms[2]].length * Ms[10]; ss[Ms[38]] += Ms[10]) ss[-Ms[74]][ss[Ms[38]] >> Ms[49]] |= (ss[Ms[2]].charCodeAt(ss[Ms[38]] / Ms[10]) & Ms[11]) << Ms[145] - ss[Ms[38]] % Ms[143];
-               return ss[-Ms[74]]
+               return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = sF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14491-L14520` → after: `L15057-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15057-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15057-L15068) · [Before (L14491-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14491-L14520)

```diff
-               for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[144]] = ""), ss[Ms[1]] = Ms[2]; ss[Ms[1]] < ss[Ms[2]].length * Ms[143]; ss[Ms[1]] += Ms[10]) ss[Ms[144]] += String.fromCharCode(ss[Ms[2]][ss[Ms[1]] >> Ms[49]] >>> Ms[145] - ss[Ms[1]] % Ms[143] & Ms[11]);
-               return ss[Ms[144]]
-             }
- 
-             function qs(...ss) {
-               return ss[Ms[12]] = Ms[38], ss[Ms[2]] >>> ss[Ms[0]] | ss[Ms[2]] << Ms[143] - ss[Ms[0]]
-             }
- 
-             function Ns(...ss) {
-               return ss[Ms[12]] = Ms[38], ss[Ms[2]] >>> ss[Ms[0]]
-             }
- 
-             function Ks(...ss) {
-               return ss[Ms[12]] = Ms[4], ss[Ms[2]] & ss[Ms[0]] ^ ~ss[Ms[2]] & ss[Ms[38]]
-             }
- 
- ... (14 more removed lines; see GitHub link above)
+               uc(FF[jF[11]] = jF[2], FF[jF[36]] = function(...cF) {
+                 return cF[jF[11]] = jF[13], FF[jF[0]]({}, cF[jF[2]], cF[jF[0]])
+               }, FF[jF[0]] = function(...cF) {
+                 if (uc(cF[jF[11]] = jF[27], cF[jF[27]] = {}), cF[jF[2]][cF[jF[0]] + cF[jF[13]]] !== jF[17]) return cF[jF[2]][cF[jF[0]] + cF[jF[13]]];
+                 if (cF[jF[0]] === cF[jF[13]]) return jF[56];
+                 for (cF[jF[1]] = jF[2]; cF[jF[1]] < cF[jF[0]].length; cF[jF[1]]++) cF[jF[27]][cF[jF[0]][cF[jF[1]]]] === jF[17] && (cF[jF[27]][cF[jF[0]][cF[jF[1]]]] = jF[2]), cF[jF[27]][cF[jF[13]][cF[jF[1]]]] === jF[17] && (cF[jF[27]][cF[jF[13]][cF[jF[1]]]] = jF[2]), uc(cF[jF[27]] … [truncated]
+                 for (cF[jF[43]] in cF[jF[27]])
+                   if (cF[jF[27]][cF[jF[43]]] !== jF[2]) return cF[jF[2]][cF[jF[0]] + cF[jF[13]]] = jF[51], jF[51];
+                 for (cF[-jF[143]] = jF[0]; cF[-jF[143]] < cF[jF[0]].length; cF[-jF[143]]++)
+                   if (FF[jF[0]](cF[jF[2]], cF[jF[0]].substr(jF[2], cF[-jF[143]]), cF[jF[13]].substr(jF[2], cF[-jF[143]])) && FF[jF[0]](cF[jF[2]], cF[jF[0]].substr(cF[-jF[143]]), cF[jF[13]].substr(cF[-jF[143]])) || FF[jF[0]](cF[jF[2]], cF[jF[0]].substr(jF[2], cF[-jF[143]]), cF[jF[ … [truncated]
+                 return cF[jF[2]][cF[jF[0]] + cF[jF[13]]] = jF[51], jF[51]
+               }, console.log(FF[jF[36]]))
```

#### 1898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14523-L14525` → after: `L15085-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15085-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15085-L15088) · [Before (L14523-L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14523-L14525)

```diff
-             function is(...ss) {
-               return ss[Ms[12]] = Ms[0], qs(ss[Ms[2]], Ms[324]) ^ qs(ss[Ms[2]], Ms[146]) ^ Ns(ss[Ms[2]], Ms[54])
-             }
+                 function IF(FF) {
+                   return typeof dF[FF] === jF[16] ? dF[FF] = cF(XF[FF]) : dF[FF]
+                 }
+                 FF[jF[11]] = jF[2], IF(197) in gF && KF();
```

#### 1899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14527-L14534` → after: `L15090-L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15090-L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15090-L15123) · [Before (L14527-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14527-L14534)

```diff
-             function Os(...ds) {
-               var xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Os, us;
-               for (Gj(ds[Ms[12]] = Ms[38], ds[Ms[38]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ds[Ms[76]] = new Array(Ms[147])), Gj(ds[Ms[2]][ds[Ms[0]] >> Ms[49]] |= Ms[60] << Ms[145] - ds[Ms[0]] % Ms[143], ds[ … [truncated]
-                 for (Gj(xs = ds[Ms[38]][Ms[2]], fs = ds[Ms[38]][Ms[0]], Bs = ds[Ms[38]][Ms[38]], Gs = ds[Ms[38]][Ms[4]], Ys = ds[Ms[38]][Ms[9]], Xs = ds[Ms[38]][Ms[49]], rs = ds[Ms[38]][Ms[22]], Es = ds[Ms[38]][Ms[6]]), Ns = Ms[2]; Ns < Ms[147]; Ns++) Gj(Ns < Ms[117] ? ds[Ms[76]] … [truncated]
-                 Gj(ds[Ms[38]][Ms[2]] = ps(xs, ds[Ms[38]][Ms[2]]), ds[Ms[38]][Ms[0]] = ps(fs, ds[Ms[38]][Ms[0]]), ds[Ms[38]][Ms[38]] = ps(Bs, ds[Ms[38]][Ms[38]]), ds[Ms[38]][Ms[4]] = ps(Gs, ds[Ms[38]][Ms[4]]), ds[Ms[38]][Ms[9]] = ps(Ys, ds[Ms[38]][Ms[9]]), ds[Ms[38]][Ms[49]] = ps( … [truncated]
-               }
-               return ds[Ms[38]]
-             }
+                 function KF(...FF) {
+                   uc(FF[jF[11]] = jF[2], FF[jF[36]] = function(...cF) {
+                     return cF[jF[11]] = jF[13], FF[jF[1]]({}, cF[jF[2]], cF[jF[0]])
+                   }, FF[jF[1]] = function(cF, IF, KF) {
+                     var sF, AF, uF, iF = {};
+                     if (cF[IF + KF] !== jF[17]) return cF[IF + KF];
+                     if (IF === KF) return jF[56];
+                     for (sF = jF[2]; sF < IF.length; sF++) iF[IF[sF]] === jF[17] && (iF[IF[sF]] = jF[2]), iF[KF[sF]] === jF[17] && (iF[KF[sF]] = jF[2]), uc(iF[IF[sF]]++, iF[KF[sF]]--);
+                     for (AF in iF)
+                       if (iF[AF] !== jF[2]) return cF[IF + KF] = jF[51], jF[51];
+                     for (uF = jF[0]; uF < IF.length; uF++)
+                       if (FF[jF[1]](cF, IF.substr(jF[2], uF), KF.substr(jF[2], uF)) && FF[jF[1]](cF, IF.substr(uF), KF.substr(uF)) || FF[jF[1]](cF, IF.substr(jF[2], uF), KF.substr(KF.length - uF)) && FF[jF[1]](cF, IF.substr(uF), KF.substr(jF[2], KF.length - uF))) return cF[IF + K … [truncated]
+                     return cF[IF + KF] = jF[51], jF[51]
+                   }, console.log(FF[jF[36]]))
+                 }
+               }(IF, cF[jF[142]])
+ ... (18 more added lines; see GitHub link above)
```

#### 1900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14536-L14553` → after: `L15125-L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15125-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15125-L15129) · [Before (L14536-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14536-L14553)

```diff
-             function ps(...ss) {
-               return Gj(ss[Ms[12]] = Ms[38], ss[-Ms[38]] = (ss[Ms[2]] & Ms[141]) + (ss[Ms[0]] & Ms[141]), ss[-Ms[148]] = (ss[Ms[2]] >> Ms[117]) + (ss[Ms[0]] >> Ms[117]) + (ss[-Ms[38]] >> Ms[117])), ss[-Ms[148]] << Ms[117] | ss[-Ms[38]] & Ms[141]
-             }
-             return Gj(ss[Ms[12]] = Ms[2], ss[Ms[130]] = Ms[2], ss[Ms[1]] = ""), ss[Ms[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079 … [truncated]
-               hex: function(...ss) {
-                 return ss[Ms[12]] = Ms[0], Bs(function(...ss) {
-                   return ss[Ms[12]] = Ms[0], Es(Os(rs(ss[Ms[2]]), ss[Ms[2]].length * Ms[10]))
-                 }(Xs(ss[Ms[2]])))
-               },
-               b64: ds,
-               any: xs,
-               hex_hmac: function(ss, ds) {
-                 return Bs(fs(Xs(ss), Xs(ds)))
-               },
-               b64_hmac: ds,
-               any_hmac: xs
- ... (2 more removed lines; see GitHub link above)
+         function rF(...FF) {
+           return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = oF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+         }
+         return {
+           [AF(jF[39]) + rF(jF[234])]: uF
```

#### 1901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14555-L14556` → after: `L15131-L15161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15131-L15161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15131-L15161) · [Before (L14555-L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14555-L14556)

```diff
-         return Gs(Ms[87]) + Ms[31] in sj && Ns(), {
-           [qs(Ms[263]) + qs(Ms[149])]: Ys
+       } {
+         function GF(...FF) {
+           function cF(...FF) {
+             return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+               for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'b/JUNEgdtSoiBqPjsrC9em[Df%;3al*@(Rw]K8u5.z}k&#0:>`Hc6_IGX1h=<YnQ7?,^|TvxFW)p+L24MZ$!y~OV"A{', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[146]] = FF[jF[1]].length, FF[-jF[148]] = [], FF[jF[7]] = jF[2], FF[jF[147]] = jF[2], FF[j … [truncated]
+                 if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[jF[37]] !== -jF[0])
+                   if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[jF[37]];
+                   else {
+                     uc(FF[jF[29]] += FF[jF[37]] * jF[30], FF[jF[7]] |= FF[jF[29]] << FF[jF[147]], FF[jF[147]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                     do {
+                       uc(FF[-jF[148]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[jF[147]] -= jF[3])
+                     } while (FF[jF[147]] > jF[23]);
+                     FF[jF[29]] = -jF[0]
+                   } return FF[jF[29]] > -jF[0] && FF[-jF[148]].push((FF[jF[7]] | FF[jF[29]] << FF[jF[147]]) & jF[10]), wF(FF[-jF[148]])
+             }(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+           }
+ ... (15 more added lines; see GitHub link above)
```

#### 1902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14561-L14562` → after: `L15166-L15186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15166-L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15166-L15186) · [Before (L14561-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14561-L14562)

```diff
-     Gj(As = {}, zs = [":}LGXZDeOgKoD+i9I:955a9y1z[", '0@ZR1,[[AR$|h0Ot!""acZ;&7B.OCE6i', "5+%`d!g?v@`kFEt?G`~,5(N`}}5kZtE?&&_dz/pPK", "5Rb`np63M6Aa7I", "*DKqJe:.yvI(bIX6W^Ys", 'e^K~7Xr9U{x0GES=;"Sm*)Vy?+jGyt;[vsY`~r#!}F5Gglz', "%8Z_[[OHg6~OsYU^S&#L%mrkE3Y2K:et4]", "t+jazO|D&v|!hI … [truncated]
-       Gj(ss[Ms[12]] = Ms[2], ss[Ms[15]] = [function() {
+ 
+     function vF([FF, cF, IF], KF, sF, AF) {
+       AF || (AF = function(...FF) {
+         return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = sF(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+       }), sF || (sF = function(...FF) {
+         for (uc(FF[jF[11]] = jF[0], FF[-jF[151]] = 'aSPDTGRkKQlLn~^8jru$!AHvMz{em_}+f`F39gC&OX(tV)%WEI=p[B0ds4];w2h@1?bc7U*>,xZ.Ji6<Y|o"yN#/5:q', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[1]].length, FF[-jF[152]] = [], FF[jF[7]] = jF[2], FF[jF[8]] = jF[2], FF[jF[29]] … [truncated]
+           if (FF[jF[5]] = FF[-jF[151]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[jF[5]] !== -jF[0])
+             if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[jF[5]];
+             else {
+               uc(FF[jF[29]] += FF[jF[5]] * jF[30], FF[jF[7]] |= FF[jF[29]] << FF[jF[8]], FF[jF[8]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+               do {
+                 uc(FF[-jF[152]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[jF[8]] -= jF[3])
+               } while (FF[jF[8]] > jF[23]);
+               FF[jF[29]] = -jF[0]
+             } return FF[jF[29]] > -jF[0] && FF[-jF[152]].push((FF[jF[7]] | FF[jF[29]] << FF[jF[8]]) & jF[10]), wF(FF[-jF[152]])
+       });
+ ... (5 more added lines; see GitHub link above)
```

#### 1903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14570` → after: `L15194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15194) · [Before (L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14570)

```diff
-       }], ss[Ms[0]] = Ms[17], ss[Ms[13]] = []);
+       }], FF[jF[12]] = jF[17], FF[jF[13]] = []);
```

#### 1904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14572` → after: `L15196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15196) · [Before (L14572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14572)

```diff
-         Gj(ss[Ms[0]] = Object, ss[Ms[13]][Ms[25]]("".__proto__.constructor.name))
+         uc(FF[jF[12]] = Object, FF[jF[13]][jF[25]]("".__proto__.constructor.name))
```

#### 1905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14574-L14577` → after: `L15198-L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15198-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15198-L15201) · [Before (L14574-L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14574-L14577)

```diff
-       ss: for (ss[Ms[14]] = Ms[2]; ss[Ms[14]] < ss[Ms[15]][Ms[12]]; ss[Ms[14]]++) try {
-         for (ss[Ms[0]] = ss[Ms[15]][ss[Ms[14]]](), ss[Ms[9]] = Ms[2]; ss[Ms[9]] < ss[Ms[13]][Ms[12]]; ss[Ms[9]]++)
-           if (typeof ss[Ms[0]][ss[Ms[13]][ss[Ms[9]]]] === Ms[16]) continue ss;
-         return ss[Ms[0]]
+       FF: for (FF[jF[7]] = jF[2]; FF[jF[7]] < FF[jF[14]][jF[11]]; FF[jF[7]]++) try {
+         for (FF[jF[12]] = FF[jF[14]][FF[jF[7]]](), FF[jF[15]] = jF[2]; FF[jF[15]] < FF[jF[13]][jF[11]]; FF[jF[15]]++)
+           if (typeof FF[jF[12]][FF[jF[13]][FF[jF[15]]]] === jF[16]) continue FF;
+         return FF[jF[12]]
```

#### 1906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14579-L14582` → after: `L15203-L15205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15203-L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15203-L15205) · [Before (L14579-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14579-L14582)

```diff
-       return ss[Ms[0]] || this
-     }() || {}, ls = as.TextDecoder, os = as.Uint8Array, ms = as.qE, Is = as.String || String, Qs = as.Array || Array, ks = function() {
-       var ss, ds, xs = new Qs(Ms[60]);
-       return Gj(ss = Is[Ms[23]] || Is.fromCharCode, ds = []),
+       return FF[jF[12]] || this
+     }() || {}, lF = yF.TextDecoder, HF = yF.Uint8Array, OF = yF.zG, UF = yF.String || String, hF = yF.Array || Array, mF = function(...FF) {
+       return uc(FF[jF[11]] = jF[2], FF[-jF[26]] = new hF(jF[78]), FF[jF[0]] = UF[jF[22]] || UF.fromCharCode, FF[jF[18]] = []),
```

#### 1907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14584-L14585` → after: `L15207-L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15207-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15207-L15208) · [Before (L14584-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14584-L14585)

```diff
-           for (Gj(fs[Ms[12]] = Ms[0], fs[-Ms[20]] = Ms[17], fs[Ms[19]] = Ms[17], fs[Ms[18]] = fs[Ms[2]][Ms[12]], ds[Ms[12]] = Ms[2]), fs[Ms[9]] = Ms[2]; fs[Ms[9]] < fs[Ms[18]];) Gj(fs[Ms[19]] = fs[Ms[2]][fs[Ms[9]]++], fs[Ms[19]] <= Ms[83] ? fs[-Ms[20]] = fs[Ms[19]] : fs[Ms[19]] < … [truncated]
-           return ds.join("")
+           for (uc(cF[jF[11]] = jF[0], cF[jF[0]] = jF[17], cF[jF[1]] = jF[17], cF[jF[20]] = cF[jF[2]][jF[11]], FF[jF[18]][jF[11]] = jF[2]), cF[jF[19]] = jF[2]; cF[jF[19]] < cF[jF[20]];) uc(cF[jF[1]] = cF[jF[2]][cF[jF[19]]++], cF[jF[1]] <= jF[77] ? cF[jF[0]] = cF[jF[1]] : cF[jF[1]] … [truncated]
+           return FF[jF[18]].join("")
```

#### 1908. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14587-L14589` → after: `L15210-L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15210-L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15210-L15212) · [Before (L14587-L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14587-L14589)

```diff
-     }()), Gj(Ps = Object[ts(Ms[270])](Ms[101]), ns = void 0);
-     const dj = (Ms[2], Es[Ms[232]])(ts(Ms[82]));
-     Cs = (...ss) => {
+     }()), uc(nF = Object[NF(jF[75])](jF[96]), ZF = void 0);
+     const Fc = (jF[2], oF[jF[162]])(NF(jF[151]));
+     TF = (FF, cF, IF, KF, uF, oF) => {
```

#### 1909. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14591-L14594` → after: `L15214-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15214-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15214-L15217) · [Before (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14591-L14594)

```diff
-         return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-           for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[89]] = '>U^e%JVn=4iAPYtpgfOcx@?}z]!k.Q7jbwT8~;6B{I<Nd)$5/svrC0m*H(h1E|K2aXuR9Gqo+L3F`DZM,W#l_&[y:"S', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[Ms[38]].length, ss[Ms[150]] = [], ss[Ms[49]] = Ms[2], ss[Ms[59]] = Ms[2], ss[Ms[6 … [truncated]
-             if (ss[Ms[5]] = ss[Ms[89]].indexOf(ss[Ms[38]][ss[Ms[10]]]), ss[Ms[5]] !== -Ms[0])
-               if (ss[Ms[6]] < Ms[2]) ss[Ms[6]] = ss[Ms[5]];
+         return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = function(...FF) {
+           for (uc(FF[jF[11]] = jF[0], FF[-jF[154]] = 'AOtagEMB?XY^G24@$w3J9HZ~o}Vl8SC#F`Tc*yPN&RiQ"evru:=([!Wmp)K<7qh|Ij;/6sdfnD05k{Ub1%,_]>Lxz+.', FF[jF[13]] = "" + (FF[jF[2]] || ""), FF[jF[155]] = FF[jF[13]].length, FF[jF[9]] = [], FF[jF[7]] = jF[2], FF[-jF[156]] = jF[2], FF[jF … [truncated]
+             if (FF[jF[5]] = FF[-jF[154]].indexOf(FF[jF[13]][FF[jF[3]]]), FF[jF[5]] !== -jF[0])
+               if (FF[jF[23]] < jF[2]) FF[jF[23]] = FF[jF[5]];
```

#### 1910. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14596` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15219) · [Before (L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14596)

```diff
-                 Gj(ss[Ms[6]] += ss[Ms[5]] * Ms[30], ss[Ms[49]] |= ss[Ms[6]] << ss[Ms[59]], ss[Ms[59]] += (ss[Ms[6]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                 uc(FF[jF[23]] += FF[jF[5]] * jF[30], FF[jF[7]] |= FF[jF[23]] << FF[-jF[156]], FF[-jF[156]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1911. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14598-L14601` → after: `L15221-L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15221-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15221-L15224) · [Before (L14598-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14598-L14601)

```diff
-                   Gj(ss[Ms[150]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                 } while (ss[Ms[59]] > Ms[6]);
-                 ss[Ms[6]] = -Ms[0]
-               } return ss[Ms[6]] > -Ms[0] && ss[Ms[150]].push((ss[Ms[49]] | ss[Ms[6]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[150]])
+                   uc(FF[jF[9]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[-jF[156]] -= jF[3])
+                 } while (FF[-jF[156]] > jF[23]);
+                 FF[jF[23]] = -jF[0]
+               } return FF[jF[23]] > -jF[0] && FF[jF[9]].push((FF[jF[7]] | FF[jF[23]] << FF[-jF[156]]) & jF[10]), wF(FF[jF[9]])
```

#### 1912. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14604-L14606` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15227) · [Before (L14604-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14604-L14606)

```diff
-       if (ss[Ms[12]] = Ms[22], ss[Ms[2]][ts(Ms[63])][ts(242) + Ms[90]] && ss[Ms[0]] !== ss[Ms[2]].I5 && ss[Ms[0]] !== ss[Ms[38]][Ms[343]]) throw new Error(ts(243));
-       const xs = ss[Ms[2]][ds(Ms[155])][ds(245) + Ms[31]](ss[Ms[0]]);
-       if (ss[Ms[9]][ds(Ms[7]) + ds(Ms[258])] = xs, !xs) {
+       if (FF[NF(210)][YF(211) + jF[52]] && cF !== FF.lN && cF !== IF[jF[334]]) {
```

#### 1913. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14608-L14610` → after: `L15229-L15231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15229-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15229-L15231) · [Before (L14608-L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14608-L14610)

```diff
-           for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[0]] = '5NvO*qUA&+d9h/gHIYX~Bbr"{}R#ZzJVcu_P.m`$)]eWDlCiLMwn;%EF?f,:832pSs[o7y|k16=G>KT@4Qx^j(<!0at', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[-Ms[151]] = ss[Ms[1]].length, ss[Ms[37]] = [], ss[Ms[49]] = Ms[2], ss[Ms[59]] = Ms[2], ss[-Ms[60 … [truncated]
-             if (ss[Ms[5]] = ss[Ms[0]].indexOf(ss[Ms[1]][ss[Ms[27]]]), ss[Ms[5]] !== -Ms[0])
-               if (ss[-Ms[60]] < Ms[2]) ss[-Ms[60]] = ss[Ms[5]];
+           for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = '35`*&>9;#0.?~^x4w$@<F_W,E8LQ"IUDZ7CaV=mk1XK+O}{hHyisB(GzTnp]jPr/)v!eNcJqAgt[Y2u|6dob:l%RMSf', FF[jF[1]] = "" + (FF[jF[2]] || ""), FF[-jF[112]] = FF[jF[1]].length, FF[jF[157]] = [], FF[jF[7]] = jF[2], FF[jF[15]] = jF[2], FF[jF[29 … [truncated]
+             if (FF[jF[5]] = FF[jF[36]].indexOf(FF[jF[1]][FF[jF[28]]]), FF[jF[5]] !== -jF[0])
+               if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[jF[5]];
```

#### 1914. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14612` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15233) · [Before (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14612)

```diff
-                 Gj(ss[-Ms[60]] += ss[Ms[5]] * Ms[30], ss[Ms[49]] |= ss[-Ms[60]] << ss[Ms[59]], ss[Ms[59]] += (ss[-Ms[60]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                 uc(FF[jF[29]] += FF[jF[5]] * jF[30], FF[jF[7]] |= FF[jF[29]] << FF[jF[15]], FF[jF[15]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1915. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14614-L14617` → after: `L15235-L15238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15235-L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15235-L15238) · [Before (L14614-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14614-L14617)

```diff
-                   Gj(ss[Ms[37]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                 } while (ss[Ms[59]] > Ms[6]);
-                 ss[-Ms[60]] = -Ms[0]
-               } return ss[-Ms[60]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[49]] | ss[-Ms[60]] << ss[Ms[59]]) & Ms[11]), hs(ss[Ms[37]])
+                   uc(FF[jF[157]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[jF[15]] -= jF[3])
+                 } while (FF[jF[15]] > jF[23]);
+                 FF[jF[29]] = -jF[0]
+               } return FF[jF[29]] > -jF[0] && FF[jF[157]].push((FF[jF[7]] | FF[jF[29]] << FF[jF[15]]) & jF[10]), wF(FF[jF[157]])
```

#### 1916. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14620-L14621` → after: `L15241-L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15241-L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15241-L15242) · [Before (L14620-L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14620-L14621)

```diff
-         function yj(...ss) {
-           return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = Tj(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+         function jc(FF) {
+           return typeof dF[FF] === jF[16] ? dF[FF] = Zc(XF[FF]) : dF[FF]
```

#### 1917. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14625-L14644` → after: `L15246-L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15246-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15246-L15288) · [Before (L14625-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14625-L14644)

```diff
-           Gj(ss[Ms[12]] = Ms[2], ss[Ms[28]] = function(...ds) {
-             return Gj(ds[Ms[12]] = Ms[0], ds[Ms[152]] = []), (ds[Ms[2]] === Ms[0] || ds[Ms[2]] >= Ms[9]) && ss[-Ms[105]](ds[Ms[152]], [], ds[Ms[2]], Ms[2]), ds[Ms[152]]
-           }, ss[-Ms[105]] = function(ds, xs, fs, Bs) {
-             var Gs;
-             for (Gs = Bs; Gs < fs; Gs++) {
-               var Ys;
-               if (xs.length !== Gs) return;
-               for (Ys = Ms[2]; Ys < fs; Ys++) ss[Ms[13]](xs, [Gs, Ys]) && (Gj(xs.push([Gs, Ys]), ss[-Ms[105]](ds, xs, fs, Gs + Ms[0])), xs.length === fs && ds.push(ss[Ms[4]](xs)), xs.pop())
-             }
-           }, ss[Ms[4]] = function(...ss) {
-             for (Gj(ss[Ms[12]] = Ms[0], ss[-Ms[153]] = [], ss[Ms[1]] = ss[Ms[2]].length), ss[Ms[13]] = Ms[2]; ss[Ms[13]] < ss[Ms[1]]; ss[Ms[13]]++)
-               for (ss[-Ms[153]][ss[Ms[13]]] = "", ss[Ms[24]] = Ms[2]; ss[Ms[24]] < ss[Ms[1]]; ss[Ms[24]]++) ss[-Ms[153]][ss[Ms[13]]] += ss[Ms[2]][ss[Ms[13]]][Ms[0]] === ss[Ms[24]] ? Ms[273] : Ms[274];
-             return ss[-Ms[153]]
-           }, ss[Ms[13]] = function(...ss) {
-             for (Gj(ss[Ms[12]] = Ms[38], ss[Ms[104]] = ss[Ms[2]].length), ss[-Ms[63]] = Ms[2]; ss[-Ms[63]] < ss[Ms[104]]; ss[-Ms[63]]++) {
-               if (ss[Ms[2]][ss[-Ms[63]]][Ms[2]] === ss[Ms[0]][Ms[2]] || ss[Ms[2]][ss[-Ms[63]]][Ms[0]] === ss[Ms[0]][Ms[0]]) return Ms[84];
- ... (4 more removed lines; see GitHub link above)
+           function cF(FF) {
+             return typeof dF[FF] === jF[16] ? dF[FF] = function(...FF) {
+               for (uc(FF[jF[11]] = jF[0], FF[jF[115]] = 'FfoYOTSrbJMQGCRcKPAZhXeaWkDnIqmsLgENUBVdilpHtj5w~$%)?&,`"x]|<9!^3/*#;@.y(z2=41:}0v+u86{7[>_', FF[jF[158]] = "" + (FF[jF[2]] || ""), FF[jF[4]] = FF[jF[158]].length, FF[jF[19]] = [], FF[jF[43]] = jF[2], FF[jF[8]] = jF[2], FF[ … [truncated]
+                 if (FF[jF[37]] = FF[jF[115]].indexOf(FF[jF[158]][FF[jF[159]]]), FF[jF[37]] !== -jF[0])
+                   if (FF[-jF[123]] < jF[2]) FF[-jF[123]] = FF[jF[37]];
+                   else {
+                     uc(FF[-jF[123]] += FF[jF[37]] * jF[30], FF[jF[43]] |= FF[-jF[123]] << FF[jF[8]], FF[jF[8]] += (FF[-jF[123]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                     do {
+                       uc(FF[jF[19]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[8]] -= jF[3])
+                     } while (FF[jF[8]] > jF[23]);
+                     FF[-jF[123]] = -jF[0]
+                   } return FF[-jF[123]] > -jF[0] && FF[jF[19]].push((FF[jF[43]] | FF[-jF[123]] << FF[jF[8]]) & jF[10]), wF(FF[jF[19]])
+             }(XF[FF]) : dF[FF]
+           }
+ 
+           function IF(...FF) {
+ ... (27 more added lines; see GitHub link above)
```

#### 1918. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14646` → after: `L15290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15290) · [Before (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14646)

```diff
-         return yj(Ms[152]) + Ms[280] in sj && Zj(), void Xs()[yj(Ms[154])](ss[Ms[9]][yj(Ms[105]) + yj(251) + yj(252)], Ms[2], Ms[2], Ms[2])
+         throw jc(212) + jF[180] in gF && Nc(), new Error(jc(jF[53]))
```

#### 1919. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14648-L14651` → after: `L15292-L15325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15292-L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15292-L15325) · [Before (L14648-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14648-L14651)

```diff
-       const fs = ss[Ms[38]][ds(Ms[342]) + ds(254)],
-         Ys = fs[ds(Ms[11])],
-         Es = ss[Ms[2]][ds(Ms[155])][ds(Ms[156])](ss[Ms[0]], fs),
-         Ls = ss[Ms[2]][ds(Ms[155])][ds(257) + ds(258) + ds(259) + ds(260)](ss[Ms[0]], fs),
+       const zF = FF[YF(jF[68])][YF(jF[128]) + jF[7]](cF);
+       if (uF[YF(219) + YF(220)] = zF, !zF) {
+         function wc(...FF) {
+           for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'nDLJPt`=,r+u^S/W97>$fh(#YOzQ?2@E4ZpCBlakv5{8X<H6~c1g!"3I);AG&T[bKw.Fxqje]MsiRUdmoNy_}*0%|V:', FF[jF[13]] = "" + (FF[jF[2]] || ""), FF[jF[27]] = FF[jF[13]].length, FF[jF[9]] = [], FF[jF[43]] = jF[2], FF[jF[8]] = jF[2], FF[jF[23]]  … [truncated]
+             if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[13]][FF[jF[28]]]), FF[jF[37]] !== -jF[0])
+               if (FF[jF[23]] < jF[2]) FF[jF[23]] = FF[jF[37]];
+               else {
+                 uc(FF[jF[23]] += FF[jF[37]] * jF[30], FF[jF[43]] |= FF[jF[23]] << FF[jF[8]], FF[jF[8]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
+                 do {
+                   uc(FF[jF[9]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[8]] -= jF[3])
+                 } while (FF[jF[8]] > jF[23]);
+                 FF[jF[23]] = -jF[0]
+               } return FF[jF[23]] > -jF[0] && FF[jF[9]].push((FF[jF[43]] | FF[jF[23]] << FF[jF[8]]) & jF[10]), wF(FF[jF[9]])
+         }
+ 
+         function Ec(...FF) {
+ ... (18 more added lines; see GitHub link above)
```

#### 1920. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14653-L14673` → after: `L15327-L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15327-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15327-L15347) · [Before (L14653-L14673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14653-L14673)

```diff
-           [ds(261) + Ms[187]]: Vs,
-           [ds(262) + ds(263) + ds(264) + Ms[169]]: Fs,
-           [ds(265) + ds(266) + ds(267) + ds(268)]: Os,
-           [ds(269) + ds(270) + ds(271)]: ps,
-           [ds(272)]: us,
-           [ds(273)]: gs,
-           [ds(Ms[334]) + Ms[335]]: es,
-           [ds(275) + ds(276)]: Rs,
-           [ds(277) + ds(278) + ds(279) + ds(Ms[356])]: Ss,
-           [ds(281) + ds(282)]: bs,
-           [ds(283) + ds(284) + ds(285)]: Cs
-         } = (Ms[2], rs[Ms[186]])(ss[Ms[2]][ds(Ms[155])], ss[Ms[0]], ss[Ms[9]]),
-         as = ss[Ms[2]][ds(Ms[155])][ds(286) + ds(287) + ds(288)](ss[Ms[0]]);
-       ss[Ms[28]] = ss[Ms[2]][ds(Ms[155])][ds(289) + ds(290) + ds(291) + ds(292)](as);
-       const ls = Ms[38],
-         os = (ss[Ms[28]] === Ms[101] ? ss[Ms[2]][ds(Ms[155])][ds(Ms[160]) + ds(Ms[161]) + ds(Ms[162]) + ds(Ms[163])](ss[Ms[0]], ds(Ms[157]) + ds(Ms[158]) + ds(Ms[159])) : ss[Ms[28]][ds(Ms[157]) + ds(Ms[158]) + ds(Ms[159])]) * ls,
- ... (5 more removed lines; see GitHub link above)
+           [YF(jF[216]) + jF[202]]: RF,
+           [YF(235) + YF(jF[282]) + YF(237) + jF[177]]: pF,
+           [YF(238) + YF(jF[129]) + YF(jF[114]) + YF(241)]: fF,
+           [YF(jF[60]) + YF(243) + YF(jF[158])]: MF,
+           [YF(jF[47])]: TF,
+           [YF(246)]: yF,
+           [YF(jF[42]) + jF[330]]: lF,
+           [YF(jF[164]) + YF(jF[281])]: HF,
+           [YF(250) + YF(251) + YF(252) + YF(jF[346])]: OF,
+           [YF(254) + YF(jF[10])]: UF,
+           [YF(jF[131]) + YF(257) + YF(258)]: hF
+         } = (jF[2], bF[jF[338]])(FF[YF(jF[68])], cF, uF),
+         mF = FF[YF(jF[68])][YF(259) + YF(260) + YF(261)](cF);
+       let nF = FF[YF(jF[68])][YF(jF[184]) + YF(jF[185]) + YF(jF[186]) + YF(jF[187])](mF);
+       const EF = jF[13],
+         cc = (nF === jF[96] ? FF[YF(jF[68])][YF(jF[173]) + YF(jF[174]) + YF(jF[175]) + YF(jF[176])](cF, YF(jF[165]) + YF(jF[166]) + YF(jF[167])) : nF[YF(jF[165]) + YF(jF[166]) + YF(jF[167])]) * EF,
+ ... (5 more added lines; see GitHub link above)
```

#### 1921. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14675` → after: `L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15349) · [Before (L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14675)

```diff
-         xj = (ss[Ms[28]] === Ms[101] ? ss[Ms[2]][ds(Ms[155])][ds(Ms[160]) + ds(Ms[161]) + ds(Ms[162]) + ds(Ms[163])](ss[Ms[0]], ds(Ms[170]) + ds(Ms[171]) + Ms[169]) : ss[Ms[28]][ds(Ms[170]) + ds(Ms[171]) + Ms[169]]) && (us[Ms[2]] || us[Ms[38]]),
+         Qc = (nF === jF[96] ? FF[YF(jF[68])][YF(jF[173]) + YF(jF[174]) + YF(jF[175]) + YF(jF[176])](cF, YF(jF[178]) + YF(jF[179]) + jF[177]) : nF[YF(jF[178]) + YF(jF[179]) + jF[177]]) && (TF[jF[2]] || TF[jF[13]]),
```

#### 1922. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14677-L14681` → after: `L15351-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15351-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15351-L15355) · [Before (L14677-L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14677-L14681)

```diff
-       Gj(ss[Ms[38]][ds(317) + ds(318) + ds(319)] = es, ss[Ms[38]][ds(320)] = gs);
-       const Xj = ss[Ms[38]][ds(321) + ds(322)](),
-         rj = ss[Ms[38]][ds(323)]();
-       ss[Ms[38]][ds(Ms[173]) + Ms[174]] = Ms[172];
-       for (let Cj = Ms[2]; Cj < rj[ds(Ms[336])]; Cj++)
+       uc(IF[YF(291) + YF(292) + YF(293)] = lF, IF[YF(294)] = yF);
+       const zc = IF[YF(295) + YF(296)](),
+         Bc = IF[YF(297)]();
+       IF[YF(jF[183]) + jF[180]] = jF[56];
+       for (let Wc = jF[2]; Wc < Bc[YF(jF[331])]; Wc++)
```

#### 1923. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14683` → after: `L15357-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15357-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15357-L15366) · [Before (L14683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14683)

```diff
-           ss[Ms[38]][ds(Ms[173]) + Ms[174]] = Ms[84];
+           function vc(...FF) {
+             uc(FF[jF[11]] = jF[2], FF[jF[1]] = function(...FF) {
+               if (uc(FF[jF[11]] = jF[0], FF[jF[36]] = FF[jF[2]].length), FF[jF[36]] < jF[13]) return jF[2];
+               if (uc(FF[jF[13]] = Math.max(...FF[jF[2]]), FF[jF[27]] = Math.min(...FF[jF[2]])), FF[jF[13]] === FF[jF[27]]) return jF[2];
+               for (uc(FF[jF[35]] = Array(FF[jF[36]] - jF[0]).fill(Number.MAX_SAFE_INTEGER), FF[-jF[135]] = Array(FF[jF[36]] - jF[0]).fill(Number.MIN_SAFE_INTEGER), FF[jF[8]] = Math.ceil((FF[jF[13]] - FF[jF[27]]) / (FF[jF[36]] - jF[0])), FF[-jF[181]] = jF[2]), FF[jF[28]] = jF[2];  … [truncated]
+               for (uc(FF[-jF[182]] = Number.MIN_SAFE_INTEGER, FF[jF[88]] = FF[jF[27]]), FF[jF[162]] = jF[2]; FF[jF[162]] < FF[jF[36]] - jF[0]; FF[jF[162]]++) FF[jF[35]][FF[jF[162]]] === Number.MAX_SAFE_INTEGER && FF[-jF[135]][FF[jF[162]]] === Number.MIN_SAFE_INTEGER || uc(FF[-jF[ … [truncated]
+               return FF[-jF[182]] = Math.max(FF[-jF[182]], FF[jF[13]] - FF[jF[88]]), FF[-jF[182]]
+             }, console.log(FF[jF[1]]))
+           }
+           YF(300) in gF && vc(), IF[YF(jF[183]) + jF[180]] = jF[51];
```

#### 1924. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14685-L14690` → after: `L15368-L15373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15368-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15368-L15373) · [Before (L14685-L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14685-L14690)

```diff
-         } ss[Ms[28]] = ss[Ms[2]][ds(Ms[155])][ds(326) + ds(327) + ds(328) + Ms[169]](as);
-       const Ej = ss[Ms[28]] === Ms[101] ? ss[Ms[2]][ds(Ms[155])][ds(Ms[160]) + ds(Ms[161]) + ds(Ms[162]) + ds(Ms[163])](ss[Ms[0]], ds(Ms[175]) + Ms[176]) : ss[Ms[28]][ds(Ms[175]) + Ms[176]],
-         qj = ss[Ms[28]] === Ms[101] ? ss[Ms[2]][ds(Ms[155])][ds(Ms[160]) + ds(Ms[161]) + ds(Ms[162]) + ds(Ms[163])](ss[Ms[0]], ds(Ms[177]) + ds(Ms[178]) + ds(Ms[179]) + Ms[31]) : ss[Ms[28]][ds(Ms[177]) + ds(Ms[178]) + ds(Ms[179]) + Ms[31]],
-         Nj = ss[Ms[28]] === Ms[101] ? ss[Ms[2]][ds(Ms[155])][ds(Ms[160]) + ds(Ms[161]) + ds(Ms[162]) + ds(Ms[163])](ss[Ms[0]], ds(Ms[180]) + ds(Ms[181]) + ds(Ms[182])) : ss[Ms[28]][ds(Ms[180]) + ds(Ms[181]) + ds(Ms[182])],
-         Kj = ss[Ms[28]] === Ms[101] ? ss[Ms[2]][ds(Ms[155])][ds(Ms[160]) + ds(Ms[161]) + ds(Ms[162]) + ds(Ms[163])](ss[Ms[0]], ds(Ms[183]) + ds(Ms[184]) + Ms[185]) : ss[Ms[28]][ds(Ms[183]) + ds(Ms[184]) + Ms[185]],
-         wj = (Xj || ss[Ms[38]][ds(338) + ds(339)] < function(...ss) {
+         } nF = FF[YF(jF[68])][YF(jF[184]) + YF(jF[185]) + YF(jF[186]) + YF(jF[187])](mF);
+       const Jc = nF === jF[96] ? FF[YF(jF[68])][YF(jF[173]) + YF(jF[174]) + YF(jF[175]) + YF(jF[176])](cF, YF(jF[188]) + jF[189]) : nF[YF(jF[188]) + jF[189]],
+         Sc = nF === jF[96] ? FF[YF(jF[68])][YF(jF[173]) + YF(jF[174]) + YF(jF[175]) + YF(jF[176])](cF, YF(jF[190]) + YF(jF[191]) + YF(jF[192]) + jF[7]) : nF[YF(jF[190]) + YF(jF[191]) + YF(jF[192]) + jF[7]],
+         Vc = nF === jF[96] ? FF[YF(jF[68])][YF(jF[173]) + YF(jF[174]) + YF(jF[175]) + YF(jF[176])](cF, YF(jF[193]) + YF(jF[194]) + YF(jF[195])) : nF[YF(jF[193]) + YF(jF[194]) + YF(jF[195])],
+         tc = nF === jF[96] ? FF[YF(jF[68])][YF(jF[196]) + YF(jF[197]) + YF(jF[198])](cF, YF(jF[199]) + YF(jF[200]) + jF[201]) : nF[YF(jF[199]) + YF(jF[200]) + jF[201]],
+         Rc = (zc || IF[YF(310) + YF(311)] < function(...FF) {
```

#### 1925. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14692-L14698` → after: `L15375-L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15375-L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15375-L15382) · [Before (L14692-L14698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14692-L14698)

```diff
-           return ns = [ss, ds], new jj(ts(743), ts(Ms[375]) + ts(Ms[376]), ts(Ms[377]) + ts(Ms[378]))[ts(Ms[379]) + ts(Ms[380])]
-         }(ss[Ms[2]], ss[Ms[0]], as, gs)) && !ss[Ms[4]][ds(Ms[372]) + ds(Ms[373]) + Ms[186]] && !es && Es[ds(Ms[188]) + ds(Ms[189]) + Ms[187]] > Ms[2],
-         Lj = ss[Ms[4]][ds(Ms[190]) + Ms[58]] && !Vs && !Yj && !ss[Ms[38]][ds(Ms[193]) + Ms[58]] && Es[ds(Ms[188]) + ds(Ms[189]) + Ms[187]] > Ms[2] && !Ds,
-         Vj = ss[Ms[4]][ds(Ms[190]) + Ms[58]] && !ss[Ms[38]][ds(Ms[208]) + ds(Ms[209]) + ds(Ms[210]) + ds(Ms[211])],
-         Fj = (Ms[2], cs[Ms[58]])(Ej, Ys),
-         ij = Vj && ss[Ms[38]][ds(Ms[203]) + ds(Ms[204]) + ds(Ms[205]) + ds(Ms[206]) + Ms[202]] < Ms[54];
-       if (ss[Ms[6]] = Ms[84], Fj && (ij || ss[Ms[4]][ds(354) + ds(355)])) {
+           return ZF = [FF, cF], WF(NF(667), NF(jF[370]) + NF(jF[371]), NF(jF[372]) + NF(jF[373]))[NF(jF[374]) + NF(jF[375])]
+         }(FF, cF, mF, yF)) && !KF[YF(jF[367]) + YF(jF[368]) + jF[162]] && !lF && VF[YF(jF[203]) + YF(jF[204]) + jF[202]] > jF[2],
+         pc = KF[YF(jF[205]) + jF[29]] && !RF && !Yc && !IF[YF(jF[224]) + jF[29]] && VF[YF(jF[203]) + YF(jF[204]) + jF[202]] > jF[2] && !kc,
+         fc = KF[YF(jF[205]) + jF[29]] && !IF[YF(318) + YF(319) + YF(jF[365])],
+         Mc = (jF[2], DF[jF[19]])(Jc, SF),
+         ec = fc && IF[YF(jF[229]) + YF(jF[230]) + YF(jF[231]) + jF[228]] < jF[88];
+       let Dc = jF[51];
+       if (Mc && (ec || KF[YF(324) + YF(325)])) {
```

#### 1926. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14700-L14702` → after: `L15384-L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15384-L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15384-L15386) · [Before (L14700-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14700-L14702)

```diff
-           for (Gj(ss[Ms[12]] = Ms[0], ss[-Ms[57]] = 'DS&CRFQpEcfHLJjVNXrB7?(;lgu#my54tG<9w|I2_ho>va{,e`3TP".zn~WO*Kq60Zks:$b)^!}1MU8d%/iAYx+=[@]', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[191]] = ss[Ms[38]].length, ss[Ms[9]] = [], ss[Ms[49]] = Ms[2], ss[-Ms[93]] = Ms[2], ss[Ms[ … [truncated]
-             if (ss[Ms[153]] = ss[-Ms[57]].indexOf(ss[Ms[38]][ss[-Ms[192]]]), ss[Ms[153]] !== -Ms[0])
-               if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[153]];
+           for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = 'YI=!.x9>y?p%{+jwzA,RBb#LHT6V51k`8Z<sU~0O/|mvQ&4fS^Moe"Ctc(Xq2EPD]aJ@rghn:;N7W3)[dG$li_F}K*u', FF[jF[13]] = "" + (FF[jF[2]] || ""), FF[jF[4]] = FF[jF[13]].length, FF[jF[19]] = [], FF[jF[7]] = jF[2], FF[jF[206]] = jF[2], FF[jF[29]] … [truncated]
+             if (FF[jF[37]] = FF[jF[0]].indexOf(FF[jF[13]][FF[-jF[62]]]), FF[jF[37]] !== -jF[0])
+               if (FF[jF[29]] < jF[2]) FF[jF[29]] = FF[jF[37]];
```

#### 1927. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14704` → after: `L15388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15388) · [Before (L14704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14704)

```diff
-                 Gj(ss[Ms[58]] += ss[Ms[153]] * Ms[30], ss[Ms[49]] |= ss[Ms[58]] << ss[-Ms[93]], ss[-Ms[93]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                 uc(FF[jF[29]] += FF[jF[37]] * jF[30], FF[jF[7]] |= FF[jF[29]] << FF[jF[206]], FF[jF[206]] += (FF[jF[29]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1928. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14706-L14709` → after: `L15390-L15393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15390-L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15390-L15393) · [Before (L14706-L14709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14706-L14709)

```diff
-                   Gj(ss[Ms[9]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[-Ms[93]] -= Ms[10])
-                 } while (ss[-Ms[93]] > Ms[6]);
-                 ss[Ms[58]] = -Ms[0]
-               } return ss[Ms[58]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[49]] | ss[Ms[58]] << ss[-Ms[93]]) & Ms[11]), hs(ss[Ms[9]])
+                   uc(FF[jF[19]].push(FF[jF[7]] & jF[10]), FF[jF[7]] >>= jF[3], FF[jF[206]] -= jF[3])
+                 } while (FF[jF[206]] > jF[23]);
+                 FF[jF[29]] = -jF[0]
+               } return FF[jF[29]] > -jF[0] && FF[jF[19]].push((FF[jF[7]] | FF[jF[29]] << FF[jF[206]]) & jF[10]), wF(FF[jF[19]])
```

#### 1929. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14713` → after: `L15397-L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15397-L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15397-L15526) · [Before (L14713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14713)

```diff
-           return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = Aj(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+           return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = FI(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
+         }
+ 
+         function II(...FF) {
+           FF[jF[11]] = jF[2],
+             function(...FF) {
+               function cF(...FF) {
+                 for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = [], FF[jF[207]] = jF[2], FF[jF[4]] = FF[jF[2]].length, FF[jF[19]] = jF[17], FF[jF[208]] = jF[17]); FF[jF[207]] < FF[jF[4]];) uc(FF[jF[19]] = FF[jF[2]].charCodeAt(FF[jF[207]]++), FF[jF[19]] >= jF[104] && FF[jF[19]] <= jF[105 … [truncated]
+                 return FF[jF[36]]
+               }
+ 
+               function IF(...FF) {
+                 if (FF[jF[11]] = jF[0], FF[jF[2]] >= jF[104] && FF[jF[2]] <= jF[109]) {
+                   function cF(FF) {
+                     var cF, IF, KF, sF, AF, uF, iF;
+                     for (uc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = jF[2], AF = jF[2], uF = -jF[0]), iF = jF[2]; iF < IF; iF++) {
+ ... (114 more added lines; see GitHub link above)
```

#### 1930. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14715` → after: `L15528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15528) · [Before (L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14715)

```diff
-         Gj(ss[Ms[38]][ds(Ms[193]) + Ms[58]] = !ss[Ms[38]][ds(Ms[193]) + Ms[58]], ss[Ms[6]] = ss[Ms[38]][ds(Ms[193]) + Ms[58]] && Xj && ss[Ms[4]][zj(356) + zj(357)])
+         cI(326) in gF && II(), uc(IF[cI(jF[222]) + jF[29]] = !IF[cI(jF[222]) + jF[29]], Dc = IF[cI(jF[222]) + jF[29]] && zc && KF[cI(343) + cI(344)])
```

#### 1931. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14717-L14734` → after: `L15530-L15533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15530-L15533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15530-L15533) · [Before (L14717-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14717-L14734)

```diff
-         ds(358) in sj && (module.exports = async (ss = (...ss) => {
-           throw ss[Ms[12]] = Ms[2], new Error(function(...ss) {
-             if (ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16]) return As[ss[Ms[2]]] = function(...ss) {
-               for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[195]] = 'uteHoiED5R+Tn.a>)*dv2hU?X0{[|!CZ~BO,6g`G$/3:MSyPc8"^w]zQ;#xAk49qWF(&bs<YpfIJVKlL=7@N%}m1jr_', ss[Ms[38]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[38]].length, ss[Ms[37]] = [], ss[Ms[31]] = Ms[2], ss[-Ms[194]] = Ms[2], ss … [truncated]
-                 if (ss[-Ms[43]] = ss[Ms[195]].indexOf(ss[Ms[38]][ss[Ms[10]]]), ss[-Ms[43]] !== -Ms[0])
-                   if (ss[-Ms[106]] < Ms[2]) ss[-Ms[106]] = ss[-Ms[43]];
-                   else {
-                     Gj(ss[-Ms[106]] += ss[-Ms[43]] * Ms[30], ss[Ms[31]] |= ss[-Ms[106]] << ss[-Ms[194]], ss[-Ms[194]] += (ss[-Ms[106]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                     do {
-                       Gj(ss[Ms[37]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[-Ms[194]] -= Ms[10])
-                     } while (ss[-Ms[194]] > Ms[6]);
-                     ss[-Ms[106]] = -Ms[0]
-                   } ss[-Ms[106]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[31]] | ss[-Ms[106]] << ss[-Ms[194]]) & Ms[11]);
-               return hs(ss[Ms[37]])
-             }(zs[ss[Ms[2]]]);
-             return As[ss[Ms[2]]]
- ... (2 more removed lines; see GitHub link above)
+         function KI(...FF) {
+           FF[jF[11]] = jF[2]
+         }
+         if (YF(345) + jF[19] in gF && KI(), !Mc) {
```

#### 1932. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14736-L14753` → after: `L15535-L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15535-L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15535-L15547) · [Before (L14736-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14736-L14753)

```diff
-             return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = function(...ss) {
-               for (Gj(ss[Ms[12]] = Ms[0], ss[-Ms[196]] = '81u@()]v._AF~+i?jbzKfm,I^st6x[NB>:R4Php2={k/<Sl0ZJWdM;&C7`r"9nTc!oeVL|EOy#Dg}qH*a$YQUGX5w%3', ss[Ms[63]] = "" + (ss[Ms[2]] || ""), ss[Ms[4]] = ss[Ms[63]].length, ss[Ms[37]] = [], ss[Ms[49]] = Ms[2], ss[Ms[22]] = Ms[2], ss[ … [truncated]
-                 if (ss[Ms[197]] = ss[-Ms[196]].indexOf(ss[Ms[63]][ss[Ms[27]]]), ss[Ms[197]] !== -Ms[0])
-                   if (ss[Ms[58]] < Ms[2]) ss[Ms[58]] = ss[Ms[197]];
-                   else {
-                     Gj(ss[Ms[58]] += ss[Ms[197]] * Ms[30], ss[Ms[49]] |= ss[Ms[58]] << ss[Ms[22]], ss[Ms[22]] += (ss[Ms[58]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                     do {
-                       Gj(ss[Ms[37]].push(ss[Ms[49]] & Ms[11]), ss[Ms[49]] >>= Ms[10], ss[Ms[22]] -= Ms[10])
-                     } while (ss[Ms[22]] > Ms[6]);
-                     ss[Ms[58]] = -Ms[0]
-                   } ss[Ms[58]] > -Ms[0] && ss[Ms[37]].push((ss[Ms[49]] | ss[Ms[58]] << ss[Ms[22]]) & Ms[11]);
-               return hs(ss[Ms[37]])
-             }(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
-           }
-           const xs = new Set(process.argv.slice(Ms[38]));
-           if (!xs.has(ds(360))) {
- ... (2 more removed lines; see GitHub link above)
+             uc(FF[jF[11]] = jF[2], FF[jF[223]] = function(...FF) {
+               for (uc(FF[jF[11]] = jF[0], FF[jF[0]] = FF[jF[2]].length, FF[jF[13]] = [], FF[jF[27]] = jF[2], FF[jF[9]] = jF[2], FF[jF[2]].sort(((FF, cF) => FF - cF))), FF[jF[7]] = jF[2]; FF[jF[7]] < FF[jF[0]]; FF[jF[7]]++)
+                 if (!(FF[jF[7]] > jF[2] && FF[jF[2]][FF[jF[7]]] === FF[jF[2]][FF[jF[7]] - jF[0]]))
+                   for (uc(FF[jF[27]] = FF[jF[7]] + jF[0], FF[jF[9]] = FF[jF[0]] - jF[0]); FF[jF[27]] < FF[jF[9]];)
+                     if (FF[jF[2]][FF[jF[7]]] + FF[jF[2]][FF[jF[27]]] + FF[jF[2]][FF[jF[9]]] < jF[2]) FF[jF[27]]++;
+                     else if (FF[jF[2]][FF[jF[7]]] + FF[jF[2]][FF[jF[27]]] + FF[jF[2]][FF[jF[9]]] > jF[2]) FF[jF[9]]--;
+               else {
+                 for (FF[jF[13]].push([FF[jF[2]][FF[jF[7]]], FF[jF[2]][FF[jF[27]]], FF[jF[2]][FF[jF[9]]]]); FF[jF[27]] < FF[jF[9]] && FF[jF[2]][FF[jF[27]]] === FF[jF[2]][FF[jF[27]] + jF[0]];) FF[jF[27]]++;
+                 for (; FF[jF[27]] < FF[jF[9]] && FF[jF[2]][FF[jF[9]]] === FF[jF[2]][FF[jF[9]] - jF[0]];) FF[jF[9]]--;
+                 uc(FF[jF[27]]++, FF[jF[9]]--)
+               }
+               return FF[jF[13]]
+             }, console.log(FF[jF[223]]))
```

#### 1933. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14755-L14771` → after: `L15549-L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15549-L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15549-L15550) · [Before (L14755-L14771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14755-L14771)

```diff
-           return await (async () => void 0 === await ss() ? function(...ss) {
-             if (ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16]) return As[ss[Ms[2]]] = function(...ss) {
-               for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = 'xHmfgDGio(Tq<^8R[a)/~S:&K*"3,C5_j$t%@h=7|!Y4vFVZ.Ad6BunOM}#Us0`XwJPce?{lr>2Q;IW1N]zbpyk9EL+', ss[-Ms[133]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[-Ms[133]].length, ss[Ms[9]] = [], ss[Ms[191]] = Ms[2], ss[-Ms[198]] = Ms[2] … [truncated]
-                 if (ss[-Ms[199]] = ss[Ms[28]].indexOf(ss[-Ms[133]][ss[Ms[27]]]), ss[-Ms[199]] !== -Ms[0])
-                   if (ss[-Ms[153]] < Ms[2]) ss[-Ms[153]] = ss[-Ms[199]];
-                   else {
-                     Gj(ss[-Ms[153]] += ss[-Ms[199]] * Ms[30], ss[Ms[191]] |= ss[-Ms[153]] << ss[-Ms[198]], ss[-Ms[198]] += (ss[-Ms[153]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
-                     do {
-                       Gj(ss[Ms[9]].push(ss[Ms[191]] & Ms[11]), ss[Ms[191]] >>= Ms[10], ss[-Ms[198]] -= Ms[10])
-                     } while (ss[-Ms[198]] > Ms[6]);
-                     ss[-Ms[153]] = -Ms[0]
-                   } ss[-Ms[153]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[191]] | ss[-Ms[153]] << ss[-Ms[198]]) & Ms[11]);
-               return hs(ss[Ms[9]])
-             }(zs[ss[Ms[2]]]);
-             return As[ss[Ms[2]]]
-           }(363) + "l)" : "")(), Ms[172]
- ... (1 more removed lines; see GitHub link above)
+           YF(346) + "O" in gF && sI(), IF[YF(jF[224]) + jF[29]] = jF[51]
+         }
```

#### 1934. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14775-L14777` → after: `L15554-L15556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15554-L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15554-L15556) · [Before (L14775-L14777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14775-L14777)

```diff
-           for (Gj(ss[Ms[12]] = Ms[0], ss[Ms[28]] = '!HPs(8}/r7X;6I_O+Sw1nG|MAceDfg3[@&4>$j^NiC.p{x2y]q~ut?vl"Woa9KL*#dQmbFk<z,YJR5B:UZ=%EVh)0T`', ss[-Ms[46]] = "" + (ss[Ms[2]] || ""), ss[Ms[13]] = ss[-Ms[46]].length, ss[-Ms[201]] = [], ss[Ms[31]] = Ms[2], ss[Ms[59]] = Ms[2], ss[- … [truncated]
-             if (ss[Ms[5]] = ss[Ms[28]].indexOf(ss[-Ms[46]][ss[Ms[128]]]), ss[Ms[5]] !== -Ms[0])
-               if (ss[-Ms[32]] < Ms[2]) ss[-Ms[32]] = ss[Ms[5]];
+           for (uc(FF[jF[11]] = jF[0], FF[jF[36]] = 'HGU<)|Z;ws_Y^%/u(pWdx9h@=v7.[LFAPr05{XJ#*E8+I~?>lk",eaR:!62BfC31KSzny}4ibqo&]c`ODMTmtgNQVj$', FF[-jF[79]] = "" + (FF[jF[2]] || ""), FF[jF[226]] = FF[-jF[79]].length, FF[-jF[225]] = [], FF[jF[43]] = jF[2], FF[jF[8]] = jF[2], FF[j … [truncated]
+             if (FF[jF[227]] = FF[jF[36]].indexOf(FF[-jF[79]][FF[jF[3]]]), FF[jF[227]] !== -jF[0])
+               if (FF[jF[23]] < jF[2]) FF[jF[23]] = FF[jF[227]];
```

#### 1935. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14779` → after: `L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15558) · [Before (L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14779)

```diff
-                 Gj(ss[-Ms[32]] += ss[Ms[5]] * Ms[30], ss[Ms[31]] |= ss[-Ms[32]] << ss[Ms[59]], ss[Ms[59]] += (ss[-Ms[32]] & Ms[33]) > Ms[34] ? Ms[35] : Ms[36]);
+                 uc(FF[jF[23]] += FF[jF[227]] * jF[30], FF[jF[43]] |= FF[jF[23]] << FF[jF[8]], FF[jF[8]] += (FF[jF[23]] & jF[31]) > jF[32] ? jF[33] : jF[34]);
```

#### 1936. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14781-L14784` → after: `L15560-L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15560-L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15560-L15563) · [Before (L14781-L14784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14781-L14784)

```diff
-                   Gj(ss[-Ms[201]].push(ss[Ms[31]] & Ms[11]), ss[Ms[31]] >>= Ms[10], ss[Ms[59]] -= Ms[10])
-                 } while (ss[Ms[59]] > Ms[6]);
-                 ss[-Ms[32]] = -Ms[0]
-               } return ss[-Ms[32]] > -Ms[0] && ss[-Ms[201]].push((ss[Ms[31]] | ss[-Ms[32]] << ss[Ms[59]]) & Ms[11]), hs(ss[-Ms[201]])
+                   uc(FF[-jF[225]].push(FF[jF[43]] & jF[10]), FF[jF[43]] >>= jF[3], FF[jF[8]] -= jF[3])
+                 } while (FF[jF[8]] > jF[23]);
+                 FF[jF[23]] = -jF[0]
+               } return FF[jF[23]] > -jF[0] && FF[-jF[225]].push((FF[jF[43]] | FF[jF[23]] << FF[jF[8]]) & jF[10]), wF(FF[-jF[225]])
```

#### 1937. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14788` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15567) · [Before (L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14788)

```diff
-           return ss[Ms[12]] = Ms[0], typeof As[ss[Ms[2]]] === Ms[16] ? As[ss[Ms[2]]] = aj(zs[ss[Ms[2]]]) : As[ss[Ms[2]]]
+           return FF[jF[11]] = jF[0], typeof dF[FF[jF[2]]] === jF[16] ? dF[FF[jF[2]]] = AI(XF[FF[jF[2]]]) : dF[FF[jF[2]]]
```

#### 1938. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14790` → after: `L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L15569) · [Before (L14790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L14790)

```diff
-         ss[Ms[38]][lj(364) + lj(365) + lj(366) + Ms[202]] = Ms[2]
+         IF[uI(347) + uI(348) + uI(349) + uI(350) + jF[228]] = jF[2]
```
