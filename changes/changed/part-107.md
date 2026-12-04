# Changed — Bundle Modifications Report (Part 107 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `107 / 235` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 106](part-106.md) · [Part 108 →](part-108.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (1123 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1075. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7363-L7372` → after: `L7363-L7372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7363-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7363-L7372) · [Before (L7363-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7363-L7372)

```diff
-           cF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = GF.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.RIF(0));
-           const KF = GF.l.vY[0],
-             sF = GF.l.vY[1],
-             AF = GF.l.vY[2],
-             uF = GF.l.Quaternion[0],
-             iF = GF.l.Matrix[0],
-             bF = GF.l.Matrix[1],
-             oF = GF.l.Matrix[2],
-             rF = GF.l.Matrix[3];
-           return FF.subtractToRef(this.position, KF), GF.e.TranslationToRef(KF.x, KF.y, KF.z, iF), GF.e.TranslationToRef(-KF.x, -KF.y, -KF.z, bF), GF.e.RotationAxisToRef(cF, IF, oF), bF.multiplyToRef(oF, rF), rF.multiplyToRef(iF, rF), rF.decompose(sF, uF, AF), this.position.addIn … [truncated]
+           Ms.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Xs.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.lqs(0));
+           const Ps = Xs.i.uB[0],
+             as = Xs.i.uB[1],
+             Ys = Xs.i.uB[2],
+             bs = Xs.i.Quaternion[0],
+             gs = Xs.i.Matrix[0],
+             vs = Xs.i.Matrix[1],
+             Fs = Xs.i.Matrix[2],
+             zs = Xs.i.Matrix[3];
+           return ss.subtractToRef(this.position, Ps), Xs.c.TranslationToRef(Ps.x, Ps.y, Ps.z, gs), Xs.c.TranslationToRef(-Ps.x, -Ps.y, -Ps.z, vs), Xs.c.RotationAxisToRef(Ms, qs, Fs), vs.multiplyToRef(Fs, zs), zs.multiplyToRef(gs, zs), zs.decompose(as, bs, Ys), this.position.addIn … [truncated]
```

#### 1076. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7385-L7387` → after: `L7385-L7387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7385-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7385-L7387) · [Before (L7385-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7385-L7387)

```diff
-           this.rotationQuaternion ? KF = this.rotationQuaternion : (KF = GF.l.Quaternion[1], GF.h.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, KF));
-           const sF = GF.l.Quaternion[0];
-           return GF.h.RotationYawPitchRollToRef(cF, FF, IF, sF), KF.multiplyInPlace(sF), this.rotationQuaternion || KF.toEulerAnglesToRef(this.rotation), this
+           this.rotationQuaternion ? Ps = this.rotationQuaternion : (Ps = Xs.i.Quaternion[1], Xs.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Ps));
+           const as = Xs.i.Quaternion[0];
+           return Xs.f.RotationYawPitchRollToRef(Ms, ss, qs, as), Ps.multiplyInPlace(as), this.rotationQuaternion || Ps.toEulerAnglesToRef(this.rotation), this
```

#### 1077. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7399` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7399) · [Before (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7399)

```diff
-           const KF = this.vN().getRenderId();
+           const Ps = this.kN().getRenderId();
```

#### 1078. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7401-L7403` → after: `L7401-L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7401-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7401-L7403) · [Before (L7401-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7401-L7403)

```diff
-           IF = IF || this.vN().activeCamera, this._updateCache();
-           const sF = this._cache;
-           sF.pivotMatrixUpdated = !1, sF.billboardMode = this.billboardMode, sF.infiniteDistance = this.infiniteDistance, sF.parent = this._parentNode, this._currentRenderId = KF, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty  … [truncated]
+           qs = qs || this.kN().activeCamera, this._updateCache();
+           const as = this._cache;
+           as.pivotMatrixUpdated = !1, as.billboardMode = this.billboardMode, as.infiniteDistance = this.infiniteDistance, as.parent = this._parentNode, this._currentRenderId = Ps, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty  … [truncated]
```

#### 1079. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7409` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7409) · [Before (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7409)

```diff
-             bF = FF._TmpTranslation, bF.gIF(this._position.x + cF[12], this._position.y + cF[13], this._position.z + cF[14])
+             vs = ss._TmpTranslation, vs.BPs(this._position.x + Ms[12], this._position.y + Ms[13], this._position.z + Ms[14])
```

#### 1080. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7411` → after: `L7411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7411) · [Before (L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7411)

```diff
-           if (uF.gIF(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
+           if (bs.BPs(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
```

#### 1081. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7413` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7413) · [Before (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7413)

```diff
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(GF.h.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.gIF(0, 0, 0))
+               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Xs.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.BPs(0, 0, 0))
```

#### 1082. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7415` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7415) · [Before (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7415)

```diff
-           } else iF = FF._TmpRotation, GF.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, iF);
+           } else gs = ss._TmpRotation, Xs.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, gs);
```

#### 1083. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7417-L7421` → after: `L7417-L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7417-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7417-L7421) · [Before (L7417-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7417-L7421)

```diff
-             const FF = GF.l.Matrix[1];
-             GF.e.ScalingToRef(uF.x, uF.y, uF.z, FF);
-             const cF = GF.l.Matrix[0];
-             iF.toRotationMatrix(cF), this._pivotMatrix.multiplyToRef(FF, GF.l.Matrix[4]), GF.l.Matrix[4].multiplyToRef(cF, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else GF.e.ComposeToRef(uF, iF, bF, this._localMatrix);
+             const ss = Xs.i.Matrix[1];
+             Xs.c.ScalingToRef(bs.x, bs.y, bs.z, ss);
+             const Ms = Xs.i.Matrix[0];
+             gs.toRotationMatrix(Ms), this._pivotMatrix.multiplyToRef(ss, Xs.i.Matrix[4]), Xs.i.Matrix[4].multiplyToRef(Ms, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
+           } else Xs.c.ComposeToRef(bs, gs, vs, this._localMatrix);
```

#### 1084. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7426-L7431` → after: `L7426-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7426-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7426-L7431) · [Before (L7426-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7426-L7431)

```diff
-                 FF.getSkeleton().prepare(), FF.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), GF.l.Matrix[7])
-               } else GF.l.Matrix[7].vy(AF.getWorldMatrix());
-               const cF = GF.l.vY[5],
-                 IF = GF.l.vY[6],
-                 KF = GF.l.Quaternion[0];
-               GF.l.Matrix[7].decompose(IF, KF, cF), GF.e.ScalingToRef(IF.x, IF.y, IF.z, GF.l.Matrix[7]), GF.l.Matrix[7].setTranslation(cF), FF.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(KF, cF), this._localMatrix.setTranslation(cF)), this._local … [truncated]
+                 ss.getSkeleton().prepare(), ss.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Xs.i.Matrix[7])
+               } else Xs.i.Matrix[7].uL(Ys.getWorldMatrix());
+               const Ms = Xs.i.uB[5],
+                 qs = Xs.i.uB[6],
+                 Ps = Xs.i.Quaternion[0];
+               Xs.i.Matrix[7].decompose(qs, Ps, Ms), Xs.c.ScalingToRef(qs.x, qs.y, qs.z, Xs.i.Matrix[7]), Xs.i.Matrix[7].setTranslation(Ms), ss.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Ps, Ms), this._localMatrix.setTranslation(Ms)), this._local … [truncated]
```

#### 1085. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7434` → after: `L7434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7434) · [Before (L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7434)

```diff
-               FF.getSkeleton().prepare(), this._localMatrix.multiplyToRef(FF.getFinalMatrix(), GF.l.Matrix[6]), GF.l.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
+               ss.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ss.getFinalMatrix(), Xs.i.Matrix[6]), Xs.i.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
```

#### 1086. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7437` → after: `L7437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7437) · [Before (L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7437)

```diff
-           } else this._worldMatrix.vy(this._localMatrix);
+           } else this._worldMatrix.uL(this._localMatrix);
```

#### 1087. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7439-L7440` → after: `L7439-L7440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7439-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7439-L7440) · [Before (L7439-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7439-L7440)

```diff
-             if (sF.useBillboardPosition) {
-               const cF = GF.l.vY[0];
+             if (as.useBillboardPosition) {
+               const Ms = Xs.i.uB[0];
```

#### 1088. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7443-L7453` → after: `L7443-L7453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7443-L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7443-L7453) · [Before (L7443-L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7443-L7453)

```diff
-               this._worldMatrix.invertToRef(GF.l.Matrix[1]);
-               const sF = GF.l.vY[1];
-               GF.o.TransformCoordinatesToRef(KF, GF.l.Matrix[1], sF), sF.normalize();
-               const AF = -Math.atan2(sF.z, sF.x) + Math.PI / 2,
-                 uF = Math.sqrt(sF.x * sF.x + sF.z * sF.z),
-                 iF = -Math.atan2(sF.y, uF);
-               if (GF.h.RotationYawPitchRollToRef(AF, iF, 0, GF.l.Quaternion[0]), (this.billboardMode & FF.BILLBOARDMODE_ALL) !== FF.BILLBOARDMODE_ALL) {
-                 const cF = GF.l.vY[1];
-                 GF.l.Quaternion[0].toEulerAnglesToRef(cF), (this.billboardMode & FF.BILLBOARDMODE_X) !== FF.BILLBOARDMODE_X && (cF.x = 0), (this.billboardMode & FF.BILLBOARDMODE_Y) !== FF.BILLBOARDMODE_Y && (cF.y = 0), (this.billboardMode & FF.BILLBOARDMODE_Z) !== FF.BILLBOARDMOD … [truncated]
-               } else GF.e.FromQuaternionToRef(GF.l.Quaternion[0], GF.l.Matrix[0]);
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(GF.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(GF.l.vY[0])
+               this._worldMatrix.invertToRef(Xs.i.Matrix[1]);
+               const as = Xs.i.uB[1];
+               Xs.l.TransformCoordinatesToRef(Ps, Xs.i.Matrix[1], as), as.normalize();
+               const Ys = -Math.atan2(as.z, as.x) + Math.PI / 2,
+                 bs = Math.sqrt(as.x * as.x + as.z * as.z),
+                 gs = -Math.atan2(as.y, bs);
+               if (Xs.f.RotationYawPitchRollToRef(Ys, gs, 0, Xs.i.Quaternion[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
+                 const Ms = Xs.i.uB[1];
+                 Xs.i.Quaternion[0].toEulerAnglesToRef(Ms), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Ms.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Ms.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMOD … [truncated]
+               } else Xs.c.FromQuaternionToRef(Xs.i.Quaternion[0], Xs.i.Matrix[0]);
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Xs.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Xs.i.uB[0])
```

#### 1089. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7455-L7461` → after: `L7455-L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7455-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7455-L7461) · [Before (L7455-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7455-L7461)

```diff
-               const cF = GF.l.vY[0];
-               this._worldMatrix.getTranslationToRef(cF), GF.l.Matrix[1].vy(IF.getViewMatrix());
-               const KF = this.vN().useRightHandedSystem;
-               if (KF && GF.l.Matrix[1].multiplyToRef(FF._TmpRHRestore, GF.l.Matrix[1]), GF.l.Matrix[1].setTranslationFromFloats(0, 0, 0), GF.l.Matrix[1].invertToRef(GF.l.Matrix[0]), (this.billboardMode & FF.BILLBOARDMODE_ALL) !== FF.BILLBOARDMODE_ALL) {
-                 GF.l.Matrix[0].decompose(void 0, GF.l.Quaternion[0], void 0);
-                 const cF = GF.l.vY[1];
-                 GF.l.Quaternion[0].toEulerAnglesToRef(cF), (this.billboardMode & FF.BILLBOARDMODE_X) !== FF.BILLBOARDMODE_X && (cF.x = 0), (this.billboardMode & FF.BILLBOARDMODE_Y) !== FF.BILLBOARDMODE_Y && (cF.y = 0), (this.billboardMode & FF.BILLBOARDMODE_Z) !== FF.BILLBOARDMOD … [truncated]
+               const Ms = Xs.i.uB[0];
+               this._worldMatrix.getTranslationToRef(Ms), Xs.i.Matrix[1].uL(qs.getViewMatrix());
+               const Ps = this.kN().useRightHandedSystem;
+               if (Ps && Xs.i.Matrix[1].multiplyToRef(ss._TmpRHRestore, Xs.i.Matrix[1]), Xs.i.Matrix[1].setTranslationFromFloats(0, 0, 0), Xs.i.Matrix[1].invertToRef(Xs.i.Matrix[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
+                 Xs.i.Matrix[0].decompose(void 0, Xs.i.Quaternion[0], void 0);
+                 const Ms = Xs.i.uB[1];
+                 Xs.i.Quaternion[0].toEulerAnglesToRef(Ms), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Ms.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Ms.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMOD … [truncated]
```

#### 1090. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7463-L7464` → after: `L7463-L7464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7463-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7463-L7464) · [Before (L7463-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7463-L7464)

```diff
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(GF.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(GF.l.vY[0])
-             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : AF && AF._nonUniformScaling ? this._updateNonUniformScalingState(AF._nonUniformScaling) : this._up … [truncated]
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Xs.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Xs.i.uB[0])
+             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Ys && Ys._nonUniformScaling ? this._updateNonUniformScalingState(Ys._nonUniformScaling) : this._up … [truncated]
```

#### 1091. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7474` → after: `L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7474) · [Before (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7474)

```diff
-                 const FF = GF.l.Matrix[0];
+                 const ss = Xs.i.Matrix[0];
```

#### 1092. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7476-L7477` → after: `L7476-L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7476-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7476-L7477) · [Before (L7476-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7476-L7477)

```diff
-                 const cF = GF.l.Quaternion[0];
-                 FF.decompose(IF.HG, cF, IF.position), IF.rotationQuaternion ? IF.rotationQuaternion.vy(cF) : cF.toEulerAnglesToRef(IF.rotation)
+                 const Ms = Xs.i.Quaternion[0];
+                 ss.decompose(qs.oX, Ms, qs.position), qs.rotationQuaternion ? qs.rotationQuaternion.uL(Ms) : Ms.toEulerAnglesToRef(qs.rotation)
```

#### 1093. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7481` → after: `L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7481) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7481)

```diff
-           this.HG.gIF(1, 1, 1), this.position.gIF(0, 0, 0), this.rotation.gIF(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = GF.h.Identity()), this._worldMatrix = GF.e.Identity()
+           this.oX.BPs(1, 1, 1), this.position.BPs(0, 0, 0), this.rotation.BPs(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Xs.f.Identity()), this._worldMatrix = Xs.c.Identity()
```

#### 1094. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7492) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7492)

```diff
-           return FF || (FF = this.vN().activeCamera), GF.o.TransformCoordinates(this.getAbsolutePosition(), FF.getViewMatrix())
+           return ss || (ss = this.kN().activeCamera), Xs.l.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
```

#### 1095. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7496` → after: `L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7496) · [Before (L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7496)

```diff
-           return FF || (FF = this.vN().activeCamera), this.getAbsolutePosition().subtract(FF.globalPosition).length()
+           return ss || (ss = this.kN().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
```

#### 1096. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7499-L7500` → after: `L7499-L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7499-L7500) · [Before (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7499-L7500)

```diff
-           const sF = oF.b.Clone((() => new FF(cF, this.vN())), this);
-           if (sF.name = cF, sF.id = cF, IF && (sF.parent = IF), !KF) {
+           const as = Fs.e.Clone((() => new ss(Ms, this.kN())), this);
+           if (as.name = Ms, as.id = Ms, qs && (as.parent = qs), !Ps) {
```

#### 1097. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7504` → after: `L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7504) · [Before (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7504)

```diff
-               KF.clone && KF.clone(cF + "." + KF.name, sF)
+               Ps.clone && Ps.clone(Ms + "." + Ps.name, as)
```

#### 1098. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7507` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7507) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7507)

```diff
-           return sF
+           return as
```

#### 1099. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7510-L7511` → after: `L7510-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7510-L7511) · [Before (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7510-L7511)

```diff
-           const cF = oF.b.Serialize(this, FF);
-           return cF.type = this.getClassName(), cF.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(cF), cF.localMatrix = this.getPivotMatrix().fuF(), cF.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (cF.mw = !0), oF.b.AppendSerializedAnimation … [truncated]
+           const Ms = Fs.e.Serialize(this, ss);
+           return Ms.type = this.getClassName(), Ms.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Ms), Ms.localMatrix = this.getPivotMatrix().mbs(), Ms.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Ms.oV = !0), Fs.e.AppendSerializedAnimation … [truncated]
```

#### 1100. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7519` → after: `L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7519) · [Before (L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7519)

```diff
-           if (this.vN().stopAnimation(this), this.vN().removeTransformNode(this), this._parentContainer) {
+           if (this.kN().stopAnimation(this), this.kN().removeTransformNode(this), this._parentContainer) {
```

#### 1101. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7534-L7535` → after: `L7534-L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7534-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7534-L7535) · [Before (L7534-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7534-L7535)

```diff
-             sF = null;
-           cF && (this.rotationQuaternion ? (sF = this.rotationQuaternion.clone(), this.rotationQuaternion.gIF(0, 0, 0, 1)) : this.rotation && (KF = this.rotation.clone(), this.rotation.gIF(0, 0, 0)));
+             as = null;
+           Ms && (this.rotationQuaternion ? (as = this.rotationQuaternion.clone(), this.rotationQuaternion.BPs(0, 0, 0, 1)) : this.rotation && (Ps = this.rotation.clone(), this.rotation.BPs(0, 0, 0)));
```

#### 1102. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7541` → after: `L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7541) · [Before (L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7541)

```diff
-           return this.HG.scaleInPlace(bF), cF && (this.rotationQuaternion && sF ? this.rotationQuaternion.vy(sF) : this.rotation && KF && this.rotation.vy(KF)), this
+           return this.oX.scaleInPlace(vs), Ms && (this.rotationQuaternion && as ? this.rotationQuaternion.uL(as) : this.rotation && Ps && this.rotation.uL(Ps)), this
```

#### 1103. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7548` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7548) · [Before (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7548)

```diff
-         cF = [(0, bF.I)("position")], IF = [(0, bF.I)("rotation")], KF = [(0, bF.x)("rotationQuaternion")], sF = [(0, bF.I)("HG")], AF = [(0, bF.K)("billboardMode")], uF = [(0, bF.K)()], QF = [(0, bF.K)("infiniteDistance")], YF = [(0, bF.K)()], zF = [(0, bF.K)()], (0, iF.f)(null, … [truncated]
+         Ms = [(0, vs.L)("position")], qs = [(0, vs.L)("rotation")], Ps = [(0, vs.E)("rotationQuaternion")], as = [(0, vs.L)("oX")], Ys = [(0, vs.M)("billboardMode")], bs = [(0, vs.M)()], os = [(0, vs.M)("infiniteDistance")], Bs = [(0, vs.M)()], Os = [(0, vs.M)()], (0, gs.i)(null, … [truncated]
```

#### 1104. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7561` → after: `L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7561) · [Before (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7561)

```diff
-         }, JF, SF), (0, iF.f)(null, null, IF, {
+         }, Ds, ts), (0, gs.i)(null, null, qs, {
```

#### 1105. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7574` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7574) · [Before (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7574)

```diff
-         }, VF, tF), (0, iF.f)(null, null, KF, {
+         }, Gs, Zs), (0, gs.i)(null, null, Ps, {
```

#### 1106. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7587` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7587) · [Before (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7587)

```diff
-         }, RF, pF), (0, iF.f)(null, null, sF, {
+         }, Us, Qs), (0, gs.i)(null, null, as, {
```

#### 1107. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7600` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7600) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7600)

```diff
-         }, fF, MF), (0, iF.f)(null, null, AF, {
+         }, Ws, Es), (0, gs.i)(null, null, Ys, {
```

#### 1108. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7613` → after: `L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7613) · [Before (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7613)

```diff
-         }, eF, DF), (0, iF.f)(null, null, uF, {
+         }, cs, Ss), (0, gs.i)(null, null, bs, {
```

#### 1109. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7626` → after: `L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7626) · [Before (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7626)

```diff
-         }, LF, CF), (0, iF.f)(null, null, QF, {
+         }, ps, Hs), (0, gs.i)(null, null, os, {
```

#### 1110. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7639` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7639) · [Before (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7639)

```diff
-         }, xF, aF), (0, iF.f)(null, null, YF, {
+         }, Ks, ns), (0, gs.i)(null, null, Bs, {
```

#### 1111. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7652` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7652) · [Before (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7652)

```diff
-         }, qF, PF), (0, iF.f)(null, null, zF, {
+         }, Is, ks), (0, gs.i)(null, null, Os, {
```

#### 1112. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7671` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7671) · [Before (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7671)

```diff
-       })(), FF.BILLBOARDMODE_NONE = 0, FF.BILLBOARDMODE_X = 1, FF.BILLBOARDMODE_Y = 2, FF.BILLBOARDMODE_Z = 4, FF.BILLBOARDMODE_ALL = 7, FF.BILLBOARDMODE_USE_POSITION = 128, FF.BillboardUseParentOrientation = !1, FF._TmpRotation = GF.h.Zero(), FF._TmpScaling = GF.o.Zero(), FF._Tm … [truncated]
+       })(), ss.BILLBOARDMODE_NONE = 0, ss.BILLBOARDMODE_X = 1, ss.BILLBOARDMODE_Y = 2, ss.BILLBOARDMODE_Z = 4, ss.BILLBOARDMODE_ALL = 7, ss.BILLBOARDMODE_USE_POSITION = 128, ss.BillboardUseParentOrientation = !1, ss._TmpRotation = Xs.f.Zero(), ss._TmpScaling = Xs.l.Zero(), ss._Tm … [truncated]
```

#### 1113. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7675-L7676` → after: `L7675-L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7675-L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7675-L7676) · [Before (L7675-L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7675-L7676)

```diff
-       const KF = oF.b.Parse((() => new zF(FF.name, cF)), FF, cF, IF);
-       if (FF.localMatrix ? KF.setPreTransformMatrix(GF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && KF.setPivotMatrix(GF.e.FromArray(FF.pivotMatrix)), KF.pR(FF.isEnabled), KF._waitingParsedUniqueId = FF.uniqueId, void 0 !== FF.parentId && (KF._waitingParentId = FF.parentId),  … [truncated]
+       const Ps = Fs.e.Parse((() => new Os(ss.name, Ms)), ss, Ms, qs);
+       if (ss.localMatrix ? Ps.setPreTransformMatrix(Xs.c.FromArray(ss.localMatrix)) : ss.pivotMatrix && Ps.setPivotMatrix(Xs.c.FromArray(ss.pivotMatrix)), Ps.WU(ss.isEnabled), Ps._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (Ps._waitingParentId = ss.parentId),  … [truncated]
```

#### 1114. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7679-L7680` → after: `L7679-L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7679-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7679-L7680) · [Before (L7679-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7679-L7680)

```diff
-             sF = (0, QF.e)("BABYLON.Animation");
-           sF && KF.animations.push(sF.Parse(IF))
+             as = (0, os.b)("BABYLON.Animation");
+           as && Ps.animations.push(as.Parse(qs))
```

#### 1115. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7690` → after: `L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7690) · [Before (L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7690)

```diff
-     }(KF = zF.prototype).P_ ?? (KF.P_ = (0, YF.h)("TransformNode", "P_")), (sF = zF.prototype).applyImpulse ?? (sF.applyImpulse = (0, YF.h)("TransformNode", "applyImpulse")), (AF = zF.prototype).applyAngularImpulse ?? (AF.applyAngularImpulse = (0, YF.h)("TransformNode", "applyAng … [truncated]
+     }(Ps = Os.prototype).j_ ?? (Ps.j_ = (0, Bs.k)("TransformNode", "j_")), (as = Os.prototype).applyImpulse ?? (as.applyImpulse = (0, Bs.k)("TransformNode", "applyImpulse")), (Ys = Os.prototype).applyAngularImpulse ?? (Ys.applyAngularImpulse = (0, Bs.k)("TransformNode", "applyAng … [truncated]
```

#### 1116. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7692` → after: `L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7692) · [Before (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7692)

```diff
-   43872: (FF, cF, IF) => {
+   43950: (ss, Ms, qs) => {
```

#### 1117. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7704` → after: `L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7704) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7704)

```diff
-     function sF() {
+     function as() {
```

#### 1118. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7706` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7706) · [Before (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7706)

```diff
-       return (IF, sF, AF) => {
+       return (qs, as, Ys) => {
```

#### 1119. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7709-L7710` → after: `L7709-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7709-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7709-L7710) · [Before (L7709-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7709-L7710)

```diff
-           KF(IF, sF, AF)
-         }), 0)) : KF(IF, sF, AF)
+           Ps(qs, as, Ys)
+         }), 0)) : Ps(qs, as, Ys)
```

#### 1120. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7714` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7714) · [Before (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7714)

```diff
-     function AF(FF, cF, IF, KF, sF) {
+     function Ys(ss, Ms, qs, Ps, as) {
```

#### 1121. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7721` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7721) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7721)

```diff
-           uF = void 0, sF && sF.aborted ? KF(new Error("Aborted")) : cF(FF, iF, KF), void 0 === uF && (uF = !1)
+           bs = void 0, as && as.aborted ? Ps(new Error("Aborted")) : Ms(ss, gs, Ps), void 0 === bs && (bs = !1)
```

#### 1122. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7734-L7735` → after: `L7734-L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7734-L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7734-L7735) · [Before (L7734-L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7734-L7735)

```diff
-       return await new Promise(((KF, sF) => {
-         AF(FF, cF, KF, sF, IF)
+       return await new Promise(((Ps, as) => {
+         Ys(ss, Ms, Ps, as, qs)
```

#### 1123. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7746-L7748` → after: `L7747-L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7747-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7747-L7748) · [Before (L7746-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7746-L7748)

```diff
-       h: () => bF,
-       k: () => iF,
-       l: () => uF
+       g: () => gs,
+       h: () => bs
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (834 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   43592: (FF, cF, IF) => {
+   43680: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L7-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L8-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L7-L9)

```diff
-       i: () => zF,
-       l: () => oF,
-       o: () => bF
+       f: () => Fs,
+       g: () => vs
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L11-L14)

```diff
-     var KF = IF(43393),
-       sF = IF(41720),
-       AF = IF(43527),
-       uF = IF(43439);
+     var Ps = qs(43445),
+       as = qs(41789),
+       Ys = qs(43604),
+       bs = qs(43502);
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L20)

```diff
-         let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L26)

```diff
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, uF.b)(), FF && FF.vN ? this._engine = FF.vN().gY() : this._engine = FF, this._updatable = IF, this._instanced = iF, this._divisor = oF || 1, this._label = rF, cF instanceof KF.b ? (this._data = null, this._buffer = cF) … [truncated]
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bs.e)(), ss && ss.kN ? this._engine = ss.kN().hB() : this._engine = ss, this._updatable = qs, this._instanced = gs, this._divisor = Fs || 1, this._label = zs, Ms instanceof Ps.e ? (this._data = null, this._buffer = Ms) … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L28)

```diff
-       createVertexBuffer(FF, cF, IF, KF, sF) {
+       createVertexBuffer(ss, Ms, qs, Ps, as) {
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L31-L33` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L31-L33) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L31-L33)

```diff
-         const iF = AF ? cF : cF * Float32Array.BYTES_PER_ELEMENT,
-           oF = KF ? AF ? KF : KF * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
-         return new bF(this._engine, this, FF, this._updatable, !0, oF, void 0 === sF ? this._instanced : sF, iF, IF, void 0, void 0, !0, this._divisor || uF)
+         const gs = Ys ? Ms : Ms * Float32Array.BYTES_PER_ELEMENT,
+           Fs = Ps ? Ys ? Ps : Ps * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new vs(this._engine, this, ss, this._updatable, !0, Fs, void 0 === as ? this._instanced : as, gs, qs, void 0, void 0, !0, this._divisor || bs)
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L56)

```diff
-           sF.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+           as.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L64)

```diff
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, FF, KF ? cF : cF * Float32Array.BYTES_PER_ELEMENT, IF ? IF * this.byteStride : void 0), this._data = 0 === cF && void 0 === IF ? FF : null)
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, Ps ? Ms : Ms * Float32Array.BYTES_PER_ELEMENT, qs ? qs * this.byteStride : void 0), this._data = 0 === Ms && void 0 === qs ? ss : null)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L88)

```diff
-       constructor(FF, cF, IF, KF, sF, uF, GF, kF, QF, YF) {
+       constructor(ss, Ms, qs, Ps, as, bs, Xs, ds, os, Bs) {
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L93)

```diff
-         if (this._isDisposed = !1, this.engine = FF, "object" === typeof KF && null !== KF ? (zF = KF.updatable ?? !1, sF = KF.postponeInternalCreation, uF = KF.stride, GF = KF.instanced, kF = KF.offset, QF = KF.size, YF = KF.type, BF = KF.normalized ?? !1, JF = KF.useBytes ?? !1 … [truncated]
+         if (this._isDisposed = !1, this.engine = ss, "object" === typeof Ps && null !== Ps ? (Os = Ps.updatable ?? !1, as = Ps.postponeInternalCreation, bs = Ps.stride, Xs = Ps.instanced, ds = Ps.offset, os = Ps.size, Bs = Ps.type, is = Ps.normalized ?? !1, Ds = Ps.useBytes ?? !1 … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L97-L98)

```diff
-         const tF = (0, AF.n)(this.type);
-         JF ? (this._size = QF || (uF ? uF / tF : oF(IF)), this.byteStride = uF || this._buffer.byteStride || this._size * tF, this.byteOffset = kF || 0) : (this._size = QF || uF || oF(IF), this.byteStride = uF ? uF * tF : this._buffer.byteStride || this._size * tF, this.byteOffse … [truncated]
+         const Zs = (0, Ys.q)(this.type);
+         Ds ? (this._size = os || (bs ? bs / Zs : Fs(qs)), this.byteStride = bs || this._buffer.byteStride || this._size * Zs, this.byteOffset = ds || 0) : (this._size = os || bs || Fs(qs), this.byteStride = bs ? bs * Zs : this._buffer.byteStride || this._size * Zs, this.byteOffse … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L119)

```diff
-             throw new Error(`Invalid vertex buffer type '${FF}'`)
+             throw new Error(`Invalid vertex buffer type '${ss}'`)
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L139)

```diff
-         return IF ? (0, AF.l)(IF, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, FF, cF) : null
+         return qs ? (0, Ys.m)(qs, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, Ms) : null
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L148)

```diff
-         return this.byteStride / (0, AF.n)(this.type)
+         return this.byteStride / (0, Ys.q)(this.type)
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L150-L151)

```diff
-       kAF() {
-         return this.byteOffset / (0, AF.n)(this.type)
+       lYs() {
+         return this.byteOffset / (0, Ys.q)(this.type)
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L154)

```diff
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, AF.n)(this.type) : this._size
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Ys.q)(this.type) : this._size
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L213)

```diff
-       return (0, AF.n)(FF)
+       return (0, Ys.q)(ss)
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L216-L217` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L216-L217) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L216-L217)

```diff
-     function kF(FF, cF, IF, KF, sF, uF, iF, bF) {
-       (0, AF.g)(FF, cF, IF, KF, sF, uF, iF, ((FF, cF) => {
+     function ds(ss, Ms, qs, Ps, as, bs, gs, vs) {
+       (0, Ys.g)(ss, Ms, qs, Ps, as, bs, gs, ((ss, Ms) => {
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L222-L223` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L222-L223) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L222-L223)

```diff
-     function QF(FF, cF, IF, KF, sF, uF, iF, bF) {
-       return (0, AF.l)(FF, cF, IF, KF, sF, uF, iF, bF)
+     function os(ss, Ms, qs, Ps, as, bs, gs, vs) {
+       return (0, Ys.m)(ss, Ms, qs, Ps, as, bs, gs, vs)
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L232)

```diff
-   43393: (FF, cF, IF) => {
+   43445: (ss, Ms, qs) => {
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L234)

```diff
-       b: () => KF
+       e: () => Ps
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L246)

```diff
-   43589: (FF, cF, IF) => {
+   43677: (ss, Ms, qs) => {
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L248)

```diff
-       e: () => AF
+       b: () => Ys
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L250-L251)

```diff
-     var KF = IF(40071),
-       sF = IF(43592);
+     var Ps = qs(40067),
+       as = qs(43680);
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L259-L260)

```diff
-         if (!this.pickedMesh || cF && !this.pickedMesh.isVerticesDataPresent(sF.o.NormalKind)) return null;
-         let IF, AF = this.pickedMesh.MuF();
+         if (!this.pickedMesh || Ms && !this.pickedMesh.isVerticesDataPresent(as.g.NormalKind)) return null;
+         let qs, Ys = this.pickedMesh.Mgs();
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L262-L264` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L262-L264) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L262-L264)

```diff
-         const uF = KF.l.vY[0],
-           iF = KF.l.vY[1],
-           bF = KF.l.vY[2];
+         const bs = Ps.i.uB[0],
+           gs = Ps.i.uB[1],
+           vs = Ps.i.uB[2];
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L266-L270` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L266-L270) · [Before (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L266-L270)

```diff
-           const FF = this.pickedMesh.getVerticesData(sF.o.NormalKind);
-           let cF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId], uF) : uF.gIF(FF[3 * this.faceId * 3], FF[3 * this.faceId * 3 + 1], FF[3 * this.faceId * 3 + 2]),
-             oF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 1], iF) : iF.gIF(FF[3 * (3 * this.faceId + 1)], FF[3 * (3 * this.faceId + 1) + 1], FF[3 * (3 * this.faceId + 1) + 2]),
-             rF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 2], bF) : bF.gIF(FF[3 * (3 * this.faceId + 2)], FF[3 * (3 * this.faceId + 2) + 1], FF[3 * (3 * this.faceId + 2) + 2]);
-           cF = cF.scale(this.bu), oF = oF.scale(this.bv), rF = rF.scale(1 - this.bu - this.bv), IF = new KF.o(cF.x + oF.x + rF.x, cF.y + oF.y + rF.y, cF.z + oF.z + rF.z)
+           const ss = this.pickedMesh.getVerticesData(as.g.NormalKind);
+           let Ms = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId], bs) : bs.BPs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
+             Fs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 1], gs) : gs.BPs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
+             zs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 2], vs) : vs.BPs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]);
+           Ms = Ms.scale(this.bu), Fs = Fs.scale(this.bv), zs = zs.scale(1 - this.bu - this.bv), qs = new Ps.l(Ms.x + Fs.x + zs.x, Ms.y + Fs.y + zs.y, Ms.z + Fs.z + zs.z)
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L272-L275` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L272-L275) · [Before (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L272-L275)

```diff
-           const FF = this.pickedMesh.getVerticesData(sF.o.PositionKind),
-             cF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId], uF) : uF.gIF(FF[3 * this.faceId * 3], FF[3 * this.faceId * 3 + 1], FF[3 * this.faceId * 3 + 2]),
-             oF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 1], iF) : iF.gIF(FF[3 * (3 * this.faceId + 1)], FF[3 * (3 * this.faceId + 1) + 1], FF[3 * (3 * this.faceId + 1) + 2]),
-             rF = AF ? KF.o.FromArrayToRef(FF, 3 * AF[3 * this.faceId + 2], bF) : bF.gIF(FF[3 * (3 * this.faceId + 2)], FF[3 * (3 * this.faceId + 2) + 1], FF[3 * (3 * this.faceId + 2) + 2]),
+           const ss = this.pickedMesh.getVerticesData(as.g.PositionKind),
+             Ms = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId], bs) : bs.BPs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
+             Fs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 1], gs) : gs.BPs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
+             zs = Ys ? Ps.l.FromArrayToRef(ss, 3 * Ys[3 * this.faceId + 2], vs) : vs.BPs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]),
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L278)

```diff
-           IF = KF.o.Cross(GF, kF)
+           qs = Ps.l.Cross(Xs, ds)
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L283-L286` → after: `L283-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L283-L286) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L283-L286)

```diff
-               sF = this.thinInstanceIndex << 4;
-             if (IF && IF.length > sF) {
-               const FF = KF.l.Matrix[0];
-               KF.e.FromArrayToRef(IF, sF, FF), KF.o.TransformNormalToRef(cF, FF, cF)
+               as = this.thinInstanceIndex << 4;
+             if (qs && qs.length > as) {
+               const ss = Ps.i.Matrix[0];
+               Ps.c.FromArrayToRef(qs, as, ss), Ps.l.TransformNormalToRef(Ms, ss, Ms)
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L290)

```diff
-           FF.nonUniformScaling && (KF.l.Matrix[0].vy(IF), IF = KF.l.Matrix[0], IF.setTranslationFromFloats(0, 0, 0), IF.invert(), IF.transposeToRef(KF.l.Matrix[1]), IF = KF.l.Matrix[1]), KF.o.TransformNormalToRef(cF, IF, cF)
+           ss.nonUniformScaling && (Ps.i.Matrix[0].uL(qs), qs = Ps.i.Matrix[0], qs.setTranslationFromFloats(0, 0, 0), qs.invert(), qs.transposeToRef(Ps.i.Matrix[1]), qs = Ps.i.Matrix[1]), Ps.l.TransformNormalToRef(Ms, qs, Ms)
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L293-L294` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L293-L294) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L293-L294)

```diff
-           const cF = KF.l.vY[0].vy(IF);
-           FF || oF(this.pickedMesh, cF), KF.o.Dot(cF, this.ray.direction) > 0 && IF.negateInPlace()
+           const Ms = Ps.i.uB[0].uL(qs);
+           ss || Fs(this.pickedMesh, Ms), Ps.l.Dot(Ms, this.ray.direction) > 0 && qs.negateInPlace()
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L299)

```diff
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF.o.UVKind;
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : as.g.UVKind;
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L301)

```diff
-         const cF = this.pickedMesh.MuF();
+         const Ms = this.pickedMesh.Mgs();
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L305-L308` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L305-L308) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L305-L308)

```diff
-         let AF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId]),
-           uF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId + 1]),
-           iF = KF.n.FromArray(IF, 2 * cF[3 * this.faceId + 2]);
-         return AF = AF.scale(this.bu), uF = uF.scale(this.bv), iF = iF.scale(1 - this.bu - this.bv), new KF.n(AF.x + uF.x + iF.x, AF.y + uF.y + iF.y)
+         let Ys = Ps.k.FromArray(qs, 2 * Ms[3 * this.faceId]),
+           bs = Ps.k.FromArray(qs, 2 * Ms[3 * this.faceId + 1]),
+           gs = Ps.k.FromArray(qs, 2 * Ms[3 * this.faceId + 2]);
+         return Ys = Ys.scale(this.bu), bs = bs.scale(this.bv), gs = gs.scale(1 - this.bu - this.bv), new Ps.k(Ys.x + bs.x + gs.x, Ys.y + bs.y + gs.y)
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L312)

```diff
-   43439: (FF, cF, IF) => {
+   43502: (ss, Ms, qs) => {
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L314) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L314)

```diff
-       b: () => AF
+       e: () => Ys
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L316-L317` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L316-L317) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L316-L317)

```diff
-     var KF = IF(43307);
-     let sF = !1;
+     var Ps = qs(43364);
+     let as = !1;
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L320)

```diff
-       sF || (sF = !0, KF.ThinEngine.prototype.updateDynamicIndexBuffer = function(FF, cF) {
+       as || (as = !0, Ps.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, Ms) {
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L322)

```diff
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(FF), IF = FF.is32Bits ? cF instanceof Uint32Array ? cF : new Uint32Array(cF) : cF instanceof Uint16Array ? cF : new Uint16Array(cF), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, IF, … [truncated]
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), qs = ss.is32Bits ? Ms instanceof Uint32Array ? Ms : new Uint32Array(Ms) : Ms instanceof Uint16Array ? Ms : new Uint16Array(Ms), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, qs, … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L325-L326) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L325-L326)

```diff
-         const sF = cF.byteLength || cF.length;
-         void 0 === KF || KF >= sF && 0 === IF ? cF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, new Float32Array(cF)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, cF) : cF instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, IF, new Floa … [truncated]
+         const as = Ms.byteLength || Ms.length;
+         void 0 === Ps || Ps >= as && 0 === qs ? Ms instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, new Float32Array(Ms)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, Ms) : Ms instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, qs, new Floa … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L330)

```diff
-   43408: (FF, cF, IF) => {
+   43461: (ss, Ms, qs) => {
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L332)

```diff
-       b: () => KF
+       d: () => Ps
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L369)

```diff
-   43364: (FF, cF, IF) => {
+   43425: (ss, Ms, qs) => {
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L371)

```diff
-       e: () => SF
+       d: () => ts
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L373-L378` → after: `L373-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L373-L378) · [Before (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L373-L378)

```diff
-     var KF = IF(40097),
-       sF = IF(43309),
-       AF = IF(40093),
-       uF = IF(41720),
-       iF = IF(40085),
-       bF = IF(43371);
+     var Ps = qs(40093),
+       as = qs(43372),
+       Ys = qs(40091),
+       bs = qs(41789),
+       gs = qs(40086),
+       vs = qs(43434);
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L612-L616` → after: `L612-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L612-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L612-L616) · [Before (L612-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L612-L616)

```diff
-     var kF = IF(43378),
-       QF = IF(43351),
-       YF = IF(43296),
-       zF = IF(43328),
-       BF = IF(43343);
+     var ds = qs(43436),
+       os = qs(43408),
+       Bs = qs(43358),
+       Os = qs(43395),
+       is = qs(43404);
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L625)

```diff
-       if ((0, zF.k)()) {
+       if ((0, Os.j)()) {
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L652)

```diff
-       get RuF() {
+       get wbs() {
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L655)

```diff
-       set RuF(FF) {
+       set wbs(ss) {
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L677)

```diff
-         if (FF) return this.isNDCHalfZRange ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, this.RuF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SR … [truncated]
+         if (ss) return this.isNDCHalfZRange ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, this.wbs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SR … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L680)

```diff
-           return this.isNDCHalfZRange && (FF += "#define IS_NDC_HALF_ZRANGE"), this.RuF && (FF && (FF += "\n"), FF += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (FF && (FF += "\n"), FF += "#define USE_EXACT_SRGB_CONVERSIONS"), FF
+           return this.isNDCHalfZRange && (ss += "#define IS_NDC_HALF_ZRANGE"), this.wbs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L696)

```diff
-         sF.d.ResetCache()
+         as.e.ResetCache()
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L702)

```diff
-         uF.e.Warn(this.name + " context successfully restored."), this.EY.notifyObservers(this), this._contextWasLost = !1
+         bs.e.Warn(this.name + " context successfully restored."), this.eB.notifyObservers(this), this._contextWasLost = !1
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L710-L711) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L710-L711)

```diff
-             sF = this._stencilState.stencilTest;
-           FF(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = cF, this._depthCullingState.depthFunc = IF, this._depthCullingState.depthMask = KF, this._stencilState.stencilTest = sF, this._flagContextRestored()
+             as = this._stencilState.stencilTest;
+           ss(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Ms, this._depthCullingState.depthFunc = qs, this._depthCullingState.depthMask = Ps, this._stencilState.stencilTest = as, this._flagContextRestored()
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L763)

```diff
-             FF && FF(this.customAnimationFrameRequester.Fz), delete this.customAnimationFrameRequester.Fz
+             ss && ss(this.customAnimationFrameRequester.VB), delete this.customAnimationFrameRequester.VB
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L767)

```diff
-           if (this._frameHandler = 0, (0, zF.k)()) {
+           if (this._frameHandler = 0, (0, Os.j)()) {
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L796)

```diff
-           (this.Ix || !this.renderEvenInBackground && this._windowIsBackground) && (FF = !1), FF && (this.cL(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.lG())
+           (this.WK || !this.renderEvenInBackground && this._windowIsBackground) && (ss = !1), ss && (this.yE(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.dX())
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L814)

```diff
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Fz = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.F … [truncated]
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.VB = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.V … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L826)

```diff
-         this._depthCullingState.zOffset = this.RuF ? -FF : FF
+         this._depthCullingState.zOffset = this.wbs ? -ss : ss
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L830)

```diff
-         return this.RuF ? -FF : FF
+         return this.wbs ? -ss : ss
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L833)

```diff
-         this._depthCullingState.zOffsetUnits = this.RuF ? -FF : FF
+         this._depthCullingState.zOffsetUnits = this.wbs ? -ss : ss
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L837` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L837) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L837)

```diff
-         return this.RuF ? -FF : FF
+         return this.wbs ? -ss : ss
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L840)

```diff
-         return (0, zF.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
+         return (0, Os.j)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L860)

```diff
-           sF = IF || this.getRenderHeight(),
+           as = qs || this.getRenderHeight(),
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L863)

```diff
-         this._cachedViewport = FF, this._viewport(AF * KF, uF * sF, KF * FF.width, sF * FF.height)
+         this._cachedViewport = ss, this._viewport(Ys * Ps, bs * as, Ps * ss.width, as * ss.height)
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L876)

```diff
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
+         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L899)

```diff
-         KF && KF.addPendingData(fF), fF.url = FF, fF.generateMipMaps = !cF, fF.samplingMode = sF, fF.invertY = IF, fF._useSRGBBuffer = this._getUseSRGBBuffer(!!VF, cF), this._doNotHandleContextLost || (fF._buffer = GF);
+         Ps && Ps.addPendingData(Ws), Ws.url = ss, Ws.generateMipMaps = !Ms, Ws.samplingMode = as, Ws.invertY = qs, Ws._useSRGBBuffer = this._getUseSRGBBuffer(!!Gs, Ms), this._doNotHandleContextLost || (Ws._buffer = Xs);
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L903)

```diff
-           KF && KF.removePendingData(fF), FF === MF ? (CF && fF.onLoadedObservable.remove(CF), AF.e.UseFallbackTexture && FF !== AF.e.FallbackTexture && this._createTextureBase(AF.e.FallbackTexture, cF, fF.invertY, KF, sF, null, bF, oF, rF, GF, fF), IF = (IF || "Unknown error") + … [truncated]
+           Ps && Ps.removePendingData(Ws), ss === Es ? (Hs && Ws.onLoadedObservable.remove(Hs), Ys.d.UseFallbackTexture && ss !== Ys.d.FallbackTexture && this._createTextureBase(Ys.d.FallbackTexture, Ms, Ws.invertY, Ps, as, null, vs, Fs, zs, Xs, Ws), qs = (qs || "Unknown error") + … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L906)

```diff
-           }), bF && bF(IF, kF)) : (uF.e.Warn(`Failed to load ${FF}, falling back to ${MF}`), this._createTextureBase(MF, cF, fF.invertY, KF, sF, iF, bF, oF, rF, GF, fF, QF, zF, BF, JF, VF))
+           }), vs && vs(qs, ds)) : (bs.e.Warn(`Failed to load ${ss}, falling back to ${Es}`), this._createTextureBase(Es, Ms, Ws.invertY, Ps, as, gs, vs, Fs, zs, Xs, Ws, os, Os, is, Ds, Gs))
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L914)

```diff
-               }, fF.invertY, !IF, AF, (() => (uF(), !1)), sF)
+               }, Ws.invertY, !qs, Ys, (() => (bs(), !1)), as)
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L937)

```diff
-             RF && !this._doNotHandleContextLost && (fF._buffer = FF), oF(fF, DF, KF, FF, fF.invertY, cF, !1, rF, sF)
+             Us && !this._doNotHandleContextLost && (Ws._buffer = ss), Fs(Ws, Ss, Ps, ss, Ws.invertY, Ms, !1, zs, as)
```

#### 74. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1014)

```diff
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new KF.c, this.onCanvasFocusObservable = new KF.c, this.onNewSceneAddedObservable = new KF.c, this.onResizeObservable = new KF.c, this.onCanvasPointerOutObservable = new KF.c, this.onE … [truncated]
+         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Ps.d, this.onCanvasFocusObservable = new Ps.d, this.onNewSceneAddedObservable = new Ps.d, this.onResizeObservable = new Ps.d, this.onCanvasPointerOutObservable = new Ps.d, this.onE … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1016-L1019` → after: `L1016-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1016-L1019) · [Before (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1016-L1019)

```diff
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const sF = (0, zF.k)() && window.devicePixelRatio || 1,
-           uF = cF.limitDeviceRatio || sF;
-         IF = IF || cF.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = IF, this._hardwareScalingLevel = IF ? 1 / Math.min(uF, sF) : 1, this._lastDevicePixelRatio = sF, this._creationOptions = cF
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const as = (0, Os.j)() && window.devicePixelRatio || 1,
+           bs = Ms.limitDeviceRatio || as;
+         qs = qs || Ms.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = qs, this._hardwareScalingLevel = qs ? 1 / Math.min(bs, as) : 1, this._lastDevicePixelRatio = as, this._creationOptions = Ms
```

#### 76. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1024` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1024) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1024)

```diff
-           const FF = (0, zF.k)() && window.devicePixelRatio || 1,
+           const ss = (0, Os.j)() && window.devicePixelRatio || 1,
```

#### 77. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1028` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1028) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1028)

```diff
-         if ((0, zF.k)() && (0, zF.d)())
+         if ((0, Os.j)() && (0, Os.d)())
```

#### 78. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1051-L1052` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1051-L1052) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1051-L1052)

```diff
-       createRawTexture(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
-         throw (0, QF.j)("engine.rawTexture")
+       createRawTexture(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
+         throw (0, os.m)("engine.rawTexture")
```

#### 79. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1054-L1055` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1054-L1055) · [Before (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1054-L1055)

```diff
-       createRawCubeTexture(FF, cF, IF, KF, sF, AF, uF, iF) {
-         throw (0, QF.j)("engine.rawTexture")
+       createRawCubeTexture(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+         throw (0, os.m)("engine.rawTexture")
```

#### 80. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1057-L1058` → after: `L1057-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1057-L1058) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1057-L1058)

```diff
-       createRawTexture3D(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
-         throw (0, QF.j)("engine.rawTexture")
+       createRawTexture3D(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
+         throw (0, os.m)("engine.rawTexture")
```

#### 81. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1060-L1061` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1060-L1061) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1060-L1061)

```diff
-       createRawTexture2DArray(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
-         throw (0, QF.j)("engine.rawTexture")
+       createRawTexture2DArray(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
+         throw (0, os.m)("engine.rawTexture")
```

#### 82. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1070)

```diff
-         }, this._checkForMobile(), (0, zF.k)() && window.addEventListener("resize", this._checkForMobile))
+         }, this._checkForMobile(), (0, Os.j)() && window.addEventListener("resize", this._checkForMobile))
```

#### 83. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1114-L1116` → after: `L1114-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1114-L1116) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1114-L1116)

```diff
-       static _FileToolsLoadImage(FF, cF, IF, KF, sF, AF, uF) {
-         if (!BF.e.loadImage) throw (0, QF.j)("FileTools");
-         return BF.e.loadImage(FF, cF, IF, KF, sF, AF, uF)
+       static _FileToolsLoadImage(ss, Ms, qs, Ps, as, Ys, bs) {
+         if (!is.c.loadImage) throw (0, os.m)("FileTools");
+         return is.c.loadImage(ss, Ms, qs, Ps, as, Ys, bs)
```

#### 84. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1118-L1119` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1118-L1119) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1118-L1119)

```diff
-       _loadFile(FF, cF, IF, KF, sF, AF) {
-         const uF = (0, BF.j)(FF, cF, IF, KF, sF, AF);
+       _loadFile(ss, Ms, qs, Ps, as, Ys) {
+         const bs = (0, is.i)(ss, Ms, qs, Ps, as, Ys);
```

#### 85. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1124-L1126` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1124-L1126) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1124-L1126)

```diff
-       static _FileToolsLoadFile(FF, cF, IF, KF, sF, AF) {
-         if (BF.e.loadFile) return BF.e.loadFile(FF, cF, IF, KF, sF, AF);
-         throw (0, QF.j)("FileTools")
+       static _FileToolsLoadFile(ss, Ms, qs, Ps, as, Ys) {
+         if (is.c.loadFile) return is.c.loadFile(ss, Ms, qs, Ps, as, Ys);
+         throw (0, os.m)("FileTools")
```

#### 86. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1132)

```diff
-         this.releaseComputeEffects?.(), sF.d.ResetCache();
+         this.releaseComputeEffects?.(), as.e.ResetCache();
```

#### 87. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1134-L1136` → after: `L1134-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1134-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1134-L1136) · [Before (L1134-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1134-L1136)

```diff
-         this._boundRenderFunction = null, this.Iw.notifyObservers(this), this.Iw.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
-         const FF = AF.e.Instances.indexOf(this);
-         FF >= 0 && AF.e.Instances.splice(FF, 1), AF.e.Instances.length || (AF.e.OnEnginesDisposedObservable.notifyObservers(this), AF.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
+         this._boundRenderFunction = null, this.lN.notifyObservers(this), this.lN.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
+         const ss = Ys.d.Instances.indexOf(this);
+         ss >= 0 && Ys.d.Instances.splice(ss, 1), Ys.d.Instances.length || (Ys.d.OnEnginesDisposedObservable.notifyObservers(this), Ys.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1139)

```diff
-         throw (0, QF.j)("LoadingScreen")
+         throw (0, os.m)("LoadingScreen")
```

#### 89. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1142-L1143` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1142-L1143) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1142-L1143)

```diff
-         for (let IF = 0; IF < AF.e.Instances.length; IF++) {
-           const KF = AF.e.Instances[IF];
+         for (let qs = 0; qs < Ys.d.Instances.length; qs++) {
+           const Ps = Ys.d.Instances[qs];
```

#### 90. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1153)

```diff
-   43316: (FF, cF, IF) => {
+   43379: (ss, Ms, qs) => {
```

#### 91. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1170)

```diff
-   43335: (FF, cF, IF) => {
+   43402: (ss, Ms, qs) => {
```

#### 92. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1172` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1172-L1173) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1172)

```diff
-       e: () => kF,
+       b: () => ds,
+       f: () => Gs,
```

#### 93. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1178-L1182` → after: `L1179-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1179-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1179-L1182) · [Before (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1178-L1182)

```diff
-       v: () => GF,
-       x: () => oF,
-       A: () => rF,
-       E: () => bF,
-       G: () => iF
+       u: () => Fs,
+       w: () => zs,
+       z: () => vs,
+       C: () => gs
```

#### 94. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1200)

```diff
-       _fillEffectInformation(FF, cF, IF, KF, sF, AF, uF, iF) {
+       _fillEffectInformation(ss, Ms, qs, Ps, as, Ys, bs, gs) {
```

#### 95. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1207-L1208` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1207-L1208) · [Before (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1207-L1208)

```diff
-           })), this._uniforms = KF, oF = 0; oF < sF.length; oF++) {
-           null == FF.getUniform(sF[oF]) && (sF.splice(oF, 1), oF--)
+           })), this._uniforms = Ps, Fs = 0; Fs < as.length; Fs++) {
+           null == ss.getUniform(as[Fs]) && (as.splice(Fs, 1), Fs--)
```

#### 96. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1210)

```diff
-         sF.forEach(((FF, cF) => {
+         as.forEach(((ss, Ms) => {
```

#### 97. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1222)

```diff
-         const sF = cF.fuF();
+         const as = Ms.mbs();
```

#### 98. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1227)

```diff
-             if (AF[FF] !== sF[FF]) {
+             if (Ys[ss] !== as[ss]) {
```

#### 99. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1232` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1232) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1232)

```diff
-         return void 0 === AF && (AF = this._matrixValueCache[FF] = new Float32Array(16)), AF.set(sF), this._valueCache[FF] = KF, !0
+         return void 0 === Ys && (Ys = this._matrixValueCache[ss] = new Float32Array(16)), Ys.set(as), this._valueCache[ss] = Ps, !0
```

#### 100. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1237-L1238` → after: `L1237-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1237-L1238) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1237-L1238)

```diff
-         let sF = !1;
-         return KF[0] !== cF && (KF[0] = cF, sF = !0), KF[1] !== IF && (KF[1] = IF, sF = !0), sF
+         let as = !1;
+         return Ps[0] !== Ms && (Ps[0] = Ms, as = !0), Ps[1] !== qs && (Ps[1] = qs, as = !0), as
```

#### 101. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1241-L1242` → after: `L1241-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1241-L1242) · [Before (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1241-L1242)

```diff
-         let sF = this._valueCache[FF];
-         if (!sF || 3 !== sF.length) return sF = [cF, IF, KF], this._valueCache[FF] = sF, !0;
+         let as = this._valueCache[ss];
+         if (!as || 3 !== as.length) return as = [Ms, qs, Ps], this._valueCache[ss] = as, !0;
```

#### 102. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1244)

```diff
-         return sF[0] !== cF && (sF[0] = cF, AF = !0), sF[1] !== IF && (sF[1] = IF, AF = !0), sF[2] !== KF && (sF[2] = KF, AF = !0), AF
+         return as[0] !== Ms && (as[0] = Ms, Ys = !0), as[1] !== qs && (as[1] = qs, Ys = !0), as[2] !== Ps && (as[2] = Ps, Ys = !0), Ys
```

#### 103. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1246) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1246)

```diff
-       _cacheFloat4(FF, cF, IF, KF, sF) {
+       _cacheFloat4(ss, Ms, qs, Ps, as) {
```

#### 104. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1248)

```diff
-         if (!AF || 4 !== AF.length) return AF = [cF, IF, KF, sF], this._valueCache[FF] = AF, !0;
+         if (!Ys || 4 !== Ys.length) return Ys = [Ms, qs, Ps, as], this._valueCache[ss] = Ys, !0;
```

#### 105. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1250) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1250)

```diff
-         return AF[0] !== cF && (AF[0] = cF, uF = !0), AF[1] !== IF && (AF[1] = IF, uF = !0), AF[2] !== KF && (AF[2] = KF, uF = !0), AF[3] !== sF && (AF[3] = sF, uF = !0), uF
+         return Ys[0] !== Ms && (Ys[0] = Ms, bs = !0), Ys[1] !== qs && (Ys[1] = qs, bs = !0), Ys[2] !== Ps && (Ys[2] = Ps, bs = !0), Ys[3] !== as && (Ys[3] = as, bs = !0), bs
```

#### 106. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1262-L1263` → after: `L1262-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1262-L1263) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1262-L1263)

```diff
-       setInt4(FF, cF, IF, KF, sF) {
-         this._cacheFloat4(FF, cF, IF, KF, sF) && (this.engine.setInt4(this._uniforms[FF], cF, IF, KF, sF) || (this._valueCache[FF] = null))
+       setInt4(ss, Ms, qs, Ps, as) {
+         this._cacheFloat4(ss, Ms, qs, Ps, as) && (this.engine.setInt4(this._uniforms[ss], Ms, qs, Ps, as) || (this._valueCache[ss] = null))
```

#### 107. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1287-L1288` → after: `L1287-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1287-L1288) · [Before (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1287-L1288)

```diff
-       setUInt4(FF, cF, IF, KF, sF) {
-         this._cacheFloat4(FF, cF, IF, KF, sF) && (this.engine.setUInt4(this._uniforms[FF], cF, IF, KF, sF) || (this._valueCache[FF] = null))
+       setUInt4(ss, Ms, qs, Ps, as) {
+         this._cacheFloat4(ss, Ms, qs, Ps, as) && (this.engine.setUInt4(this._uniforms[ss], Ms, qs, Ps, as) || (this._valueCache[ss] = null))
```

#### 108. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1318` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1318) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1318)

```diff
-         this._cacheMatrix(FF, cF) && (this.engine.setMatrices(this._uniforms[FF], cF.fuF()) || (this._valueCache[FF] = null))
+         this._cacheMatrix(ss, Ms) && (this.engine.setMatrices(this._uniforms[ss], Ms.mbs()) || (this._valueCache[ss] = null))
```

#### 109. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1348-L1349` → after: `L1348-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1348-L1349) · [Before (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1348-L1349)

```diff
-       setFloat4(FF, cF, IF, KF, sF) {
-         this._cacheFloat4(FF, cF, IF, KF, sF) && (this.engine.setFloat4(this._uniforms[FF], cF, IF, KF, sF) || (this._valueCache[FF] = null))
+       setFloat4(ss, Ms, qs, Ps, as) {
+         this._cacheFloat4(ss, Ms, qs, Ps, as) && (this.engine.setFloat4(this._uniforms[ss], Ms, qs, Ps, as) || (this._valueCache[ss] = null))
```

#### 110. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1367)

```diff
-     var sF = IF(43343);
+     var as = qs(43404);
```

#### 111. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1392` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1392) · [Before (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1392)

```diff
-     function oF(FF, cF, IF, KF, sF, AF) {
+     function Fs(ss, Ms, qs, Ps, as, Ys) {
```

#### 112. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1395` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1395) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1395)

```diff
-       return AF(FF, JF(cF, "vertex", KF, uF._contextWasLost), JF(IF, "fragment", KF, uF._contextWasLost), KF, sF, uF.validateShaderPrograms)
+       return Ys(ss, Ds(Ms, "vertex", Ps, bs._contextWasLost), Ds(qs, "fragment", Ps, bs._contextWasLost), Ps, as, bs.validateShaderPrograms)
```

#### 113. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1398` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1398) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1398)

```diff
-     function rF(FF, cF, IF, KF, sF) {
+     function zs(ss, Ms, qs, Ps, as) {
```

#### 114. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1401) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1401)

```diff
-       const bF = iF(sF);
+       const vs = gs(as);
```

#### 115. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1404) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1404)

```diff
-       return uF(FF, BF(cF, "vertex", KF, oF, sF, bF._contextWasLost), BF(IF, "fragment", KF, oF, sF, bF._contextWasLost), sF, AF, bF.validateShaderPrograms)
+       return bs(ss, is(Ms, "vertex", Ps, Fs, as, vs._contextWasLost), is(qs, "fragment", Ps, Fs, as, vs._contextWasLost), as, Ys, vs.validateShaderPrograms)
```

#### 116. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1409-L1410` → after: `L1409-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1409-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1409-L1410) · [Before (L1409-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1409-L1410)

```diff
-         sF = iF(FF);
-       return sF.parallelShaderCompile && !sF.disableParallelShaderCompile && (IF.isParallelCompiled = !0), IF.context = sF._context, IF
+         as = gs(ss);
+       return as.parallelShaderCompile && !as.disableParallelShaderCompile && (qs.isParallelCompiled = !0), qs.context = as._context, qs
```

#### 117. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1414` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1414) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1414)

```diff
-       let sF = arguments.length > 5 ? arguments[5] : void 0;
+       let as = arguments.length > 5 ? arguments[5] : void 0;
```

#### 118. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1417` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1417) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1417)

```diff
-       return KF.attachShader(AF, cF), KF.attachShader(AF, IF), KF.linkProgram(AF), FF.context = KF, FF.vertexShader = cF, FF.fragmentShader = IF, FF.isParallelCompiled || YF(FF, KF, sF), AF
+       return Ps.attachShader(Ys, Ms), Ps.attachShader(Ys, qs), Ps.linkProgram(Ys), ss.context = Ps, ss.vertexShader = Ms, ss.fragmentShader = qs, ss.isParallelCompiled || Bs(ss, Ps, as), Ys
```

#### 119. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1423-L1424` → after: `L1423-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1423-L1424) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1423-L1424)

```diff
-       const sF = iF(cF);
-       return !!(sF && sF.parallelShaderCompile && sF.parallelShaderCompile.COMPLETION_STATUS_KHR && KF.program && cF.getProgramParameter(KF.program, sF.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (YF(KF, cF, IF), !0)
+       const as = gs(Ms);
+       return !!(as && as.parallelShaderCompile && as.parallelShaderCompile.COMPLETION_STATUS_KHR && Ps.program && Ms.getProgramParameter(Ps.program, as.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Bs(Ps, Ms, qs), !0)
```

#### 120. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1429` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1429) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1429)

```diff
-         sF = FF.vertexShader,
+         as = ss.vertexShader,
```

#### 121. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1433-L1434` → after: `L1433-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1433-L1434) · [Before (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1433-L1434)

```diff
-         if (!cF.getShaderParameter(sF, cF.COMPILE_STATUS)) {
-           const IF = cF.getShaderInfoLog(sF);
+         if (!Ms.getShaderParameter(as, Ms.COMPILE_STATUS)) {
+           const qs = Ms.getShaderInfoLog(as);
```

#### 122. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1451) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1451)

```diff
-       KF.deleteShader(sF), KF.deleteShader(AF), FF.vertexShader = void 0, FF.fragmentShader = void 0, FF.onCompiled && (FF.onCompiled(), FF.onCompiled = void 0)
+       Ps.deleteShader(as), Ps.deleteShader(Ys), ss.vertexShader = void 0, ss.fragmentShader = void 0, ss.onCompiled && (ss.onCompiled(), ss.onCompiled = void 0)
```

#### 123. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1454)

```diff
-     function zF(FF, cF, IF, KF, sF, AF, uF, bF, GF) {
+     function Os(ss, Ms, qs, Ps, as, Ys, bs, vs, Xs) {
```

#### 124. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1465)

```diff
-       return JF((0, sF.g)(FF, IF, KF), cF, AF, uF)
+       return Ds((0, as.e)(ss, qs, Ps), Ms, Ys, bs)
```

#### 125. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1469-L1471` → after: `L1469-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1469-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1469-L1471) · [Before (L1469-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1469-L1471)

```diff
-       const sF = IF.createShader("vertex" === cF ? IF.VERTEX_SHADER : IF.FRAGMENT_SHADER);
-       if (!sF) {
-         let FF, sF = IF.NO_ERROR;
+       const as = qs.createShader("vertex" === Ms ? qs.VERTEX_SHADER : qs.FRAGMENT_SHADER);
+       if (!as) {
+         let ss, as = qs.NO_ERROR;
```

#### 126. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1473-L1474` → after: `L1473-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1473-L1474) · [Before (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1473-L1474)

```diff
-           (FF = IF.getError()) !== IF.NO_ERROR;) sF = FF;
-         throw new Error(`Something went wrong while creating a gl ${cF} shader object. gl error=${sF}, gl isContextLost=${IF.isContextLost()}, _contextWasLost=${KF}`)
+           (ss = qs.getError()) !== qs.NO_ERROR;) as = ss;
+         throw new Error(`Something went wrong while creating a gl ${Ms} shader object. gl error=${as}, gl isContextLost=${qs.isContextLost()}, _contextWasLost=${Ps}`)
```

#### 127. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1476` → after: `L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1476) · [Before (L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1476)

```diff
-       return IF.shaderSource(sF, FF), IF.compileShader(sF), sF
+       return qs.shaderSource(as, ss), qs.compileShader(as), as
```

#### 128. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1492)

```diff
-   43307: (FF, cF, IF) => {
+   43364: (ss, Ms, qs) => {
```

#### 129. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1496-L1501` → after: `L1496-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1496-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1496-L1501) · [Before (L1496-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1496-L1501)

```diff
-     var KF = IF(43309),
-       sF = IF(43335),
-       AF = IF(43364),
-       uF = IF(43382),
-       iF = IF(41720),
-       bF = IF(43328);
+     var Ps = qs(43372),
+       as = qs(43402),
+       Ys = qs(43425),
+       bs = qs(43440),
+       gs = qs(41789),
+       vs = qs(43395);
```

#### 130. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1506-L1507` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1506-L1507) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1506-L1507)

```diff
-       postProcessor(FF, cF, IF, KF, sF) {
-         if (sF.drawBuffersExtensionDisabled) {
+       postProcessor(ss, Ms, qs, Ps, as) {
+         if (as.drawBuffersExtensionDisabled) {
```

#### 131. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1532-L1534` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1532-L1534) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1532-L1534)

```diff
-             sF = -1 !== cF.indexOf("#define DUAL_SOURCE_BLENDING"),
-             AF = sF ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           sF && (FF = "#extension GL_EXT_blend_func_extended : require\n" + FF), FF = (FF = (FF = (FF = (FF = (FF = (FF = FF.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
+             as = -1 !== Ms.indexOf("#define DUAL_SOURCE_BLENDING"),
+             Ys = as ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
+           as && (ss = "#extension GL_EXT_blend_func_extended : require\n" + ss), ss = (ss = (ss = (ss = (ss = (ss = (ss = ss.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1542-L1549` → after: `L1542-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1542-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1542-L1549) · [Before (L1542-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1542-L1549)

```diff
-     var kF = IF(43384),
-       QF = IF(43402),
-       YF = IF(43408),
-       zF = IF(43296),
-       BF = IF(43343),
-       JF = IF(43321),
-       SF = IF(43410),
-       VF = IF(43378);
+     var ds = qs(43443),
+       os = qs(43453),
+       Bs = qs(43461),
+       Os = qs(43358),
+       is = qs(43404),
+       Ds = qs(43386),
+       ts = qs(43466),
+       Gs = qs(43436);
```

#### 133. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1551` → after: `L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1551) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1551)

```diff
-     class RF extends AF.e {
+     class Us extends Ys.d {
```

#### 134. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1562) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1562)

```diff
-         return KF.d.ShadersRepository
+         return Ps.e.ShadersRepository
```

#### 135. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1565` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1565) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1565)

```diff
-         KF.d.ShadersRepository = FF
+         Ps.e.ShadersRepository = ss
```

#### 136. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1568` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1568) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1568)

```diff
-         return this.Lz > 1 && !this.disableUniformBuffers
+         return this.tO > 1 && !this.disableUniformBuffers
```

#### 137. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1588` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1588) · [Before (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1588)

```diff
-                 sF = cF.targets;
+                 as = Ms.targets;
```

#### 138. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1593-L1595` → after: `L1593-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1593-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1593-L1595) · [Before (L1593-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1593-L1595)

```diff
-                     sF = new RegExp(IF).exec(FF);
-                   if (sF && sF.length > 0) {
-                     if (parseInt(sF[sF.length - 1]) >= KF) continue
+                     as = new RegExp(qs).exec(ss);
+                   if (as && as.length > 0) {
+                     if (parseInt(as[as.length - 1]) >= Ps) continue
```

#### 139. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1598` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1598) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1598)

```diff
-                 for (const FF of sF) switch (FF) {
+                 for (const ss of as) switch (ss) {
```

#### 140. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1615) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1615)

```diff
-               (0, sF.E)(this._gl)
+               (0, as.z)(this._gl)
```

#### 141. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1617` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1617) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1617)

```diff
-               FF.preventDefault(), this._contextWasLost = !0, (0, sF.E)(this._gl), iF.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+               ss.preventDefault(), this._contextWasLost = !0, (0, as.z)(this._gl), gs.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
```

#### 142. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1640-L1642` → after: `L1640-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1640-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1640-L1642) · [Before (L1640-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1640-L1642)

```diff
-         for (let sF = 0; sF < this._caps.maxVertexAttribs; sF++) this._currentBufferPointers[sF] = new tF;
-         this._shaderProcessor = this.Lz > 1 ? new GF : new oF;
-         const uF = `Babylon.js v${RF.Version}`;
+         for (let as = 0; as < this._caps.maxVertexAttribs; as++) this._currentBufferPointers[as] = new Zs;
+         this._shaderProcessor = this.tO > 1 ? new Xs : new Fs;
+         const bs = `Babylon.js v${Us.Version}`;
```

#### 143. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1644` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1644) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1644)

```diff
-         const bF = (0, sF.G)(this._gl);
+         const vs = (0, as.C)(this._gl);
```

#### 144. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1853)

```diff
-           sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+           as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
```

#### 145. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1861` → after: `L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1861) · [Before (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1861)

```diff
-             if (void 0 !== IF && (0, SF.i)(IF)) {
+             if (void 0 !== qs && (0, ts.h)(qs)) {
```

#### 146. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1868` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1868) · [Before (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1868)

```diff
-         IF && (this.RuF ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), uF |= this._gl.DEPTH_BUFFER_BIT), KF && (this._gl.clearStencil(sF), uF |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(uF)
+         qs && (this.wbs ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), bs |= this._gl.DEPTH_BUFFER_BIT), Ps && (this._gl.clearStencil(as), bs |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(bs)
```

#### 147. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1871` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1871) · [Before (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1871)

```diff
-         if ((0, SF.i)(IF)) {
+         if ((0, ts.h)(qs)) {
```

#### 148. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1873-L1874` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1873-L1874) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1873-L1874)

```diff
-             sF = IF ? RF._TempClearColorUint32 : RF._TempClearColorInt32;
-           return sF[0] = cF.r, sF[1] = cF.g, sF[2] = cF.b, sF[3] = cF.a, void(IF ? this._gl.clearBufferuiv(this._gl.COLOR, FF, sF) : this._gl.clearBufferiv(this._gl.COLOR, FF, sF))
+             as = qs ? Us._TempClearColorUint32 : Us._TempClearColorInt32;
+           return as[0] = Ms.r, as[1] = Ms.g, as[2] = Ms.b, as[3] = Ms.a, void(qs ? this._gl.clearBufferuiv(this._gl.COLOR, ss, as) : this._gl.clearBufferiv(this._gl.COLOR, ss, as))
```

#### 149. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1882` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1882) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1882)

```diff
-         super.lG(), this._badOS && this.flushFramebuffer()
+         super.dX(), this._badOS && this.flushFramebuffer()
```

#### 150. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1891` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1891) · [Before (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1891)

```diff
-           sF = arguments.length > 4 ? arguments[4] : void 0,
+           as = arguments.length > 4 ? arguments[4] : void 0,
```

#### 151. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1895` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1895) · [Before (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1895)

```diff
-         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = FF, this._integerMRTAttachmentsMask = !FF.isMulti && FF.texture && (0, SF.i)(FF.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(bF._frameb … [truncated]
+         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._integerMRTAttachmentsMask = !ss.isMulti && ss.texture && (0, ts.h)(ss.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(vs._frameb … [truncated]
```

#### 152. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1904)

```diff
-         bF._MSAAFramebuffer && this._bindUnboundFramebuffer(bF._MSAAFramebuffer), this._cachedViewport && !sF ? this.setViewport(this._cachedViewport, IF, KF) : (IF || (IF = FF.width, AF && (IF /= Math.pow(2, AF))), KF || (KF = FF.height, AF && (KF /= Math.pow(2, AF))), this._vie … [truncated]
+         vs._MSAAFramebuffer && this._bindUnboundFramebuffer(vs._MSAAFramebuffer), this._cachedViewport && !as ? this.setViewport(this._cachedViewport, qs, Ps) : (qs || (qs = ss.width, Ys && (qs /= Math.pow(2, Ys))), Ps || (Ps = ss.height, Ys && (Ps /= Math.pow(2, Ys))), this._vie … [truncated]
```

#### 153. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1914` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1914) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1914)

```diff
-           sF = arguments.length > 4 ? arguments[4] : void 0,
+           as = arguments.length > 4 ? arguments[4] : void 0,
```

#### 154. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1917) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1917)

```diff
-         (this._depthCullingState.cull !== FF || IF) && (this._depthCullingState.cull = FF), this.setStateCullFaceType(sF, IF), this.setZOffset(cF), this.setZOffsetUnits(uF);
+         (this._depthCullingState.cull !== ss || qs) && (this._depthCullingState.cull = ss), this.setStateCullFaceType(as, qs), this.setZOffset(Ms), this.setZOffsetUnits(bs);
```

#### 155. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1964) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1964)

```diff
-         const KF = new kF.e(IF);
+         const Ps = new ds.d(qs);
```

#### 156. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1975)

```diff
-           sF = new kF.e(KF);
+           as = new ds.d(Ps);
```

#### 157. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1977)

```diff
-         this.bindIndexBuffer(sF);
+         this.bindIndexBuffer(as);
```

#### 158. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1979) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1979)

```diff
-         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, AF, cF ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), sF.references = 1, sF.is32Bits = 4 === AF.BYTES_PER_ELEMENT, sF
+         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ys, Ms ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), as.references = 1, as.is32Bits = 4 === Ys.BYTES_PER_ELEMENT, as
```

#### 159. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L1996-L1997)

```diff
-           sF = this._gl.getUniformBlockIndex(KF, cF);
-         this._gl.uniformBlockBinding(KF, sF, IF)
+           as = this._gl.getUniformBlockIndex(Ps, Ms);
+         this._gl.uniformBlockBinding(Ps, as, qs)
```

#### 160. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2008)

```diff
-       _vertexAttribPointer(FF, cF, IF, KF, sF, AF, uF) {
+       _vertexAttribPointer(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 161. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2012) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2012)

```diff
-         iF.active ? (iF.buffer !== FF && (iF.buffer = FF, bF = !0), iF.size !== IF && (iF.size = IF, bF = !0), iF.type !== KF && (iF.type = KF, bF = !0), iF.normalized !== sF && (iF.normalized = sF, bF = !0), iF.stride !== AF && (iF.stride = AF, bF = !0), iF.offset !== uF && (iF. … [truncated]
+         gs.active ? (gs.buffer !== ss && (gs.buffer = ss, vs = !0), gs.size !== qs && (gs.size = qs, vs = !0), gs.type !== Ps && (gs.type = Ps, vs = !0), gs.normalized !== as && (gs.normalized = as, vs = !0), gs.stride !== Ys && (gs.stride = Ys, vs = !0), gs.offset !== bs && (gs. … [truncated]
```

#### 162. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2020-L2021` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2020-L2021) · [Before (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2020-L2021)

```diff
-         for (let sF = 0; sF < KF.length; sF++) {
-           const AF = cF.getAttributeLocation(sF);
+         for (let as = 0; as < Ps.length; as++) {
+           const Ys = Ms.getAttributeLocation(as);
```

#### 163. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2023) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2023)

```diff
-             const cF = KF[sF];
+             const Ms = Ps[as];
```

#### 164. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2033-L2035` → after: `L2033-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2033-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2033-L2035) · [Before (L2033-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2033-L2035)

```diff
-         const sF = this._gl.createVertexArray();
-         if (!sF) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(sF), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(FF, IF, KF), this.bindIndexBuffer(cF), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), sF
+         const as = this._gl.createVertexArray();
+         if (!as) throw new Error("Unable to create VAO");
+         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(as), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ss, qs, Ps), this.bindIndexBuffer(Ms), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), as
```

#### 165. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2040-L2043` → after: `L2040-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2040-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2040-L2043) · [Before (L2040-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2040-L2043)

```diff
-       bindBuffersDirectly(FF, cF, IF, KF, sF) {
-         if (this._cachedVertexBuffers !== FF || this._cachedEffectForVertexBuffers !== sF) {
-           this._cachedVertexBuffers = FF, this._cachedEffectForVertexBuffers = sF;
-           const cF = sF.getAttributesCount();
+       bindBuffersDirectly(ss, Ms, qs, Ps, as) {
+         if (this._cachedVertexBuffers !== ss || this._cachedEffectForVertexBuffers !== as) {
+           this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = as;
+           const Ms = as.getAttributesCount();
```

#### 166. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2048)

```diff
-               const cF = sF.getAttributeLocation(uF);
+               const Ms = as.getAttributeLocation(bs);
```

#### 167. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2092-L2093` → after: `L2092-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2092-L2093) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2092-L2093)

```diff
-           for (let sF = 0; sF < cF.length; sF++) {
-             KF += 4 * cF[sF].attributeSize
+           for (let as = 0; as < Ms.length; as++) {
+             Ps += 4 * Ms[as].attributeSize
```

#### 168. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2095-L2096` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2095-L2096) · [Before (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2095-L2096)

```diff
-         for (let sF = 0; sF < cF.length; sF++) {
-           const IF = cF[sF];
+         for (let as = 0; as < Ms.length; as++) {
+           const qs = Ms[as];
```

#### 169. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2124` → after: `L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2124) · [Before (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2124)

```diff
-         const sF = this._drawMode(FF),
+         const as = this._drawMode(ss),
```

#### 170. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2127` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2127) · [Before (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2127)

```diff
-         KF ? this._gl.drawElementsInstanced(sF, IF, AF, cF * uF, KF) : this._gl.drawElements(sF, IF, AF, cF * uF)
+         Ps ? this._gl.drawElementsInstanced(as, qs, Ys, Ms * bs, Ps) : this._gl.drawElements(as, qs, Ys, Ms * bs)
```

#### 171. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2131-L2132` → after: `L2131-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2131-L2132) · [Before (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2131-L2132)

```diff
-         const sF = this._drawMode(FF);
-         KF ? this._gl.drawArraysInstanced(sF, cF, IF, KF) : this._gl.drawArrays(sF, cF, IF)
+         const as = this._drawMode(ss);
+         Ps ? this._gl.drawArraysInstanced(as, Ms, qs, Ps) : this._gl.drawArrays(as, Ms, qs)
```

#### 172. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2162` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2162) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2162)

```diff
-         cF && cF.program && (cF.program.__SPECTOR_rebuildProgram = null, (0, JF.i)(cF), this._gl && (this._currentProgram === cF.program && this._setProgram(null), this._gl.deleteProgram(cF.program)))
+         Ms && Ms.program && (Ms.program.__SPECTOR_rebuildProgram = null, (0, Ds.j)(Ms), this._gl && (this._currentProgram === Ms.program && this._setProgram(null), this._gl.deleteProgram(Ms.program)))
```

#### 173. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2165)

```diff
-         return (0, BF.i)(FF, this.isNDCHalfZRange, this.RuF, this.useExactSrgbConversions)
+         return (0, is.f)(ss, this.isNDCHalfZRange, this.wbs, this.useExactSrgbConversions)
```

#### 174. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2170-L2171` → after: `L2170-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2170-L2171) · [Before (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2170-L2171)

```diff
-         const QF = "string" === typeof FF ? FF : FF.vertexToken || FF.vertexSource || FF.vertexElement || FF.vertex,
-           YF = "string" === typeof FF ? FF : FF.fragmentToken || FF.fragmentSource || FF.fragmentElement || FF.fragment,
+         const os = "string" === typeof ss ? ss : ss.vertexToken || ss.vertexSource || ss.vertexElement || ss.vertex,
+           Bs = "string" === typeof ss ? ss : ss.fragmentToken || ss.fragmentSource || ss.fragmentElement || ss.fragment,
```

#### 175. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2181-L2182` → after: `L2181-L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2181-L2182) · [Before (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2181-L2182)

```diff
-         this._gl && (0, sF.G)(this._gl);
-         const VF = new KF.d(FF, cF, BF ? this : IF, AF, this, uF, iF, bF, oF, rF, SF, cF.shaderLanguage ?? GF, cF.extraInitializationsAsync ?? kF);
+         this._gl && (0, as.C)(this._gl);
+         const Gs = new Ps.e(ss, Ms, is ? this : qs, Ys, this, bs, gs, vs, Fs, zs, ts, Ms.shaderLanguage ?? Xs, Ms.extraInitializationsAsync ?? ds);
```

#### 176. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2190-L2191` → after: `L2190-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2190-L2191) · [Before (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2190-L2191)

```diff
-         const uF = (0, sF.G)(this._gl);
-         return uF._contextWasLost = this._contextWasLost, uF.validateShaderPrograms = this.validateShaderPrograms, (0, sF.x)(FF, cF, IF, KF || this._gl, AF)
+         const bs = (0, as.C)(this._gl);
+         return bs._contextWasLost = this._contextWasLost, bs.validateShaderPrograms = this.validateShaderPrograms, (0, as.u)(ss, Ms, qs, Ps || this._gl, Ys)
```

#### 177. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2195-L2196` → after: `L2195-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2195-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2195-L2196) · [Before (L2195-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2195-L2196)

```diff
-         const iF = (0, sF.G)(this._gl);
-         return iF._contextWasLost = this._contextWasLost, iF.validateShaderPrograms = this.validateShaderPrograms, (0, sF.A)(FF, cF, IF, KF, AF || this._gl, uF)
+         const gs = (0, as.C)(this._gl);
+         return gs._contextWasLost = this._contextWasLost, gs.validateShaderPrograms = this.validateShaderPrograms, (0, as.w)(ss, Ms, qs, Ps, Ys || this._gl, bs)
```

#### 178. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2203` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2203) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2203)

```diff
-           (0, sF.G)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+           (0, as.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
```

#### 179. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2205` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2205) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2205)

```diff
-         const cF = (0, sF.v)(this._gl, FF);
+         const Ms = (0, as.r)(this._gl, ss);
```

#### 180. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2211` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2211) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2211)

```diff
-         return (0, sF.k)(FF, this._gl, this.validateShaderPrograms)
+         return (0, as.h)(ss, this._gl, this.validateShaderPrograms)
```

#### 181. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2214-L2215` → after: `L2214-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2214-L2215) · [Before (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2214-L2215)

```diff
-         const kF = (0, sF.G)(this._gl);
-         return kF._contextWasLost = this._contextWasLost, kF.validateShaderPrograms = this.validateShaderPrograms, kF._createShaderProgramInjection = this._createShaderProgram.bind(this), kF.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), kF.createShader … [truncated]
+         const ds = (0, as.C)(this._gl);
+         return ds._contextWasLost = this._contextWasLost, ds.validateShaderPrograms = this.validateShaderPrograms, ds._createShaderProgramInjection = this._createShaderProgram.bind(this), ds.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), ds.createShader … [truncated]
```

#### 182. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2219` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2219) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2219)

```diff
-         return (0, sF.e)(FF, cF, IF, KF, AF)
+         return (0, as.b)(ss, Ms, qs, Ps, Ys)
```

#### 183. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2222` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2222) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2222)

```diff
-         return !this._isDisposed && (0, sF.l)(FF, this._gl, this.validateShaderPrograms)
+         return !this._isDisposed && (0, as.k)(ss, this._gl, this.validateShaderPrograms)
```

#### 184. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2225` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2225) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2225)

```diff
-         (0, sF.h)(FF, cF)
+         (0, as.f)(ss, Ms)
```

#### 185. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2230) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2230)

```diff
-         for (let sF = 0; sF < cF.length; sF++) IF.push(this._gl.getUniformLocation(KF.program, cF[sF]));
+         for (let as = 0; as < Ms.length; as++) qs.push(this._gl.getUniformLocation(Ps.program, Ms[as]));
```

#### 186. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2238` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2238) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2238)

```diff
-         } catch (sF) {
+         } catch (as) {
```

#### 187. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2255-L2256` → after: `L2255-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2255-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2255-L2256) · [Before (L2255-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2255-L2256)

```diff
-       setInt4(FF, cF, IF, KF, sF) {
-         return !!FF && (this._gl.uniform4i(FF, cF, IF, KF, sF), !0)
+       setInt4(ss, Ms, qs, Ps, as) {
+         return !!ss && (this._gl.uniform4i(ss, Ms, qs, Ps, as), !0)
```

#### 188. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2279-L2280` → after: `L2279-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2279-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2279-L2280) · [Before (L2279-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2279-L2280)

```diff
-       setUInt4(FF, cF, IF, KF, sF) {
-         return !!FF && (this._gl.uniform4ui(FF, cF, IF, KF, sF), !0)
+       setUInt4(ss, Ms, qs, Ps, as) {
+         return !!ss && (this._gl.uniform4ui(ss, Ms, qs, Ps, as), !0)
```

#### 189. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2324-L2325` → after: `L2324-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2324-L2325) · [Before (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2324-L2325)

```diff
-       setFloat4(FF, cF, IF, KF, sF) {
-         return !!FF && (this._gl.uniform4f(FF, cF, IF, KF, sF), !0)
+       setFloat4(ss, Ms, qs, Ps, as) {
+         return !!ss && (this._gl.uniform4f(ss, Ms, qs, Ps, as), !0)
```

#### 190. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2343` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2343) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2343)

```diff
-           sF = IF.NEAREST,
+           as = qs.NEAREST,
```

#### 191. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2347)

```diff
-             KF = IF.LINEAR, sF = cF ? IF.LINEAR_MIPMAP_NEAREST : IF.LINEAR;
+             Ps = qs.LINEAR, as = Ms ? qs.LINEAR_MIPMAP_NEAREST : qs.LINEAR;
```

#### 192. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2350` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2350) · [Before (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2350)

```diff
-             KF = IF.LINEAR, AF = !0, sF = cF ? IF.LINEAR_MIPMAP_LINEAR : IF.LINEAR;
+             Ps = qs.LINEAR, Ys = !0, as = Ms ? qs.LINEAR_MIPMAP_LINEAR : qs.LINEAR;
```

#### 193. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2353` → after: `L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2353) · [Before (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2353)

```diff
-             AF = !0, KF = IF.NEAREST, sF = cF ? IF.NEAREST_MIPMAP_LINEAR : IF.NEAREST;
+             Ys = !0, Ps = qs.NEAREST, as = Ms ? qs.NEAREST_MIPMAP_LINEAR : qs.NEAREST;
```

#### 194. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2356` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2356) · [Before (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2356)

```diff
-             KF = IF.NEAREST, sF = cF ? IF.NEAREST_MIPMAP_NEAREST : IF.NEAREST;
+             Ps = qs.NEAREST, as = Ms ? qs.NEAREST_MIPMAP_NEAREST : qs.NEAREST;
```

#### 195. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2359` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2359) · [Before (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2359)

```diff
-             KF = IF.NEAREST, sF = cF ? IF.LINEAR_MIPMAP_NEAREST : IF.LINEAR;
+             Ps = qs.NEAREST, as = Ms ? qs.LINEAR_MIPMAP_NEAREST : qs.LINEAR;
```

#### 196. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2362` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2362) · [Before (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2362)

```diff
-             AF = !0, KF = IF.NEAREST, sF = cF ? IF.LINEAR_MIPMAP_LINEAR : IF.LINEAR;
+             Ys = !0, Ps = qs.NEAREST, as = Ms ? qs.LINEAR_MIPMAP_LINEAR : qs.LINEAR;
```

#### 197. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2365` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2365) · [Before (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2365)

```diff
-             KF = IF.NEAREST, sF = IF.LINEAR;
+             Ps = qs.NEAREST, as = qs.LINEAR;
```

#### 198. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2368` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2368) · [Before (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2368)

```diff
-             KF = IF.NEAREST, sF = IF.NEAREST;
+             Ps = qs.NEAREST, as = qs.NEAREST;
```

#### 199. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2371` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2371) · [Before (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2371)

```diff
-             KF = IF.LINEAR, sF = cF ? IF.NEAREST_MIPMAP_NEAREST : IF.NEAREST;
+             Ps = qs.LINEAR, as = Ms ? qs.NEAREST_MIPMAP_NEAREST : qs.NEAREST;
```

#### 200. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2374` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2374) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2374)

```diff
-             AF = !0, KF = IF.LINEAR, sF = cF ? IF.NEAREST_MIPMAP_LINEAR : IF.NEAREST;
+             Ys = !0, Ps = qs.LINEAR, as = Ms ? qs.NEAREST_MIPMAP_LINEAR : qs.NEAREST;
```

#### 201. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2377` → after: `L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2377) · [Before (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2377)

```diff
-             KF = IF.LINEAR, sF = IF.LINEAR;
+             Ps = qs.LINEAR, as = qs.LINEAR;
```

#### 202. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2380` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2380) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2380)

```diff
-             KF = IF.LINEAR, sF = IF.NEAREST
+             Ps = qs.LINEAR, as = qs.NEAREST
```

#### 203. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2383)

```diff
-           min: sF,
+           min: as,
```

#### 204. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2394` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2394) · [Before (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2394)

```diff
-         return new YF.b(this._createTexture(), this._gl)
+         return new Bs.d(this._createTexture(), this._gl)
```

#### 205. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2397) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2397)

```diff
-         let IF, KF, sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         let qs, Ps, as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
```

#### 206. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2407-L2408` → after: `L2407-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2407-L2408) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2407-L2408)

```diff
-         void 0 !== cF && "object" === typeof cF ? (IF = !!cF.generateMipMaps, AF = !!cF.createMipMaps, uF = void 0 === cF.type ? 0 : cF.type, bF = void 0 === cF.samplingMode ? 3 : cF.samplingMode, oF = void 0 === cF.format ? 5 : cF.format, rF = void 0 !== cF.useSRGBBuffer && cF.u … [truncated]
-         const BF = (0, SF.f)(oF),
+         void 0 !== Ms && "object" === typeof Ms ? (qs = !!Ms.generateMipMaps, Ys = !!Ms.createMipMaps, bs = void 0 === Ms.type ? 0 : Ms.type, vs = void 0 === Ms.samplingMode ? 3 : Ms.samplingMode, Fs = void 0 === Ms.format ? 5 : Ms.format, zs = void 0 !== Ms.useSRGBBuffer && Ms.u … [truncated]
+         const is = (0, ts.e)(Fs),
```

#### 207. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2411` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2411) · [Before (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2411)

```diff
-           tF = new zF.e(this, sF),
+           Zs = new Os.e(this, as),
```

#### 208. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2427` → after: `L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2427) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2427)

```diff
-         if (VF.texParameteri(DF, VF.TEXTURE_MAG_FILTER, eF.mag), VF.texParameteri(DF, VF.TEXTURE_MIN_FILTER, eF.min), VF.texParameteri(DF, VF.TEXTURE_WRAP_S, VF.CLAMP_TO_EDGE), VF.texParameteri(DF, VF.TEXTURE_WRAP_T, VF.CLAMP_TO_EDGE), BF && this.Lz > 1 && (0 === QF ? (VF.texPara … [truncated]
+         if (Gs.texParameteri(Ss, Gs.TEXTURE_MAG_FILTER, cs.mag), Gs.texParameteri(Ss, Gs.TEXTURE_MIN_FILTER, cs.min), Gs.texParameteri(Ss, Gs.TEXTURE_WRAP_S, Gs.CLAMP_TO_EDGE), Gs.texParameteri(Ss, Gs.TEXTURE_WRAP_T, Gs.CLAMP_TO_EDGE), is && this.tO > 1 && (0 === os ? (Gs.texPara … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2429) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2429)

```diff
-           if (FF = (0, SF.f)(tF.format) ? this._setupFramebufferDepthAttachments((0, SF.b)(tF.format), 19 !== tF.format, tF.width, tF.height, GF, tF.format, !0) : this._createRenderBuffer(tF.width, tF.height, GF, -1, this._getRGBABufferInternalSizedFormat(tF.type, tF.format, tF._ … [truncated]
+           if (ss = (0, ts.e)(Zs.format) ? this._setupFramebufferDepthAttachments((0, ts.b)(Zs.format), 19 !== Zs.format, Zs.width, Zs.height, Xs, Zs.format, !0) : this._createRenderBuffer(Zs.width, Zs.height, Xs, -1, this._getRGBABufferInternalSizedFormat(Zs.type, Zs.format, Zs._ … [truncated]
```

#### 210. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2437` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2437) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2437)

```diff
-         return FF && this._caps.supportSRGBBuffers && (this.Lz > 1 || cF)
+         return ss && this._caps.supportSRGBBuffers && (this.tO > 1 || Ms)
```

#### 211. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2440` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2440) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2440)

```diff
-         var sF = this;
+         var as = this;
```

#### 212. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2454-L2455` → after: `L2454-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2454-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2454-L2455) · [Before (L2454-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2454-L2455)

```diff
-           return sF._prepareWebGLTexture(...cF, rF)
-         }), ((FF, cF, IF, sF, AF, uF) => {
+           return as._prepareWebGLTexture(...Ms, zs)
+         }), ((ss, Ms, qs, as, Ys, bs) => {
```

#### 213. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2474) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2474)

```diff
-         return 1 === this.Lz ? (IF = this._getInternalFormat(FF, cF), KF = IF) : (IF = this._getInternalFormat(FF, !1), KF = this._getRGBABufferInternalSizedFormat(0, FF, cF)), {
+         return 1 === this.tO ? (qs = this._getInternalFormat(ss, Ms), Ps = qs) : (qs = this._getInternalFormat(ss, !1), Ps = this._getRGBABufferInternalSizedFormat(0, ss, Ms)), {
```

#### 214. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2480)

```diff
-       _rescaleTexture(FF, cF, IF, KF, sF) {}
+       _rescaleTexture(ss, Ms, qs, Ps, as) {}
```

#### 215. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2493-L2494` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2493-L2494) · [Before (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2493-L2494)

```diff
-           sF = this._getSamplingParameters(FF, cF.useMipMaps || IF);
-         this._setTextureParameterInteger(KF, this._gl.TEXTURE_MAG_FILTER, sF.mag, cF), this._setTextureParameterInteger(KF, this._gl.TEXTURE_MIN_FILTER, sF.min), IF && sF.hasMipMaps && (cF.generateMipMaps = !0, this._gl.generateMipmap(KF)), this._bindTextureDirectly(KF, null), cF … [truncated]
+           as = this._getSamplingParameters(ss, Ms.useMipMaps || qs);
+         this._setTextureParameterInteger(Ps, this._gl.TEXTURE_MAG_FILTER, as.mag, Ms), this._setTextureParameterInteger(Ps, this._gl.TEXTURE_MIN_FILTER, as.min), qs && as.hasMipMaps && (Ms.generateMipMaps = !0, this._gl.generateMipmap(Ps)), this._bindTextureDirectly(Ps, null), Ms … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2500-L2501` → after: `L2500-L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2500-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2500-L2501) · [Before (L2500-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2500-L2501)

```diff
-         const sF = this._getTextureTarget(FF);
-         null !== cF && (this._setTextureParameterInteger(sF, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(cF), FF), FF._cachedWrapU = cF), null !== IF && (this._setTextureParameterInteger(sF, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(IF), FF), FF._cachedWrapV = IF),  … [truncated]
+         const as = this._getTextureTarget(ss);
+         null !== Ms && (this._setTextureParameterInteger(as, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Ms), ss), ss._cachedWrapU = Ms), null !== qs && (this._setTextureParameterInteger(as, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(qs), ss), ss._cachedWrapV = qs),  … [truncated]
```

#### 217. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2503` → after: `L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2503) · [Before (L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2503)

```diff
-       _uploadCompressedDataToTextureDirectly(FF, cF, IF, KF, sF) {
+       _uploadCompressedDataToTextureDirectly(ss, Ms, qs, Ps, as) {
```

#### 218. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2575-L2576` → after: `L2575-L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2575-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2575-L2576) · [Before (L2575-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2575-L2576)

```diff
-           AF.memoryAllocated || (iF.texStorage2D(FF.isCube ? iF.TEXTURE_CUBE_MAP : iF.TEXTURE_2D, Math.floor(Math.log2(Math.max(IF, KF))) + 1, cF, FF.width, FF.height), AF.memoryAllocated = !0), this._gl.compressedTexSubImage2D(bF, uF, 0, 0, IF, KF, cF, sF)
-         } else this._gl.compressedTexImage2D(bF, uF, cF, IF, KF, 0, sF)
+           Ys.memoryAllocated || (gs.texStorage2D(ss.isCube ? gs.TEXTURE_CUBE_MAP : gs.TEXTURE_2D, Math.floor(Math.log2(Math.max(qs, Ps))) + 1, Ms, ss.width, ss.height), Ys.memoryAllocated = !0), this._gl.compressedTexSubImage2D(vs, bs, 0, 0, qs, Ps, Ms, as)
+         } else this._gl.compressedTexImage2D(vs, bs, Ms, qs, Ps, 0, as)
```

#### 219. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2581` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2581) · [Before (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2581)

```diff
-           sF = arguments.length > 4 ? arguments[4] : void 0,
+           as = arguments.length > 4 ? arguments[4] : void 0,
```

#### 220. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2586` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2586) · [Before (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2586)

```diff
-           oF = void 0 === sF ? this._getRGBABufferInternalSizedFormat(FF.type, FF.format, FF._useSRGBBuffer) : this._getInternalFormat(sF, FF._useSRGBBuffer);
+           Fs = void 0 === as ? this._getRGBABufferInternalSizedFormat(ss.type, ss.format, ss._useSRGBBuffer) : this._getInternalFormat(as, ss._useSRGBBuffer);
```

#### 221. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2596` → after: `L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2596) · [Before (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2596)

```diff
-       updateTextureData(FF, cF, IF, KF, sF, AF) {
+       updateTextureData(ss, Ms, qs, Ps, as, Ys) {
```

#### 222. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2606` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2606) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2606)

```diff
-         FF.isCube && (QF = oF.TEXTURE_CUBE_MAP_POSITIVE_X + uF, kF = oF.TEXTURE_CUBE_MAP), this._bindTextureDirectly(kF, FF, !0), oF.texSubImage2D(QF, iF, IF, KF, sF, AF, GF, rF, cF), bF && this._gl.generateMipmap(QF), this._bindTextureDirectly(kF, null)
+         ss.isCube && (os = Fs.TEXTURE_CUBE_MAP_POSITIVE_X + bs, ds = Fs.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ds, ss, !0), Fs.texSubImage2D(os, gs, qs, Ps, as, Ys, Xs, zs, Ms), vs && this._gl.generateMipmap(os), this._bindTextureDirectly(ds, null)
```

#### 223. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2611-L2612` → after: `L2611-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2611-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2611-L2612) · [Before (L2611-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2611-L2612)

```diff
-         const sF = this._gl,
-           AF = FF.isCube ? sF.TEXTURE_CUBE_MAP : sF.TEXTURE_2D;
+         const as = this._gl,
+           Ys = ss.isCube ? as.TEXTURE_CUBE_MAP : as.TEXTURE_2D;
```

#### 224. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2615` → after: `L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2615) · [Before (L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2615)

```diff
-       _prepareWebGLTextureContinuation(FF, cF, IF, KF, sF) {
+       _prepareWebGLTextureContinuation(ss, Ms, qs, Ps, as) {
```

#### 225. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2618` → after: `L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2618) · [Before (L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2618)

```diff
-         const uF = this._getSamplingParameters(sF, !IF);
+         const bs = this._getSamplingParameters(as, !qs);
```

#### 226. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2621` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2621) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2621)

```diff
-       _prepareWebGLTexture(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
+       _prepareWebGLTexture(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
```

#### 227. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2623-L2624` → after: `L2623-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2623-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2623-L2624) · [Before (L2623-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2623-L2624)

```diff
-           GF = Math.min(rF, this.needPOTTextures ? (0, QF.d)(KF.width, rF) : KF.width),
-           kF = Math.min(rF, this.needPOTTextures ? (0, QF.d)(KF.height, rF) : KF.height),
+           Xs = Math.min(zs, this.needPOTTextures ? (0, os.e)(Ps.width, zs) : Ps.width),
+           ds = Math.min(zs, this.needPOTTextures ? (0, os.e)(Ps.height, zs) : Ps.height),
```

#### 228. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2626` → after: `L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2626) · [Before (L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2626)

```diff
-         YF && (FF._hardwareTexture ? (this._bindTextureDirectly(YF.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === sF || !!sF), FF.baseWidth = KF.width, FF.baseHeight = KF.height, FF.width = GF, FF.height = kF, FF.isReady = !0, FF.type = -1 !== FF.type ? FF.type : 0, FF.format  … [truncated]
+         Bs && (ss._hardwareTexture ? (this._bindTextureDirectly(Bs.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === as || !!as), ss.baseWidth = Ps.width, ss.baseHeight = Ps.height, ss.width = Xs, ss.height = ds, ss.isReady = !0, ss.type = -1 !== ss.type ? ss.type : 0, ss.format  … [truncated]
```

#### 229. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2633-L2634` → after: `L2633-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2633-L2634) · [Before (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2633-L2634)

```diff
-         let sF = IF ? KF.DEPTH_STENCIL : KF.DEPTH_COMPONENT;
-         return this.Lz > 1 ? 15 === FF ? sF = KF.DEPTH_COMPONENT16 : 16 === FF ? sF = KF.DEPTH_COMPONENT24 : 17 === FF || 13 === FF ? sF = IF ? KF.DEPTH24_STENCIL8 : KF.DEPTH_COMPONENT24 : 14 === FF ? sF = KF.DEPTH_COMPONENT32F : 18 === FF && (sF = IF ? KF.DEPTH32F_STENCIL8 : KF. … [truncated]
+         let as = qs ? Ps.DEPTH_STENCIL : Ps.DEPTH_COMPONENT;
+         return this.tO > 1 ? 15 === ss ? as = Ps.DEPTH_COMPONENT16 : 16 === ss ? as = Ps.DEPTH_COMPONENT24 : 17 === ss || 13 === ss ? as = qs ? Ps.DEPTH24_STENCIL8 : Ps.DEPTH_COMPONENT24 : 14 === ss ? as = Ps.DEPTH_COMPONENT32F : 18 === ss && (as = qs ? Ps.DEPTH32F_STENCIL8 : Ps. … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2642)

```diff
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
```

#### 231. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2648` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2648) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2648)

```diff
-         return FF && cF ? this._createRenderBuffer(IF, KF, sF, iF.DEPTH_STENCIL, bF, uF ? -1 : iF.DEPTH_STENCIL_ATTACHMENT) : cF ? this._createRenderBuffer(IF, KF, sF, bF, bF, uF ? -1 : iF.DEPTH_ATTACHMENT) : FF ? this._createRenderBuffer(IF, KF, sF, bF, bF, uF ? -1 : iF.STENCIL_ … [truncated]
+         return ss && Ms ? this._createRenderBuffer(qs, Ps, as, gs.DEPTH_STENCIL, vs, bs ? -1 : gs.DEPTH_STENCIL_ATTACHMENT) : Ms ? this._createRenderBuffer(qs, Ps, as, vs, vs, bs ? -1 : gs.DEPTH_ATTACHMENT) : ss ? this._createRenderBuffer(qs, Ps, as, vs, vs, bs ? -1 : gs.STENCIL_ … [truncated]
```

#### 232. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2650) · [Before (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2650)

```diff
-       _createRenderBuffer(FF, cF, IF, KF, sF, AF) {
+       _createRenderBuffer(ss, Ms, qs, Ps, as, Ys) {
```

#### 233. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2653) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2653)

```diff
-         return this._updateRenderBuffer(iF, FF, cF, IF, KF, sF, AF, uF)
+         return this._updateRenderBuffer(gs, ss, Ms, qs, Ps, as, Ys, bs)
```

#### 234. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2655` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2655) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2655)

```diff
-       _updateRenderBuffer(FF, cF, IF, KF, sF, AF, uF) {
+       _updateRenderBuffer(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 235. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2658)

```diff
-         return bF.bindRenderbuffer(bF.RENDERBUFFER, FF), KF > 1 && bF.renderbufferStorageMultisample ? bF.renderbufferStorageMultisample(bF.RENDERBUFFER, KF, AF, cF, IF) : bF.renderbufferStorage(bF.RENDERBUFFER, sF, cF, IF), -1 !== uF && bF.framebufferRenderbuffer(bF.FRAMEBUFFER, … [truncated]
+         return vs.bindRenderbuffer(vs.RENDERBUFFER, ss), Ps > 1 && vs.renderbufferStorageMultisample ? vs.renderbufferStorageMultisample(vs.RENDERBUFFER, Ps, Ys, Ms, qs) : vs.renderbufferStorage(vs.RENDERBUFFER, as, Ms, qs), -1 !== bs && vs.framebufferRenderbuffer(vs.FRAMEBUFFER, … [truncated]
```

#### 236. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2668` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2668) · [Before (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2668)

```diff
-         this._currentProgram !== FF && ((0, sF.r)(FF, this._gl), this._currentProgram = FF)
+         this._currentProgram !== ss && ((0, as.q)(ss, this._gl), this._currentProgram = ss)
```

#### 237. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2686) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2686)

```diff
-           sF = !1;
+           as = !1;
```

#### 238. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2692-L2693` → after: `L2692-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2692-L2693) · [Before (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2692-L2693)

```diff
-         } else IF && (sF = !0, this._activateCurrentTexture());
-         return AF && !IF && this._bindSamplerUniformToChannel(cF._associatedChannel, this._activeChannel), sF
+         } else qs && (as = !0, this._activateCurrentTexture());
+         return Ys && !qs && this._bindSamplerUniformToChannel(Ms._associatedChannel, this._activeChannel), as
```

#### 239. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2702` → after: `L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2702) · [Before (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2702)

```diff
-         for (let FF = 0; FF < this._maxSimultaneousTextures; FF++) this._activeChannel = FF, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Lz > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), thi … [truncated]
+         for (let ss = 0; ss < this._maxSimultaneousTextures; ss++) this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.tO > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), thi … [truncated]
```

#### 240. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2724-L2725` → after: `L2724-L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2724-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2724-L2725) · [Before (L2724-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2724-L2725)

```diff
-           sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (!cF) return null != this._boundTexturesCache[FF] && (this._activeChannel = FF, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Lz > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
+           as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (!Ms) return null != this._boundTexturesCache[ss] && (this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.tO > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this. … [truncated]
```

#### 241. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2731` → after: `L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2731) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2731)

```diff
-         IF = sF ? cF.depthStencilTexture : cF.isReady() ? cF.getInternalTexture() : cF.isCube ? this.emptyCubeTexture : cF.is3D ? this.emptyTexture3D : cF.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !KF && IF && (IF._associatedChannel = FF);
+         qs = as ? Ms.depthStencilTexture : Ms.isReady() ? Ms.getInternalTexture() : Ms.isCube ? this.emptyCubeTexture : Ms.is3D ? this.emptyTexture3D : Ms.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Ps && qs && (qs._associatedChannel = ss);
```

#### 242. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2777)

```diff
-         (0, bF.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
+         (0, vs.j)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
```

#### 243. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2800-L2801` → after: `L2800-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2800-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2800-L2801) · [Before (L2800-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2800-L2801)

```diff
-         const sF = cF.createFramebuffer();
-         cF.bindFramebuffer(cF.FRAMEBUFFER, sF), cF.framebufferTexture2D(cF.FRAMEBUFFER, cF.COLOR_ATTACHMENT0, cF.TEXTURE_2D, KF, 0);
+         const as = Ms.createFramebuffer();
+         Ms.bindFramebuffer(Ms.FRAMEBUFFER, as), Ms.framebufferTexture2D(Ms.FRAMEBUFFER, Ms.COLOR_ATTACHMENT0, Ms.TEXTURE_2D, Ps, 0);
```

#### 244. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2807-L2808` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2807-L2808) · [Before (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2807-L2808)

```diff
-             sF = new Uint8Array(4);
-           cF.readPixels(0, 0, 1, 1, FF, KF, sF), IF = IF && cF.getError() === cF.NO_ERROR
+             as = new Uint8Array(4);
+           Ms.readPixels(0, 0, 1, 1, ss, Ps, as), qs = qs && Ms.getError() === Ms.NO_ERROR
```

#### 245. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2810` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L2810) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L2810)

```diff
-         for (cF.deleteTexture(KF), cF.deleteFramebuffer(sF), cF.bindFramebuffer(cF.FRAMEBUFFER, null); !IF && cF.getError() !== cF.NO_ERROR;);
+         for (Ms.deleteTexture(Ps), Ms.deleteFramebuffer(as), Ms.bindFramebuffer(Ms.FRAMEBUFFER, null); !qs && Ms.getError() !== Ms.NO_ERROR;);
```

#### 246. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3081` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3081) · [Before (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3081)

```diff
-         let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+         let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
```

#### 247. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3084-L3085` → after: `L3084-L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3084-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3084-L3085) · [Before (L3084-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3084-L3085)

```diff
-         const bF = sF ? 4 : 3,
-           oF = sF ? this._gl.RGBA : this._gl.RGB,
+         const vs = as ? 4 : 3,
+           Fs = as ? this._gl.RGBA : this._gl.RGB,
```

#### 248. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3088` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3088) · [Before (L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3088)

```diff
-           if (uF.length < rF) return iF.e.Error(`Data buffer is too small to store the read pixels (${uF.length} should be more than ${rF})`), Promise.resolve(uF)
+           if (bs.length < zs) return gs.e.Error(`Data buffer is too small to store the read pixels (${bs.length} should be more than ${zs})`), Promise.resolve(bs)
```

#### 249. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3101` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3101) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3101)

```diff
-           const FF = AF.e._CreateCanvas(1, 1),
+           const ss = Ys.d._CreateCanvas(1, 1),
```

#### 250. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3111` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3111) · [Before (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3111)

```diff
-           const FF = AF.e._CreateCanvas(1, 1),
+           const ss = Ys.d._CreateCanvas(1, 1),
```

#### 251. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3184` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3184) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3184)

```diff
-     }], RF._ConcatenateShader = BF.g, RF._IsSupported = null, RF._HasMajorPerformanceCaveat = null
+     }], Us._ConcatenateShader = is.e, Us._IsSupported = null, Us._HasMajorPerformanceCaveat = null
```

#### 252. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3186` → after: `L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3186) · [Before (L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3186)

```diff
-   43637: (FF, cF, IF) => {
+   43726: (ss, Ms, qs) => {
```

#### 253. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3189` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3189) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3189)

```diff
-         e: () => sF
+         d: () => as
```

#### 254. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3194-L3195` → after: `L3194-L3195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3194-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3194-L3195) · [Before (L3194-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3194-L3195)

```diff
-     class sF {}
-     sF.DOM_DELTA_PIXEL = 0, sF.DOM_DELTA_LINE = 1, sF.DOM_DELTA_PAGE = 2
+     class as {}
+     as.DOM_DELTA_PIXEL = 0, as.DOM_DELTA_LINE = 1, as.DOM_DELTA_PAGE = 2
```

#### 255. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3197` → after: `L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3197) · [Before (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3197)

```diff
-   43628: (FF, cF, IF) => {
+   43723: (ss, Ms, qs) => {
```

#### 256. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3199-L3201` → after: `L3199-L3201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3199-L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3199-L3201) · [Before (L3199-L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3199-L3201)

```diff
-       d: () => KF,
-       g: () => AF,
-       j: () => sF
+       b: () => Ps,
+       e: () => Ys,
+       g: () => as
```

#### 257. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3205` → after: `L3205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3205) · [Before (L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3205)

```diff
-     class sF {
+     class as {
```

#### 258. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3210` → after: `L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3210) · [Before (L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3210)

```diff
-     class AF extends sF {
+     class Ys extends as {
```

#### 259. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3222` → after: `L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3222) · [Before (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3222)

```diff
-   43623: (FF, cF, IF) => {
+   43720: (ss, Ms, qs) => {
```

#### 260. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3224-L3226` → after: `L3224-L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3224-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3224-L3226) · [Before (L3224-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3224-L3226)

```diff
-       d: () => sF,
-       h: () => uF,
-       i: () => iF
+       e: () => as,
+       i: () => bs,
+       l: () => gs
```

#### 261. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3228-L3230` → after: `L3228-L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3228-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3228-L3230) · [Before (L3228-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3228-L3230)

```diff
-     var KF = IF(40071);
-     class sF {}
-     sF.POINTERDOWN = 1, sF.POINTERUP = 2, sF.POINTERMOVE = 4, sF.POINTERWHEEL = 8, sF.POINTERPICK = 16, sF.POINTERTAP = 32, sF.POINTERDOUBLETAP = 64;
+     var Ps = qs(40067);
+     class as {}
+     as.POINTERDOWN = 1, as.POINTERUP = 2, as.POINTERMOVE = 4, as.POINTERWHEEL = 8, as.POINTERPICK = 16, as.POINTERTAP = 32, as.POINTERDOUBLETAP = 64;
```

#### 262. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3237-L3238` → after: `L3237-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3237-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3237-L3238) · [Before (L3237-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3237-L3238)

```diff
-       constructor(FF, cF, IF, sF) {
-         super(FF, cF), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new KF.n(IF, sF)
+       constructor(ss, Ms, qs, as) {
+         super(ss, Ms), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Ps.k(qs, as)
```

#### 263. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3254` → after: `L3254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3254) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3254)

```diff
-   43652: (FF, cF, IF) => {
+   43736: (ss, Ms, qs) => {
```

#### 264. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3256` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3256) · [Before (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3256)

```diff
-       e: () => KF
+       c: () => Ps
```

#### 265. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3265` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3265) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3265)

```diff
-   43296: (FF, cF, IF) => {
+   43358: (ss, Ms, qs) => {
```

#### 266. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3269-L3270` → after: `L3269-L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3269-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3269-L3270) · [Before (L3269-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3269-L3270)

```diff
-     var KF, sF = IF(40097),
-       AF = IF(43299);
+     var Ps, as = qs(40093),
+       Ys = qs(43360);
```

#### 267. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3274` → after: `L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3274) · [Before (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3274)

```diff
-     class uF extends AF.c {
+     class bs extends Ys.b {
```

#### 268. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3295) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3295)

```diff
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
```

#### 269. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3372` → after: `L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3372) · [Before (L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3372)

```diff
-   43410: (FF, cF, IF) => {
+   43466: (ss, Ms, qs) => {
```

#### 270. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3377` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3377) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3377)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 271. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3390-L3391` → after: `L3390-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3390-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3390-L3391) · [Before (L3390-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3390-L3391)

```diff
-       f: () => KF,
-       i: () => sF,
+       e: () => Ps,
+       h: () => as,
```

#### 272. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3395) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3395)

```diff
-   43299: (FF, cF, IF) => {
+   43360: (ss, Ms, qs) => {
```

#### 273. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3397` → after: `L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3397) · [Before (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3397)

```diff
-       c: () => KF
+       b: () => Ps
```

#### 274. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3444` → after: `L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3444) · [Before (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3444)

```diff
-           sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
+           as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
```

#### 275. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3446` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3446) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3446)

```diff
-         return this._cachedWrapU = FF, this._cachedWrapV = cF, this._cachedWrapR = IF, this._cachedAnisotropicFilteringLevel = KF, this.samplingMode = sF, this._comparisonFunction = AF, this
+         return this._cachedWrapU = ss, this._cachedWrapV = Ms, this._cachedWrapR = qs, this._cachedAnisotropicFilteringLevel = Ps, this.samplingMode = as, this._comparisonFunction = Ys, this
```

#### 276. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3453` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3453) · [Before (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3453)

```diff
-   43577: (FF, cF, IF) => {
+   43660: (ss, Ms, qs) => {
```

#### 277. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3458` → after: `L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3458) · [Before (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3458)

```diff
-       e: () => KF
+       b: () => Ps
```

#### 278. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3461` → after: `L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3461) · [Before (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3461)

```diff
-   43382: (FF, cF, IF) => {
+   43440: (ss, Ms, qs) => {
```

#### 279. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3469` → after: `L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3469) · [Before (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3469)

```diff
-   43796: (FF, cF, IF) => {
+   43863: (ss, Ms, qs) => {
```

#### 280. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3471` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3471) · [Before (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3471)

```diff
-       e: () => sF
+       c: () => as
```

#### 281. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3473-L3474` → after: `L3473-L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3473-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3473-L3474) · [Before (L3473-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3473-L3474)

```diff
-     var KF = IF(43358);
-     class sF {
+     var Ps = qs(43419);
+     class as {
```

#### 282. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3490-L3491` → after: `L3490-L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3490-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3490-L3491) · [Before (L3490-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3490-L3491)

```diff
-           FF ? cF.dispose() : KF.b.SetImmediate((() => {
-             cF.gY().onEndFrameObservable.addOnce((() => {
+           ss ? Ms.dispose() : Ps.c.SetImmediate((() => {
+             Ms.hB().onEndFrameObservable.addOnce((() => {
```

#### 283. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3500` → after: `L3500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3500) · [Before (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3500)

```diff
-   43321: (FF, cF, IF) => {
+   43386: (ss, Ms, qs) => {
```

#### 284. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3504-L3505` → after: `L3504-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3504-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3504-L3505) · [Before (L3504-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3504-L3505)

```diff
-       g: () => oF,
-       i: () => rF
+       i: () => Fs,
+       j: () => zs
```

#### 285. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3507-L3512` → after: `L3507-L3512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3507-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3507-L3512) · [Before (L3507-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3507-L3512)

```diff
-     var KF = IF(43328),
-       sF = IF(43335),
-       AF = IF(43316),
-       uF = IF(41720),
-       iF = IF(43353),
-       bF = IF(43343);
+     var Ps = qs(43395),
+       as = qs(43402),
+       Ys = qs(43379),
+       bs = qs(41789),
+       gs = qs(43413),
+       vs = qs(43404);
```

#### 286. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3515` → after: `L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3515) · [Before (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3515)

```diff
-       return (0, sF.G)(cF).cachedPipelines[FF]
+       return (0, as.C)(Ms).cachedPipelines[ss]
```

#### 287. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3522` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3522) · [Before (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3522)

```diff
-         const FF = (0, sF.G)(IF),
+         const ss = (0, as.C)(qs),
```

#### 288. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3528)

```diff
-     function GF(FF, cF, IF, sF, AF, uF, bF) {
+     function Xs(ss, Ms, qs, as, Ys, bs, vs) {
```

#### 289. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3530-L3531` → after: `L3530-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3530-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3530-L3531) · [Before (L3530-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3530-L3531)

```diff
-       const GF = (0, KF.k)() ? uF?.getHostDocument() : null;
-       oF = "string" === typeof cF ? cF : "string" === typeof cF.vertexSource ? "source:" + cF.vertexSource : "string" === typeof cF.vertexElement ? GF?.getElementById(cF.vertexElement) || cF.vertexElement : cF.vertex || cF, rF = "string" === typeof cF ? cF : "string" === typeof c … [truncated]
+       const Xs = (0, Ps.j)() ? bs?.getHostDocument() : null;
+       Fs = "string" === typeof Ms ? Ms : "string" === typeof Ms.vertexSource ? "source:" + Ms.vertexSource : "string" === typeof Ms.vertexElement ? Xs?.getElementById(Ms.vertexElement) || Ms.vertexElement : Ms.vertex || Ms, zs = "string" === typeof Ms ? Ms : "string" === typeof M … [truncated]
```

#### 290. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3536-L3537` → after: `L3536-L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3536-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3536-L3537) · [Before (L3536-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3536-L3537)

```diff
-             (0, iF.d)(FF), (0, iF.h)(KF, FF, ((KF, rF) => {
-               bF && (bF._vertexSourceCodeBeforeMigration = rF), IF && (KF = IF("vertex", KF)), FF.isFragment = !0, (0, iF.h)(oF, FF, ((uF, oF) => {
+             (0, gs.f)(ss), (0, gs.k)(Ps, ss, ((Ps, zs) => {
+               vs && (vs._vertexSourceCodeBeforeMigration = zs), qs && (Ps = qs("vertex", Ps)), ss.isFragment = !0, (0, gs.k)(Fs, ss, ((bs, Fs) => {
```

#### 291. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3539` → after: `L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3539) · [Before (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3539)

```diff
-                 const rF = (0, iF.b)(KF, uF, FF);
+                 const zs = (0, gs.e)(Ps, bs, ss);
```

#### 292. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3553` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3553) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3553)

```diff
-                 sF?.(GF.vertexSourceCode, GF.fragmentSourceCode)
+                 as?.(Xs.vertexSourceCode, Xs.fragmentSourceCode)
```

#### 293. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3565` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3565) · [Before (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3565)

```diff
-     function kF(FF, cF, IF, sF, uF, iF) {
+     function ds(ss, Ms, qs, as, bs, gs) {
```

#### 294. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3567` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3567) · [Before (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3567)

```diff
-         return void sF((0, KF.b)(FF))
+         return void as((0, Ps.b)(ss))
```

#### 295. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3569)

```diff
-       if ("source:" === FF.substring(0, 7)) return void sF(FF.substring(7));
+       if ("source:" === ss.substring(0, 7)) return void as(ss.substring(7));
```

#### 296. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3571` → after: `L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3571) · [Before (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3571)

```diff
-         return void sF(window.atob(FF.substring(7)))
+         return void as(window.atob(ss.substring(7)))
```

#### 297. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3574-L3575` → after: `L3574-L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3574-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3574-L3575) · [Before (L3574-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3574-L3575)

```diff
-       if (oF[FF + cF + "Shader"]) return void sF(oF[FF + cF + "Shader"]);
-       if (IF && oF[FF + IF + "Shader"]) return void sF(oF[FF + IF + "Shader"]);
+       if (Fs[ss + Ms + "Shader"]) return void as(Fs[ss + Ms + "Shader"]);
+       if (qs && Fs[ss + qs + "Shader"]) return void as(Fs[ss + qs + "Shader"]);
```

#### 298. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3577-L3578` → after: `L3577-L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3577-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3577-L3578) · [Before (L3577-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3577-L3578)

```diff
-       if (rF = "." === FF[0] || "/" === FF[0] || FF.indexOf("http") > -1 ? FF : AF.e.GetShadersRepository(uF) + FF, !(iF = iF || bF.j)) throw new Error("loadFileInjection is not defined");
-       iF(rF + "." + cF.toLowerCase() + ".fx", sF)
+       if (zs = "." === ss[0] || "/" === ss[0] || ss.indexOf("http") > -1 ? ss : Ys.e.GetShadersRepository(bs) + ss, !(gs = gs || vs.i)) throw new Error("loadFileInjection is not defined");
+       gs(zs + "." + Ms.toLowerCase() + ".fx", as)
```

#### 299. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3582` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3582) · [Before (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3582)

```diff
-         const AF = FF.context ? (0, sF.G)(FF.context) : null;
+         const Ys = ss.context ? (0, as.C)(ss.context) : null;
```

#### 300. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3595` → after: `L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3595) · [Before (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3595)

```diff
-   43309: (FF, cF, IF) => {
+   43372: (ss, Ms, qs) => {
```

#### 301. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3597` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3597) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3597)

```diff
-       d: () => bF
+       e: () => vs
```

#### 302. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3599-L3603` → after: `L3599-L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3599-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3599-L3603) · [Before (L3599-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3599-L3603)

```diff
-     var KF = IF(40097),
-       sF = IF(41720),
-       AF = IF(43316),
-       uF = IF(43321),
-       iF = IF(43358);
+     var Ps = qs(40093),
+       as = qs(41789),
+       Ys = qs(43379),
+       bs = qs(43386),
+       gs = qs(43419);
```

#### 303. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3615` → after: `L3615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3615) · [Before (L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3615)

```diff
-         return this._onBindObservable || (this._onBindObservable = new KF.c), this._onBindObservable
+         return this._onBindObservable || (this._onBindObservable = new Ps.d), this._onBindObservable
```

#### 304. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3621` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3621) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3621)

```diff
-         let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
```

#### 305. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3631` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3631) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3631)

```diff
-         this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new KF.c, this.onErrorObservable = new KF.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationF … [truncated]
+         this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Ps.d, this.onErrorObservable = new Ps.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationF … [truncated]
```

#### 306. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3641-L3642` → after: `L3641-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3641-L3642) · [Before (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3641-L3642)

```diff
-         } else this._engine = AF, this.defines = null == iF ? "" : iF, this._uniformsNames = IF.concat(sF), this._samplerList = sF ? sF.slice() : [], this._attributesNames = cF, this._uniformBuffersNamesList = [], this._shaderLanguage = YF, this.onError = GF, this.onCompiled = rF … [truncated]
-         "WEBGL2" === this._engine.shaderPlatformName && (JF = (0, uF.g)(BF, this._engine._gl) ?? JF), this._attributeLocationByName = {}, this.uniqueId = bF._UniqueIdSeed++, JF ? (this._pipelineContext = JF, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
+         } else this._engine = Ys, this.defines = null == gs ? "" : gs, this._uniformsNames = qs.concat(as), this._samplerList = as ? as.slice() : [], this._attributesNames = Ms, this._uniformBuffersNamesList = [], this._shaderLanguage = Bs, this.onError = Xs, this.onCompiled = zs … [truncated]
+         "WEBGL2" === this._engine.shaderPlatformName && (Ds = (0, bs.i)(is, this._engine._gl) ?? Ds), this._attributeLocationByName = {}, this.uniqueId = vs._UniqueIdSeed++, Ds ? (this._pipelineContext = Ds, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
```

#### 307. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3644-L3645` → after: `L3644-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3644-L3645) · [Before (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3644-L3645)

```diff
-             IF = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${cF}`);
-           FF && "string" === typeof FF.stack && (IF.stack = `${IF.message}\nCaused by: ${FF.stack}`), this._processCompilationErrors(IF)
+             qs = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Ms}`);
+           ss && "string" === typeof ss.stack && (qs.stack = `${qs.message}\nCaused by: ${ss.stack}`), this._processCompilationErrors(qs)
```

#### 308. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3647) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3647)

```diff
-           this._onReleaseEffectsObserver = null, this.Ix || this.dispose(!0)
+           this._onReleaseEffectsObserver = null, this.WK || this.dispose(!0)
```

#### 309. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3656` → after: `L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3656) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3656)

```diff
-         const sF = {
+         const as = {
```

#### 310. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3669` → after: `L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3669) · [Before (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3669)

```diff
-           RuF: this._engine.RuF,
+           wbs: this._engine.wbs,
```

#### 311. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3672` → after: `L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3672) · [Before (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3672)

```diff
-         (0, uF.b)(sF, this.name, this._processFinalCode, ((FF, IF) => {
+         (0, bs.b)(as, this.name, this._processFinalCode, ((ss, qs) => {
```

#### 312. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3687` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3687) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3687)

```diff
-         return !!this._engine.Ix || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
+         return !!this._engine.WK || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
```

#### 313. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3742)

```diff
-         (0, iF.c)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (cF => {
+         (0, gs.g)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Ms => {
```

#### 314. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3775` → after: `L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3775) · [Before (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3775)

```diff
-             RuF: this._engine.RuF,
+             wbs: this._engine.wbs,
```

#### 315. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3788` → after: `L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3788) · [Before (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3788)

```diff
-           const FF = this.gY().scenes;
+           const ss = this.hB().scenes;
```

#### 316. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3809` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3809) · [Before (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3809)

```diff
-             sF = IF ? this._vertexSourceCodeOverride : this._vertexSourceCode,
+             as = qs ? this._vertexSourceCodeOverride : this._vertexSourceCode,
```

#### 317. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3813-L3814` → after: `L3813-L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3813-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3813-L3814) · [Before (L3813-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3813-L3814)

```diff
-             existingPipelineContext: FF ? cF : null,
-             vertex: sF,
+             existingPipelineContext: ss ? Ms : null,
+             vertex: as,
```

#### 318. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3834` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3834) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3834)

```diff
-         let sF = null;
+         let as = null;
```

#### 319. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3840` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3840) · [Before (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3840)

```diff
-             KF.length >= cF && (sF = `Offending line [${cF}] in ${IF?"fragment":"vertex"} code: ${KF[cF-1]}`)
+             Ps.length >= Ms && (as = `Offending line [${Ms}] in ${qs?"fragment":"vertex"} code: ${Ps[Ms-1]}`)
```

#### 320. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3843` → after: `L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3843) · [Before (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3843)

```diff
-         return [FF, sF]
+         return [ss, as]
```

#### 321. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3850` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3850) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3850)

```diff
-         if (sF.e.Error("Unable to compile effect:"), sF.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sF.e.Error(`Attributes: ${IF.join(" ")}`), sF.e.Error("Defines:\n" + this.defines), bF.LogShaderCodeOnCompilationError) {
+         if (as.e.Error("Unable to compile effect:"), as.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), as.e.Error(`Attributes: ${qs.join(" ")}`), as.e.Error("Defines:\n" + this.defines), vs.LogShaderCodeOnCompilationError) {
```

#### 322. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3853` → after: `L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3853) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3853)

```diff
-           this._pipelineContext?._getVertexShaderCode() && ([FF, cF] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), FF && (sF.e.Error("Vertex code:"), sF.e.Error(FF))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
+           this._pipelineContext?._getVertexShaderCode() && ([ss, Ms] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ss && (as.e.Error("Vertex code:"), as.e.Error(ss))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
```

#### 323. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3855` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3855) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3855)

```diff
-         sF.e.Error("Error: " + this._compilationError);
+         as.e.Error("Error: " + this._compilationError);
```

#### 324. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3862` → after: `L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3862) · [Before (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3862)

```diff
-         cF && (this._pipelineContext = cF, this._isReady = !0, AF()), KF ? (this._pipelineContext = null, KF.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sF.e.Error("Trying next fallback."), this.defines = KF.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
+         Ms && (this._pipelineContext = Ms, this._isReady = !0, Ys()), Ps ? (this._pipelineContext = null, Ps.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, as.e.Error("Trying next fallback."), this.defines = Ps.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
```

#### 325. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3881-L3882` → after: `L3881-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3881-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3881-L3882) · [Before (L3881-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3881-L3882)

```diff
-           let sF = 0;
-           for (const FF of this._samplerList) this._samplers[FF] = sF, sF += 1
+           let as = 0;
+           for (const ss of this._samplerList) this._samplers[ss] = as, as += 1
```

#### 326. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3902-L3903` → after: `L3902-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3902-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3902-L3903) · [Before (L3902-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3902-L3903)

```diff
-       setInt4(FF, cF, IF, KF, sF) {
-         return this._pipelineContext.setInt4(FF, cF, IF, KF, sF), this
+       setInt4(ss, Ms, qs, Ps, as) {
+         return this._pipelineContext.setInt4(ss, Ms, qs, Ps, as), this
```

#### 327. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3926-L3927` → after: `L3926-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L3926-L3927) · [Before (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L3926-L3927)

```diff
-       setUInt4(FF, cF, IF, KF, sF) {
-         return this._pipelineContext.setUInt4(FF, cF, IF, KF, sF), this
+       setUInt4(ss, Ms, qs, Ps, as) {
+         return this._pipelineContext.setUInt4(ss, Ms, qs, Ps, as), this
```

#### 328. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4001-L4002` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4001-L4002) · [Before (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4001-L4002)

```diff
-       setFloat4(FF, cF, IF, KF, sF) {
-         return this._pipelineContext.setFloat4(FF, cF, IF, KF, sF), this
+       setFloat4(ss, Ms, qs, Ps, as) {
+         return this._pipelineContext.setFloat4(ss, Ms, qs, Ps, as), this
```

#### 329. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4022` → after: `L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4022) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4022)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, uF.i)(this._pipelineContext), this._engine._r … [truncated]
+         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, bs.j)(this._pipelineContext), this._engine._r … [truncated]
```

#### 330. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4026` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4026) · [Before (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4026)

```diff
-         cF && (AF.e.GetShadersStore(KF)[`${FF}PixelShader`] = cF), IF && (AF.e.GetShadersStore(KF)[`${FF}VertexShader`] = IF)
+         Ms && (Ys.e.GetShadersStore(Ps)[`${ss}PixelShader`] = Ms), qs && (Ys.e.GetShadersStore(Ps)[`${ss}VertexShader`] = qs)
```

#### 331. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4034` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4034) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4034)

```diff
-   43606: (FF, cF, IF) => {
+   43693: (ss, Ms, qs) => {
```

#### 332. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4036-L4038` → after: `L4036-L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4036-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4036-L4038) · [Before (L4036-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4036-L4038)

```diff
-       e: () => rF,
-       g: () => fF,
-       h: () => pF
+       b: () => zs,
+       c: () => Ws,
+       d: () => Qs
```

#### 333. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4040-L4046` → after: `L4040-L4046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4040-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4040-L4046) · [Before (L4040-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4040-L4046)

```diff
-     var KF = IF(43309),
-       sF = IF(40071),
-       AF = IF(40106),
-       uF = IF(43585);
-     const iF = new sF.e,
-       bF = new sF.e,
-       oF = new sF.e,
+     var Ps = qs(43372),
+       as = qs(40067),
+       Ys = qs(40110),
+       bs = qs(43671);
+     const gs = new as.c,
+       vs = new as.c,
+       Fs = new as.c,
```

#### 334. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4048` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4048) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4048)

```diff
-         vN: () => {},
+         kN: () => {},
```

#### 335. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4053-L4055` → after: `L4053-L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4053-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4053-L4055) · [Before (L4053-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4053-L4055)

```diff
-       const KF = IF.fuF(),
-         sF = cF.fuF();
-       for (let AF = 0; AF < 16; AF++) KF[AF] = sF[AF];
+       const Ps = qs.mbs(),
+         as = Ms.mbs();
+       for (let Ys = 0; Ys < 16; Ys++) Ps[Ys] = as[Ys];
```

#### 336. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4060` → after: `L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4060) · [Before (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4060)

```diff
-       return (0, AF.j)(cF, bF), GF(FF, bF, oF), (0, AF.j)(oF, IF), IF
+       return (0, Ys.i)(Ms, vs), Xs(ss, vs, Fs), (0, Ys.i)(Fs, qs), qs
```

#### 337. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4065-L4067` → after: `L4065-L4067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4065-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4065-L4067) · [Before (L4065-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4065-L4067)

```diff
-       const KF = IF.fuF(),
-         sF = cF.fuF();
-       for (let AF = 0; AF < 16; AF++) KF[AF] = sF[AF];
+       const Ps = qs.mbs(),
+         as = Ms.mbs();
+       for (let Ys = 0; Ys < 16; Ys++) Ps[Ys] = as[Ys];
```

#### 338. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4072` → after: `L4072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4072) · [Before (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4072)

```diff
-       return (0, AF.r)(QF(FF, cF, KF), IF, KF), KF
+       return (0, Ys.q)(os(ss, Ms, Ps), qs, Ps), Ps
```

#### 339. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4076` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4076) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4076)

```diff
-       return (0, AF.j)(IF, bF), (0, AF.r)(cF, bF, oF), GF(FF, oF, bF), QF(FF, IF, oF), (0, AF.r)(bF, oF, KF), KF
+       return (0, Ys.i)(qs, vs), (0, Ys.q)(Ms, vs, Fs), Xs(ss, Fs, vs), os(ss, qs, Fs), (0, Ys.q)(vs, Fs, Ps), Ps
```

#### 340. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4079-L4080` → after: `L4079-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4079-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4079-L4080) · [Before (L4079-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4079-L4080)

```diff
-     function BF(FF, cF, IF, KF, sF, uF) {
-       return (0, AF.j)(IF, bF), (0, AF.r)(cF, bF, oF), GF(FF, oF, bF), YF(FF, KF, sF, oF), (0, AF.r)(bF, oF, uF), uF
+     function is(ss, Ms, qs, Ps, as, bs) {
+       return (0, Ys.i)(qs, vs), (0, Ys.q)(Ms, vs, Fs), Xs(ss, Fs, vs), Bs(ss, Ps, as, Fs), (0, Ys.q)(vs, Fs, bs), bs
```

#### 341. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4084` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4084) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4084)

```diff
-       const IF = rF.vN();
+       const qs = zs.kN();
```

#### 342. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4101-L4106` → after: `L4101-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4101-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4101-L4106) · [Before (L4101-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4101-L4106)

```diff
-             const sF = FF.toLowerCase();
-             if (sF.startsWith("u_worldviewprojection")) return BF(KF, cF, IF.getTransformMatrix(), IF.getViewMatrix(), IF.getProjectionMatrix(), iF);
-             if (sF.startsWith("u_viewprojection")) return YF(KF, IF.getViewMatrix(), IF.getProjectionMatrix(), iF);
-             if (sF.startsWith("u_worldview")) return zF(KF, cF, IF.getViewMatrix(), iF);
-             if (sF.startsWith("u_world")) return GF(KF, cF, iF);
-             if (sF.startsWith("u_view")) return QF(KF, cF, iF)
+             const as = ss.toLowerCase();
+             if (as.startsWith("u_worldviewprojection")) return is(Ps, Ms, qs.getTransformMatrix(), qs.getViewMatrix(), qs.getProjectionMatrix(), gs);
+             if (as.startsWith("u_viewprojection")) return Bs(Ps, qs.getViewMatrix(), qs.getProjectionMatrix(), gs);
+             if (as.startsWith("u_worldview")) return Os(Ps, Ms, qs.getViewMatrix(), gs);
+             if (as.startsWith("u_world")) return Xs(Ps, Ms, gs);
+             if (as.startsWith("u_view")) return os(Ps, Ms, gs)
```

#### 343. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4111-L4112` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4111-L4112) · [Before (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4111-L4112)

```diff
-     const SF = uF.e,
-       VF = KF.d,
+     const ts = bs.c,
+       Gs = Ps.e,
```

#### 344. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4114` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4114) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4114)

```diff
-       RF = KF.d.prototype.setMatrix;
+       Us = Ps.e.prototype.setMatrix;
```

#### 345. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4117` → after: `L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4117) · [Before (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4117)

```diff
-       KF.d.prototype.setMatrix = RF, VF._setMatrixOverride = void 0, SF.prototype._updateMatrixForUniform = tF, SF.prototype._updateMatrixForUniformOverride = void 0
+       Ps.e.prototype.setMatrix = Us, Gs._setMatrixOverride = void 0, ts.prototype._updateMatrixForUniform = Zs, ts.prototype._updateMatrixForUniformOverride = void 0
```

#### 346. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4128` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4128) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4128)

```diff
-   43582: (FF, cF, IF) => {
+   43663: (ss, Ms, qs) => {
```

#### 347. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4130-L4131` → after: `L4130-L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4130-L4131) · [Before (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4130-L4131)

```diff
-       d: () => AF,
-       h: () => sF
+       e: () => Ys,
+       h: () => as
```

#### 348. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4133` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4133) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4133)

```diff
-     var KF = IF(43577);
+     var Ps = qs(43660);
```

#### 349. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4135-L4136` → after: `L4135-L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4135-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4135-L4136) · [Before (L4135-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4135-L4136)

```diff
-     function sF(FF, cF) {
-       cF.WHITEBALANCE && FF.push("whiteBalanceMatrix"), cF.EXPOSURE && FF.push("exposureLinear"), cF.CONTRAST && FF.push("contrast"), cF.COLORGRADING && FF.push("colorTransformSettings"), (cF.VIGNETTE || cF.DITHER) && FF.push("vInverseScreenSize"), cF.VIGNETTE && (FF.push("vignet … [truncated]
+     function as(ss, Ms) {
+       Ms.WHITEBALANCE && ss.push("whiteBalanceMatrix"), Ms.EXPOSURE && ss.push("exposureLinear"), Ms.CONTRAST && ss.push("contrast"), Ms.COLORGRADING && ss.push("colorTransformSettings"), (Ms.VIGNETTE || Ms.DITHER) && ss.push("vInverseScreenSize"), Ms.VIGNETTE && (ss.push("vignet … [truncated]
```

#### 350. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4143` → after: `L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4143) · [Before (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4143)

```diff
-   43573: (FF, cF, IF) => {
+   43652: (ss, Ms, qs) => {
```

#### 351. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4145-L4146` → after: `L4145-L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4145-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4145-L4146) · [Before (L4145-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4145-L4146)

```diff
-       e: () => CF,
-       f: () => qF
+       b: () => Hs,
+       d: () => Is
```

#### 352. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4148-L4153` → after: `L4148-L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4148-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4148-L4153) · [Before (L4148-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4148-L4153)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40097),
-       uF = IF(40184),
-       iF = IF(40104),
-       bF = IF(40071);
+     var Ps = qs(43529),
+       as = qs(43533),
+       Ys = qs(40093),
+       bs = qs(40196),
+       gs = qs(40101),
+       vs = qs(40067);
```

#### 353. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4191) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4191)

```diff
-       const IF = Number.isNaN(FF) ? rF : Math.max(FF, rF),
+       const qs = Number.isNaN(ss) ? zs : Math.max(ss, zs),
```

#### 354. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4193` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/313.js#L4193) · [Before (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/313.js#L4193)

```diff
-       let sF = 0,
+       let as = 0,
```
