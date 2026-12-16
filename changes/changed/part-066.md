# Changed — Bundle Modifications Report (Part 066 / 145)

- **Updated at**: `2026-12-17T02:47 JST`
- **Part**: `66 / 145` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (kqlyxh.90a31328 → awn0ps.888c7eee · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (1993 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1579. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23947-L23956` → after: `L23947-L23956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23947-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23947-L23956) · [Before (L23947-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23947-L23956)

```diff
-           JI.normalize(), this.rotationQuaternion || (this.rotationQuaternion = xI.i.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.PB(0));
-           const pI = xI.p.pC[0],
-             rI = xI.p.pC[1],
-             mI = xI.p.pC[2],
-             EI = xI.p.Quaternion[0],
-             gI = xI.p.Matrix[0],
-             wI = xI.p.Matrix[1],
-             MI = xI.p.Matrix[2],
-             uI = xI.p.Matrix[3];
-           return II.subtractToRef(this.position, pI), xI.e.TranslationToRef(pI.x, pI.y, pI.z, gI), xI.e.TranslationToRef(-pI.x, -pI.y, -pI.z, wI), xI.e.RotationAxisToRef(JI, iI, MI), wI.multiplyToRef(MI, uI), uI.multiplyToRef(gI, uI), uI.decompose(rI, EI, mI), this.position.addIn … [truncated]
+           Pw.normalize(), this.rotationQuaternion || (this.rotationQuaternion = tw.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.BX(0));
+           const Fw = tw.m.FY[0],
+             Dw = tw.m.FY[1],
+             uw = tw.m.FY[2],
+             jw = tw.m.Quaternion[0],
+             pw = tw.m.Matrix[0],
+             ow = tw.m.Matrix[1],
+             Lw = tw.m.Matrix[2],
+             Kw = tw.m.Matrix[3];
+           return ww.subtractToRef(this.position, Fw), tw.d.TranslationToRef(Fw.x, Fw.y, Fw.z, pw), tw.d.TranslationToRef(-Fw.x, -Fw.y, -Fw.z, ow), tw.d.RotationAxisToRef(Pw, Uw, Lw), ow.multiplyToRef(Lw, Kw), Kw.multiplyToRef(pw, Kw), Kw.decompose(Dw, jw, uw), this.position.addIn … [truncated]
```

#### 1580. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23969-L23971` → after: `L23969-L23971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23969-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23969-L23971) · [Before (L23969-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23969-L23971)

```diff
-           this.rotationQuaternion ? pI = this.rotationQuaternion : (pI = xI.p.Quaternion[1], xI.i.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, pI));
-           const rI = xI.p.Quaternion[0];
-           return xI.i.RotationYawPitchRollToRef(JI, II, iI, rI), pI.multiplyInPlace(rI), this.rotationQuaternion || pI.toEulerAnglesToRef(this.rotation), this
+           this.rotationQuaternion ? Fw = this.rotationQuaternion : (Fw = tw.m.Quaternion[1], tw.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Fw));
+           const Dw = tw.m.Quaternion[0];
+           return tw.f.RotationYawPitchRollToRef(Pw, ww, Uw, Dw), Fw.multiplyInPlace(Dw), this.rotationQuaternion || Fw.toEulerAnglesToRef(this.rotation), this
```

#### 1581. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23983` → after: `L23983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23983) · [Before (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23983)

```diff
-           const pI = this.k_().getRenderId();
+           const Fw = this.K4().getRenderId();
```

#### 1582. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23985` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23985) · [Before (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23985)

```diff
-           iI = iI || this.k_().activeCamera, this._updateCache();
+           Uw = Uw || this.K4().activeCamera, this._updateCache();
```

#### 1583. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23993` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23993) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23993)

```diff
-             wI = II._TmpTranslation, wI.WiI(this._position.x + JI[12], this._position.y + JI[13], this._position.z + JI[14])
+             ow = ww._TmpTranslation, ow.dUw(this._position.x + Pw[12], this._position.y + Pw[13], this._position.z + Pw[14])
```

#### 1584. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23995` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23995) · [Before (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23995)

```diff
-           if (EI.WiI(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
+           if (jw.dUw(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
```

#### 1585. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23997` → after: `L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23997) · [Before (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23997)

```diff
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(xI.i.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.WiI(0, 0, 0))
+               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(tw.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.dUw(0, 0, 0))
```

#### 1586. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23999` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L23999) · [Before (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L23999)

```diff
-           } else gI = II._TmpRotation, xI.i.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, gI);
+           } else pw = ww._TmpRotation, tw.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, pw);
```

#### 1587. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24001-L24005` → after: `L24001-L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24001-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24001-L24005) · [Before (L24001-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24001-L24005)

```diff
-             const II = xI.p.Matrix[1];
-             xI.e.ScalingToRef(EI.x, EI.y, EI.z, II);
-             const JI = xI.p.Matrix[0];
-             gI.toRotationMatrix(JI), this._pivotMatrix.multiplyToRef(II, xI.p.Matrix[4]), xI.p.Matrix[4].multiplyToRef(JI, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else xI.e.ComposeToRef(EI, gI, wI, this._localMatrix);
+             const ww = tw.m.Matrix[1];
+             tw.d.ScalingToRef(jw.x, jw.y, jw.z, ww);
+             const Pw = tw.m.Matrix[0];
+             pw.toRotationMatrix(Pw), this._pivotMatrix.multiplyToRef(ww, tw.m.Matrix[4]), tw.m.Matrix[4].multiplyToRef(Pw, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
+           } else tw.d.ComposeToRef(jw, pw, ow, this._localMatrix);
```

#### 1588. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24010-L24015` → after: `L24010-L24015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24010-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24010-L24015) · [Before (L24010-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24010-L24015)

```diff
-                 II.getSkeleton().prepare(), II.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), xI.p.Matrix[7])
-               } else xI.p.Matrix[7].WU(mI.getWorldMatrix());
-               const JI = xI.p.pC[5],
-                 iI = xI.p.pC[6],
-                 pI = xI.p.Quaternion[0];
-               xI.p.Matrix[7].decompose(iI, pI, JI), xI.e.ScalingToRef(iI.x, iI.y, iI.z, xI.p.Matrix[7]), xI.p.Matrix[7].setTranslation(JI), II.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(pI, JI), this._localMatrix.setTranslation(JI)), this._local … [truncated]
+                 ww.getSkeleton().prepare(), ww.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), tw.m.Matrix[7])
+               } else tw.m.Matrix[7].cV(uw.getWorldMatrix());
+               const Pw = tw.m.FY[5],
+                 Uw = tw.m.FY[6],
+                 Fw = tw.m.Quaternion[0];
+               tw.m.Matrix[7].decompose(Uw, Fw, Pw), tw.d.ScalingToRef(Uw.x, Uw.y, Uw.z, tw.m.Matrix[7]), tw.m.Matrix[7].setTranslation(Pw), ww.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Fw, Pw), this._localMatrix.setTranslation(Pw)), this._local … [truncated]
```

#### 1589. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24018` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24018) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24018)

```diff
-               II.getSkeleton().prepare(), this._localMatrix.multiplyToRef(II.getFinalMatrix(), xI.p.Matrix[6]), xI.p.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
+               ww.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ww.getFinalMatrix(), tw.m.Matrix[6]), tw.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
```

#### 1590. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24021` → after: `L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24021) · [Before (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24021)

```diff
-           } else this._worldMatrix.WU(this._localMatrix);
+           } else this._worldMatrix.cV(this._localMatrix);
```

#### 1591. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24024` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24024) · [Before (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24024)

```diff
-               const JI = xI.p.pC[0];
+               const Pw = tw.m.FY[0];
```

#### 1592. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24027-L24029` → after: `L24027-L24029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24027-L24029) · [Before (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24027-L24029)

```diff
-               this._worldMatrix.invertToRef(xI.p.Matrix[1]);
-               const rI = xI.p.pC[1];
-               xI.v.TransformCoordinatesToRef(pI, xI.p.Matrix[1], rI), rI.normalize();
+               this._worldMatrix.invertToRef(tw.m.Matrix[1]);
+               const Dw = tw.m.FY[1];
+               tw.o.TransformCoordinatesToRef(Fw, tw.m.Matrix[1], Dw), Dw.normalize();
```

#### 1593. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24033-L24037` → after: `L24033-L24037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24033-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24033-L24037) · [Before (L24033-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24033-L24037)

```diff
-               if (xI.i.RotationYawPitchRollToRef(mI, gI, 0, xI.p.Quaternion[0]), (this.billboardMode & II.BILLBOARDMODE_ALL) !== II.BILLBOARDMODE_ALL) {
-                 const JI = xI.p.pC[1];
-                 xI.p.Quaternion[0].toEulerAnglesToRef(JI), (this.billboardMode & II.BILLBOARDMODE_X) !== II.BILLBOARDMODE_X && (JI.x = 0), (this.billboardMode & II.BILLBOARDMODE_Y) !== II.BILLBOARDMODE_Y && (JI.y = 0), (this.billboardMode & II.BILLBOARDMODE_Z) !== II.BILLBOARDMOD … [truncated]
-               } else xI.e.FromQuaternionToRef(xI.p.Quaternion[0], xI.p.Matrix[0]);
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xI.p.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xI.p.pC[0])
+               if (tw.f.RotationYawPitchRollToRef(uw, pw, 0, tw.m.Quaternion[0]), (this.billboardMode & ww.BILLBOARDMODE_ALL) !== ww.BILLBOARDMODE_ALL) {
+                 const Pw = tw.m.FY[1];
+                 tw.m.Quaternion[0].toEulerAnglesToRef(Pw), (this.billboardMode & ww.BILLBOARDMODE_X) !== ww.BILLBOARDMODE_X && (Pw.x = 0), (this.billboardMode & ww.BILLBOARDMODE_Y) !== ww.BILLBOARDMODE_Y && (Pw.y = 0), (this.billboardMode & ww.BILLBOARDMODE_Z) !== ww.BILLBOARDMOD … [truncated]
+               } else tw.d.FromQuaternionToRef(tw.m.Quaternion[0], tw.m.Matrix[0]);
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(tw.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(tw.m.FY[0])
```

#### 1594. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24039-L24045` → after: `L24039-L24045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24039-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24039-L24045) · [Before (L24039-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24039-L24045)

```diff
-               const JI = xI.p.pC[0];
-               this._worldMatrix.getTranslationToRef(JI), xI.p.Matrix[1].WU(iI.getViewMatrix());
-               const pI = this.k_().useRightHandedSystem;
-               if (pI && xI.p.Matrix[1].multiplyToRef(II._TmpRHRestore, xI.p.Matrix[1]), xI.p.Matrix[1].setTranslationFromFloats(0, 0, 0), xI.p.Matrix[1].invertToRef(xI.p.Matrix[0]), (this.billboardMode & II.BILLBOARDMODE_ALL) !== II.BILLBOARDMODE_ALL) {
-                 xI.p.Matrix[0].decompose(void 0, xI.p.Quaternion[0], void 0);
-                 const JI = xI.p.pC[1];
-                 xI.p.Quaternion[0].toEulerAnglesToRef(JI), (this.billboardMode & II.BILLBOARDMODE_X) !== II.BILLBOARDMODE_X && (JI.x = 0), (this.billboardMode & II.BILLBOARDMODE_Y) !== II.BILLBOARDMODE_Y && (JI.y = 0), (this.billboardMode & II.BILLBOARDMODE_Z) !== II.BILLBOARDMOD … [truncated]
+               const Pw = tw.m.FY[0];
+               this._worldMatrix.getTranslationToRef(Pw), tw.m.Matrix[1].cV(Uw.getViewMatrix());
+               const Fw = this.K4().useRightHandedSystem;
+               if (Fw && tw.m.Matrix[1].multiplyToRef(ww._TmpRHRestore, tw.m.Matrix[1]), tw.m.Matrix[1].setTranslationFromFloats(0, 0, 0), tw.m.Matrix[1].invertToRef(tw.m.Matrix[0]), (this.billboardMode & ww.BILLBOARDMODE_ALL) !== ww.BILLBOARDMODE_ALL) {
+                 tw.m.Matrix[0].decompose(void 0, tw.m.Quaternion[0], void 0);
+                 const Pw = tw.m.FY[1];
+                 tw.m.Quaternion[0].toEulerAnglesToRef(Pw), (this.billboardMode & ww.BILLBOARDMODE_X) !== ww.BILLBOARDMODE_X && (Pw.x = 0), (this.billboardMode & ww.BILLBOARDMODE_Y) !== ww.BILLBOARDMODE_Y && (Pw.y = 0), (this.billboardMode & ww.BILLBOARDMODE_Z) !== ww.BILLBOARDMOD … [truncated]
```

#### 1595. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24047-L24048` → after: `L24047-L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24047-L24048) · [Before (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24047-L24048)

```diff
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xI.p.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xI.p.pC[0])
-             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : mI && mI._nonUniformScaling ? this._updateNonUniformScalingState(mI._nonUniformScaling) : this._up … [truncated]
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(tw.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(tw.m.FY[0])
+             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : uw && uw._nonUniformScaling ? this._updateNonUniformScalingState(uw._nonUniformScaling) : this._up … [truncated]
```

#### 1596. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24058` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24058) · [Before (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24058)

```diff
-                 const II = xI.p.Matrix[0];
+                 const ww = tw.m.Matrix[0];
```

#### 1597. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24060-L24061` → after: `L24060-L24061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24060-L24061) · [Before (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24060-L24061)

```diff
-                 const JI = xI.p.Quaternion[0];
-                 II.decompose(iI.Gx, JI, iI.position), iI.rotationQuaternion ? iI.rotationQuaternion.WU(JI) : JI.toEulerAnglesToRef(iI.rotation)
+                 const Pw = tw.m.Quaternion[0];
+                 ww.decompose(Uw.xt, Pw, Uw.position), Uw.rotationQuaternion ? Uw.rotationQuaternion.cV(Pw) : Pw.toEulerAnglesToRef(Uw.rotation)
```

#### 1598. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24065` → after: `L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24065) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24065)

```diff
-           this.Gx.WiI(1, 1, 1), this.position.WiI(0, 0, 0), this.rotation.WiI(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = xI.i.Identity()), this._worldMatrix = xI.e.Identity()
+           this.xt.dUw(1, 1, 1), this.position.dUw(0, 0, 0), this.rotation.dUw(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = tw.f.Identity()), this._worldMatrix = tw.d.Identity()
```

#### 1599. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24076` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24076) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24076)

```diff
-           return II || (II = this.k_().activeCamera), xI.v.TransformCoordinates(this.getAbsolutePosition(), II.getViewMatrix())
+           return ww || (ww = this.K4().activeCamera), tw.o.TransformCoordinates(this.getAbsolutePosition(), ww.getViewMatrix())
```

#### 1600. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24080` → after: `L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24080) · [Before (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24080)

```diff
-           return II || (II = this.k_().activeCamera), this.getAbsolutePosition().subtract(II.globalPosition).length()
+           return ww || (ww = this.K4().activeCamera), this.getAbsolutePosition().subtract(ww.globalPosition).length()
```

#### 1601. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24083` → after: `L24083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24083) · [Before (L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24083)

```diff
-           const rI = MI.c.Clone((() => new II(JI, this.k_())), this);
+           const Dw = Lw.c.Clone((() => new ww(Pw, this.K4())), this);
```

#### 1602. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24095` → after: `L24095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24095) · [Before (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24095)

```diff
-           return JI.type = this.getClassName(), JI.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(JI), JI.localMatrix = this.getPivotMatrix().NiI(), JI.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (JI.prI = !0), MI.c.AppendSerializedAnimatio … [truncated]
+           return Pw.type = this.getClassName(), Pw.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Pw), Pw.localMatrix = this.getPivotMatrix().sUw(), Pw.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Pw.rFw = !0), Lw.c.AppendSerializedAnimatio … [truncated]
```

#### 1603. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24103` → after: `L24103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24103) · [Before (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24103)

```diff
-           if (this.k_().stopAnimation(this), this.k_().removeTransformNode(this), this._parentContainer) {
+           if (this.K4().stopAnimation(this), this.K4().removeTransformNode(this), this._parentContainer) {
```

#### 1604. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24119` → after: `L24119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24119) · [Before (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24119)

```diff
-           JI && (this.rotationQuaternion ? (rI = this.rotationQuaternion.clone(), this.rotationQuaternion.WiI(0, 0, 0, 1)) : this.rotation && (pI = this.rotation.clone(), this.rotation.WiI(0, 0, 0)));
+           Pw && (this.rotationQuaternion ? (Dw = this.rotationQuaternion.clone(), this.rotationQuaternion.dUw(0, 0, 0, 1)) : this.rotation && (Fw = this.rotation.clone(), this.rotation.dUw(0, 0, 0)));
```

#### 1605. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24125` → after: `L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24125) · [Before (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24125)

```diff
-           return this.Gx.scaleInPlace(wI), JI && (this.rotationQuaternion && rI ? this.rotationQuaternion.WU(rI) : this.rotation && pI && this.rotation.WU(pI)), this
+           return this.xt.scaleInPlace(ow), Pw && (this.rotationQuaternion && Dw ? this.rotationQuaternion.cV(Dw) : this.rotation && Fw && this.rotation.cV(Fw)), this
```

#### 1606. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24132` → after: `L24132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24132) · [Before (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24132)

```diff
-         JI = [(0, wI.J)("position")], iI = [(0, wI.J)("rotation")], pI = [(0, wI.D)("rotationQuaternion")], rI = [(0, wI.J)("Gx")], mI = [(0, wI.L)("billboardMode")], EI = [(0, wI.L)()], eI = [(0, wI.L)("infiniteDistance")], PI = [(0, wI.L)()], DI = [(0, wI.L)()], (0, gI.g)(null, … [truncated]
+         Pw = [(0, ow.A)("position")], Uw = [(0, ow.A)("rotation")], Fw = [(0, ow.v)("rotationQuaternion")], Dw = [(0, ow.A)("xt")], uw = [(0, ow.D)("billboardMode")], jw = [(0, ow.D)()], Qw = [(0, ow.D)("infiniteDistance")], hw = [(0, ow.D)()], Ew = [(0, ow.D)()], (0, pw.g)(null, … [truncated]
```

#### 1607. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24255` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24255) · [Before (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24255)

```diff
-       })(), II.BILLBOARDMODE_NONE = 0, II.BILLBOARDMODE_X = 1, II.BILLBOARDMODE_Y = 2, II.BILLBOARDMODE_Z = 4, II.BILLBOARDMODE_ALL = 7, II.BILLBOARDMODE_USE_POSITION = 128, II.BillboardUseParentOrientation = !1, II._TmpRotation = xI.i.Zero(), II._TmpScaling = xI.v.Zero(), II._Tm … [truncated]
+       })(), ww.BILLBOARDMODE_NONE = 0, ww.BILLBOARDMODE_X = 1, ww.BILLBOARDMODE_Y = 2, ww.BILLBOARDMODE_Z = 4, ww.BILLBOARDMODE_ALL = 7, ww.BILLBOARDMODE_USE_POSITION = 128, ww.BillboardUseParentOrientation = !1, ww._TmpRotation = tw.f.Zero(), ww._TmpScaling = tw.o.Zero(), ww._Tm … [truncated]
```

#### 1608. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24260` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24260) · [Before (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24260)

```diff
-       if (II.localMatrix ? pI.setPreTransformMatrix(xI.e.FromArray(II.localMatrix)) : II.pivotMatrix && pI.setPivotMatrix(xI.e.FromArray(II.pivotMatrix)), pI.Iy(II.isEnabled), pI._waitingParsedUniqueId = II.uniqueId, void 0 !== II.parentId && (pI._waitingParentId = II.parentId),  … [truncated]
+       if (ww.localMatrix ? Fw.setPreTransformMatrix(tw.d.FromArray(ww.localMatrix)) : ww.pivotMatrix && Fw.setPivotMatrix(tw.d.FromArray(ww.pivotMatrix)), Fw.XM(ww.isEnabled), Fw._waitingParsedUniqueId = ww.uniqueId, void 0 !== ww.parentId && (Fw._waitingParentId = ww.parentId),  … [truncated]
```

#### 1609. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24263` → after: `L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24263) · [Before (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24263)

```diff
-             rI = (0, eI.e)("BABYLON.Animation");
+             Dw = (0, Qw.b)("BABYLON.Animation");
```

#### 1610. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24266` → after: `L24266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24266) · [Before (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24266)

```diff
-         kI.c.ParseAnimationRanges(pI, II, JI)
+         ew.d.ParseAnimationRanges(Fw, ww, Pw)
```

#### 1611. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24274` → after: `L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24274) · [Before (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24274)

```diff
-     }(pI = DI.prototype).PrI ?? (pI.PrI = (0, PI.g)("TransformNode", "PrI")), (rI = DI.prototype).applyImpulse ?? (rI.applyImpulse = (0, PI.g)("TransformNode", "applyImpulse")), (mI = DI.prototype).applyAngularImpulse ?? (mI.applyAngularImpulse = (0, PI.g)("TransformNode", "apply … [truncated]
+     }(Fw = Ew.prototype).pDw ?? (Fw.pDw = (0, hw.g)("TransformNode", "pDw")), (Dw = Ew.prototype).applyImpulse ?? (Dw.applyImpulse = (0, hw.g)("TransformNode", "applyImpulse")), (uw = Ew.prototype).applyAngularImpulse ?? (uw.applyAngularImpulse = (0, hw.g)("TransformNode", "apply … [truncated]
```

#### 1612. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24276` → after: `L24276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24276) · [Before (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24276)

```diff
-   43613: (II, JI, iI) => {
+   43087: (ww, Pw, Uw) => {
```

#### 1613. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24288-L24289` → after: `L24288-L24289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24288-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24288-L24289) · [Before (L24288-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24288-L24289)

```diff
-       h: () => rI,
-       k: () => EI
+       i: () => Dw,
+       l: () => jw
```

#### 1614. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24314` → after: `L24314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24314) · [Before (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24314)

```diff
-   44032: (II, JI, iI) => {
+   43520: (ww, Pw, Uw) => {
```

#### 1615. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24367` → after: `L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24367) · [Before (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24367)

```diff
-       b: () => rI,
+       d: () => Dw,
```

#### 1616. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24370` → after: `L24370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24370) · [Before (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24370)

```diff
-       k: () => EI
+       m: () => jw
```

#### 1617. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24373` → after: `L24373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24373) · [Before (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24373)

```diff
-   43648: (II, JI, iI) => {
+   43126: (ww, Pw, Uw) => {
```

#### 1618. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24376` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24376) · [Before (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24376)

```diff
-       e: () => MI
+       h: () => Lw
```

#### 1619. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24394` → after: `L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24394) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24394)

```diff
-       return "function" === typeof II ? II : II?.constructor
+       return "function" === typeof ww ? ww : ww?.constructor
```

#### 1620. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24398` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24398) · [Before (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24398)

```diff
-       if (!II) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(EI)}) polyfill must run before decorated classes are evaluated.`);
+       if (!ww) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(jw)}) polyfill must run before decorated classes are evaluated.`);
```

#### 1621. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24419` → after: `L24419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24419) · [Before (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24419)

```diff
-   43642: (II, JI, iI) => {
+   43117: (ww, Pw, Uw) => {
```

#### 1622. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24421` → after: `L24421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24421) · [Before (L24421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24421)

```diff
-       B: () => kI,
+       A: () => tw,
```

#### 1623. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24423-L24431` → after: `L24423-L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24423-L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24423-L24430) · [Before (L24423-L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24423-L24431)

```diff
-       G: () => gI,
-       I: () => uI,
-       J: () => xI,
-       L: () => EI,
-       e: () => mI,
-       h: () => HI,
-       l: () => eI,
-       o: () => wI,
-       s: () => PI,
+       b: () => uw,
+       f: () => Ww,
+       j: () => Qw,
+       k: () => ow,
+       n: () => hw,
+       p: () => Lw,
+       q: () => Zw,
+       r: () => ew,
```

#### 1624. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24433` → after: `L24432-L24433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24432-L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24432-L24433) · [Before (L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24433)

```diff
-       y: () => LI
+       w: () => pw,
+       z: () => Kw
```

#### 1625. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24435` → after: `L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24435) · [Before (L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24435)

```diff
-     var pI = iI(43648);
+     var Fw = Uw(43126);
```

#### 1626. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24538` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24538) · [Before (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24538)

```diff
-   43662: (II, JI, iI) => {
+   43140: (ww, Pw, Uw) => {
```

#### 1627. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24542-L24546` → after: `L24542-L24546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24542-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24542-L24546) · [Before (L24542-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24542-L24546)

```diff
-     var pI = iI(43498),
-       rI = iI(43670),
-       mI = iI(43672),
-       EI = iI(43596),
-       gI = iI(43648);
+     var Fw = Uw(42965),
+       Dw = Uw(43142),
+       uw = Uw(43146),
+       jw = Uw(43082),
+       pw = Uw(43126);
```

#### 1628. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24550-L24551` → after: `L24550-L24551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24550-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24550-L24551) · [Before (L24550-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24550-L24551)

```diff
-       rI.e && rI.e.HasTags(JI) && rI.e.AddTagsTo(mI, rI.e.GetTags(JI, !0));
-       const EI = (0, gI.e)(mI),
+       Dw.d && Dw.d.HasTags(Pw) && Dw.d.AddTagsTo(uw, Dw.d.GetTags(Pw, !0));
+       const jw = (0, pw.h)(uw),
```

#### 1629. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24565` → after: `L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24565) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24565)

```diff
-             pI.cloneTexturesOnlyOnce && wI[gI.uniqueId] ? mI[rI] = wI[gI.uniqueId] : (mI[rI] = iI || gI.isRenderTarget ? gI : gI.clone(), wI[gI.uniqueId] = mI[rI]);
+             Fw.cloneTexturesOnlyOnce && ow[pw.uniqueId] ? uw[Dw] = ow[pw.uniqueId] : (uw[Dw] = Uw || pw.isRenderTarget ? pw : pw.clone(), ow[pw.uniqueId] = uw[Dw]);
```

#### 1630. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24576` → after: `L24576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24576) · [Before (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24576)

```diff
-             mI[rI] = iI ? gI : gI.clone()
+             uw[Dw] = Uw ? pw : pw.clone()
```

#### 1631. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24592-L24593` → after: `L24592-L24593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24592-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24592-L24593) · [Before (L24592-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24592-L24593)

```diff
-         JI || (JI = {}), rI.e && (JI.tags = rI.e.GetTags(II));
-         const iI = (0, gI.e)(II);
+         Pw || (Pw = {}), Dw.d && (Pw.tags = Dw.d.GetTags(ww));
+         const Uw = (0, pw.h)(ww);
```

#### 1632. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24616` → after: `L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24616) · [Before (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24616)

```diff
-               JI[mI] = gI.NiI();
+               Pw[uw] = pw.sUw();
```

#### 1633. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24627` → after: `L24627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24627) · [Before (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24627)

```diff
-         const rI = (0, gI.e)(JI);
+         const Dw = (0, pw.h)(Pw);
```

#### 1634. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24642` → after: `L24642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24642) · [Before (L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24642)

```diff
-                 II[gI] = mI.b.FromArray(uI);
+                 ww[pw] = uw.e.FromArray(Kw);
```

#### 1635. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24648)

```diff
-                 II[gI] = EI.t.FromArray(uI);
+                 ww[pw] = jw.n.FromArray(Kw);
```

#### 1636. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24651` → after: `L24651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24651) · [Before (L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24651)

```diff
-                 II[gI] = EI.v.FromArray(uI);
+                 ww[pw] = jw.o.FromArray(Kw);
```

#### 1637. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24660` → after: `L24660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24660) · [Before (L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24660)

```diff
-                 II[gI] = mI.e.FromArray(uI);
+                 ww[pw] = uw.h.FromArray(Kw);
```

#### 1638. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24666` → after: `L24666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24666) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24666)

```diff
-                 II[gI] = EI.i.FromArray(uI);
+                 ww[pw] = jw.f.FromArray(Kw);
```

#### 1639. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24672` → after: `L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24672) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24672)

```diff
-                 II[gI] = EI.e.FromArray(uI);
+                 ww[pw] = jw.d.FromArray(Kw);
```

#### 1640. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24675` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24675) · [Before (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24675)

```diff
-                 II[gI] = EI.x.FromArray(uI)
+                 ww[pw] = jw.s.FromArray(Kw)
```

#### 1641. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24683` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24683) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24683)

```diff
-         return rI.e && rI.e.AddTagsTo(mI, JI.tags), MI.ParseProperties(JI, mI, iI, pI), mI
+         return Dw.d && Dw.d.AddTagsTo(uw, Pw.tags), Lw.ParseProperties(Pw, uw, Uw, Fw), uw
```

#### 1642. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24693` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24693) · [Before (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24693)

```diff
-       throw (0, pI.j)("ImageProcessingConfiguration")
+       throw (0, Fw.k)("ImageProcessingConfiguration")
```

#### 1643. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24695` → after: `L24695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24695) · [Before (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24695)

```diff
-       throw (0, pI.j)("FresnelParameters")
+       throw (0, Fw.k)("FresnelParameters")
```

#### 1644. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24697` → after: `L24697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24697) · [Before (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24697)

```diff
-       throw (0, pI.j)("ColorCurves")
+       throw (0, Fw.k)("ColorCurves")
```

#### 1645. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24699` → after: `L24699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24699) · [Before (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24699)

```diff
-       throw (0, pI.j)("Texture")
+       throw (0, Fw.k)("Texture")
```

#### 1646. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24702` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24702) · [Before (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24702)

```diff
-   43742: (II, JI, iI) => {
+   43212: (ww, Pw, Uw) => {
```

#### 1647. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24704` → after: `L24704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24704) · [Before (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24704)

```diff
-       b: () => mI
+       d: () => uw
```

#### 1648. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24706` → after: `L24706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24706) · [Before (L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24706)

```diff
-     var pI = iI(43461);
+     var Fw = Uw(42929);
```

#### 1649. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24739` → after: `L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24739) · [Before (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24739)

```diff
-             pI.e.Warn(wI.message)
+             Fw.b.Warn(ow.message)
```

#### 1650. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24745` → after: `L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24745) · [Before (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24745)

```diff
-   43498: (II, JI, iI) => {
+   42965: (ww, Pw, Uw) => {
```

#### 1651. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24750` → after: `L24750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24750) · [Before (L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24750)

```diff
-       j: () => rI
+       k: () => Dw
```

#### 1652. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24755` → after: `L24755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24755) · [Before (L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24755)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !pI[II]) return pI[II] = !0, `${II} needs to be imported before as it contains a side-effect required by your code.`
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Fw[ww]) return Fw[ww] = !0, `${ww} needs to be imported before as it contains a side-effect required by your code.`
```

#### 1653. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24765-L24766` → after: `L24765-L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24765-L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24765-L24766) · [Before (L24765-L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24765-L24766)

```diff
-           const iI = `${II}.${JI}`;
-           mI[iI] || (mI[iI] = !0, console.warn(`[Babylon.js] ${iI}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+           const Uw = `${ww}.${Pw}`;
+           uw[Uw] || (uw[Uw] = !0, console.warn(`[Babylon.js] ${Uw}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```

#### 1654. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24792` → after: `L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24792) · [Before (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24792)

```diff
-   43480: (II, JI, iI) => {
+   42946: (ww, Pw, Uw) => {
```

#### 1655. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24812` → after: `L24812-L24813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24812-L24813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24812-L24813) · [Before (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24812)

```diff
-       c: () => EI,
+       d: () => jw,
+       f: () => uw,
```

#### 1656. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24814-L24815` → after: `L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24815) · [Before (L24814-L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24814-L24815)

```diff
-       k: () => rI,
-       n: () => pI
+       k: () => Fw
```

#### 1657. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24818)

```diff
-   43687: (II, JI, iI) => {
+   43161: (ww, Pw, Uw) => {
```

#### 1658. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24820-L24822` → after: `L24820-L24822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24820-L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24820-L24822) · [Before (L24820-L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24820-L24822)

```diff
-       c: () => pI,
-       g: () => rI,
-       h: () => mI
+       e: () => Fw,
+       i: () => Dw,
+       m: () => uw
```

#### 1659. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24841` → after: `L24841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24841) · [Before (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24841)

```diff
-   43674: (II, JI, iI) => {
+   43155: (ww, Pw, Uw) => {
```

#### 1660. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24845-L24851` → after: `L24845-L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24845-L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24845-L24851) · [Before (L24845-L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24845-L24851)

```diff
-       j: () => FI,
-       n: () => cI,
-       o: () => KI,
-       q: () => yI,
-       r: () => jI,
-       u: () => nI,
-       w: () => hI
+       h: () => Mw,
+       k: () => dw,
+       l: () => Aw,
+       p: () => lw,
+       t: () => iw,
+       v: () => Hw,
+       z: () => sw
```

#### 1661. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24853-L24855` → after: `L24853-L24855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24853-L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24853-L24855) · [Before (L24853-L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24853-L24855)

```diff
-     var pI = iI(43679),
-       rI = iI(43480),
-       mI = iI(43440);
+     var Fw = Uw(43159),
+       Dw = Uw(42946),
+       uw = Uw(42913);
```

#### 1662. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24858-L24865` → after: `L24858-L24865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24858-L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24858-L24865) · [Before (L24858-L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24858-L24865)

```diff
-     var gI = iI(43687),
-       wI = iI(43693),
-       MI = iI(43446),
-       uI = iI(43495),
-       xI = iI(43507),
-       kI = iI(43461),
-       eI = iI(43515),
-       PI = iI(43701);
+     var pw = Uw(43161),
+       ow = Uw(43169),
+       Lw = Uw(42917),
+       Kw = Uw(42958),
+       tw = Uw(42967),
+       ew = Uw(42929),
+       Qw = Uw(42973),
+       hw = Uw(43171);
```

#### 1663. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24867` → after: `L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24867) · [Before (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24867)

```diff
-     class LI extends gI.h {
+     class Zw extends pw.m {
```

#### 1664. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24869` → after: `L24869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24869) · [Before (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24869)

```diff
-         super(II, gI.g.LoadFileError), this.name = "LoadFileError", gI.c._setPrototypeOf(this, LI.prototype), JI instanceof pI.c ? this.request = JI : this.file = JI
+         super(ww, pw.i.LoadFileError), this.name = "LoadFileError", pw.e._setPrototypeOf(this, Zw.prototype), Pw instanceof Fw.d ? this.request = Pw : this.file = Pw
```

#### 1665. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24872` → after: `L24872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24872) · [Before (L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24872)

```diff
-     class XI extends gI.h {
+     class gw extends pw.m {
```

#### 1666. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24874` → after: `L24874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24874) · [Before (L24874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24874)

```diff
-         super(II, gI.g.RequestFileError), this.request = JI, this.name = "RequestFileError", gI.c._setPrototypeOf(this, XI.prototype)
+         super(ww, pw.i.RequestFileError), this.request = Pw, this.name = "RequestFileError", pw.e._setPrototypeOf(this, gw.prototype)
```

#### 1667. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24877` → after: `L24877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24877) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24877)

```diff
-     class HI extends gI.h {
+     class Ww extends pw.m {
```

#### 1668. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24879` → after: `L24879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24879) · [Before (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24879)

```diff
-         super(II, gI.g.ReadFileError), this.file = JI, this.name = "ReadFileError", gI.c._setPrototypeOf(this, HI.prototype)
+         super(ww, pw.i.ReadFileError), this.file = Pw, this.name = "ReadFileError", pw.e._setPrototypeOf(this, Ww.prototype)
```

#### 1669. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24911` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24911) · [Before (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24911)

```diff
-           xI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : MI.c.LastCreatedEngine;
+           tw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Lw.d.LastCreatedEngine;
```

#### 1670. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24917` → after: `L24917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24917) · [Before (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24917)

```diff
-             const JI = II instanceof ArrayBuffer ? II : (0, PI.h)(II);
+             const Pw = ww instanceof ArrayBuffer ? ww : (0, hw.j)(ww);
```

#### 1671. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24934` → after: `L24934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24934) · [Before (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24934)

```diff
-             JI = II instanceof ArrayBuffer ? II : (0, PI.h)(II), mI = URL.createObjectURL(new Blob([JI], {
+             Pw = ww instanceof ArrayBuffer ? ww : (0, hw.j)(ww), uw = URL.createObjectURL(new Blob([Pw], {
```

#### 1672. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24937` → after: `L24937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24937) · [Before (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24937)

```diff
-           } else mI = `data:${gI};base64,` + (0, wI.h)(II);
+           } else uw = `data:${pw};base64,` + (0, ow.i)(ww);
```

#### 1673. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24942` → after: `L24942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24942) · [Before (L24942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24942)

```diff
-             iI(`Error while trying to load image: ${0===pI.indexOf("http")||pI.length<=128?pI:pI.slice(0,128)+"..."}`, JI)
+             Uw(`Error while trying to load image: ${0===Fw.indexOf("http")||Fw.length<=128?Fw:Fw.slice(0,128)+"..."}`, Pw)
```

#### 1674. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24987` → after: `L24987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24987) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24987)

```diff
-             if (II.blockedURI !== DI.src || "qx" === II.disposition) return;
+             if (ww.blockedURI !== Ew.src || "Wt" === ww.disposition) return;
```

#### 1675. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24989-L24990` → after: `L24989-L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24989-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24989-L24990) · [Before (L24989-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24989-L24990)

```diff
-             const JI = new Error(`CSP violation of policy ${II.effectiveDirective} ${II.blockedURI}. Current policy is ${II.originalPolicy}`);
-             MI.c.UseFallbackTexture = !1, eI(JI), kI && DI.src && URL.revokeObjectURL(DI.src), DI.src = ""
+             const Pw = new Error(`CSP violation of policy ${ww.effectiveDirective} ${ww.blockedURI}. Current policy is ${ww.originalPolicy}`);
+             Lw.d.UseFallbackTexture = !1, Qw(Pw), ew && Ew.src && URL.revokeObjectURL(Ew.src), Ew.src = ""
```

#### 1676. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24998` → after: `L24998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L24998) · [Before (L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L24998)

```diff
-             HI || KI || !pI.c.IsCustomRequestAvailable ? DI.src = mI : cI(mI, ((II, JI, iI) => {
+             Ww || Aw || !Fw.d.IsCustomRequestAvailable ? Ew.src = uw : dw(uw, ((ww, Pw, Uw) => {
```

#### 1677. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25000` → after: `L25000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25000) · [Before (L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25000)

```diff
-                   type: !gI && iI ? iI : gI
+                   type: !pw && Uw ? Uw : pw
```

#### 1678. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25041` → after: `L25041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25041) · [Before (L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25041)

```diff
-           rI(new HI(`Unable to read ${II.name}`, II))
+           Dw(new Ww(`Unable to read ${ww.name}`, ww))
```

#### 1679. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25070` → after: `L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25070) · [Before (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25070)

```diff
-             wI ? wI(void 0, gI) : kI.e.Error(gI.message || "Failed to parse the Data URL")
+             ow ? ow(void 0, pw) : ew.b.Error(pw.message || "Failed to parse the Data URL")
```

#### 1680. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25072` → after: `L25072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25072) · [Before (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25072)

```diff
-           return eI.b.SetImmediate((() => {
+           return Qw.c.SetImmediate((() => {
```

#### 1681. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25083` → after: `L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25083) · [Before (L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25083)

```diff
-         null !== EI && (EI ?? (EI = MI.c.LastCreatedScene?.offlineProvider)), II = qI.CleanUrl(II), II = qI.PreprocessUrl(II);
+         null !== jw && (jw ?? (jw = Lw.d.LastCreatedScene?.offlineProvider)), ww = nw.CleanUrl(ww), ww = nw.PreprocessUrl(ww);
```

#### 1682. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25091` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25091) · [Before (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25091)

```diff
-             let II, mI = new pI.c,
+             let ww, uw = new Fw.d,
```

#### 1683. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25104` → after: `L25104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25104) · [Before (L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25104)

```diff
-                 wI && mI ? wI(new XI(JI, mI)) : kI.e.Error(JI)
+                 ow && uw ? ow(new gw(Pw, uw)) : ew.b.Error(Pw)
```

#### 1684. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25115` → after: `L25115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25115) · [Before (L25115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25115)

```diff
-                       if (II && mI.removeEventListener("readystatechange", II), mI.status >= 200 && mI.status < 300 || 0 === mI.status && (!(0, rI.n)() || CI())) {
+                       if (ww && uw.removeEventListener("readystatechange", ww), uw.status >= 200 && uw.status < 300 || 0 === uw.status && (!(0, Dw.k)() || qw())) {
```

#### 1685. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25129` → after: `L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25129) · [Before (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25129)

```diff
-                         if (-1 !== II) return MI(), mI = new pI.c, void(EI = setTimeout((() => HI(kI + 1)), II))
+                         if (-1 !== ww) return Lw(), uw = new Fw.d, void(jw = setTimeout((() => Ww(ew + 1)), ww))
```

#### 1686. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25169` → after: `L25169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25169) · [Before (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25169)

```diff
-       return (0, wI.c)(II.split(",")[1])
+       return (0, ow.e)(ww.split(",")[1])
```

#### 1687. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25171` → after: `L25171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25171) · [Before (L25171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25171)

```diff
-     const VI = II => (0, wI.g)(II.split(",")[1]);
+     const Bw = ww => (0, ow.h)(ww.split(",")[1]);
```

#### 1688. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25221` → after: `L25221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25221) · [Before (L25221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25221)

```diff
-       GI || (GI = !0, WI(AI, VI, qI, FI, CI, cI, KI, yI, nI, hI), uI.e.loadFile = cI, uI.e.loadImage = KI, xI.m.loadFile = cI)
+       Sw || (Sw = !0, Yw(fw, Bw, nw, Mw, qw, dw, Aw, lw, Hw, sw), Kw.d.loadFile = dw, Kw.d.loadImage = Aw, tw.p.loadFile = dw)
```

#### 1689. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25224` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25224) · [Before (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25224)

```diff
-   43657: (II, JI, iI) => {
+   43131: (ww, Pw, Uw) => {
```

#### 1690. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25228` → after: `L25228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25228) · [Before (L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25228)

```diff
-         return ("x" === II ? JI : 3 & JI | 8).toString(16)
+         return ("x" === ww ? Pw : 3 & Pw | 8).toString(16)
```

#### 1691. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25232` → after: `L25232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25232) · [Before (L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25232)

```diff
-       b: () => pI
+       d: () => Fw
```

#### 1692. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25235` → after: `L25235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25235) · [Before (L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25235)

```diff
-   43710: (II, JI, iI) => {
+   43175: (ww, Pw, Uw) => {
```

#### 1693. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25238` → after: `L25238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25238) · [Before (L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25238)

```diff
-       g: () => mI,
+       d: () => uw,
```

#### 1694. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25294` → after: `L25294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25294) · [Before (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25294)

```diff
-   43744: (II, JI, iI) => {
+   43218: (ww, Pw, Uw) => {
```

#### 1695. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25298-L25299` → after: `L25298-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25298-L25299) · [Before (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25298-L25299)

```diff
-     var pI = iI(43461),
-       rI = iI(43627);
+     var Fw = Uw(42929),
+       Dw = Uw(43099);
```

#### 1696. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25303` → after: `L25303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25303) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25303)

```diff
-         const JI = (0, rI.e)(II);
+         const Pw = (0, Dw.b)(ww);
```

#### 1697. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25305` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25305) · [Before (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25305)

```diff
-         pI.e.Warn(II + " not found, you may have missed an import.");
+         Fw.b.Warn(ww + " not found, you may have missed an import.");
```

#### 1698. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25314` → after: `L25314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25314) · [Before (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25314)

```diff
-   43461: (II, JI, iI) => {
+   42929: (ww, Pw, Uw) => {
```

#### 1699. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25316` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25316) · [Before (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25316)

```diff
-       e: () => pI
+       b: () => Fw
```

#### 1700. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25337` → after: `L25337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25337) · [Before (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25337)

```diff
-         const JI = II => II < 10 ? "0" + II : "" + II,
+         const Pw = ww => ww < 10 ? "0" + ww : "" + ww,
```

#### 1701. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25352` → after: `L25352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25352) · [Before (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25352)

```diff
-         const wI = `<div style='color:${EI.color}'>${mI}</div><br>`;
+         const ow = `<div style='color:${jw.color}'>${uw}</div><br>`;
```

#### 1702. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25385` → after: `L25385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25385) · [Before (L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25385)

```diff
-   43440: (II, JI, iI) => {
+   42913: (ww, Pw, Uw) => {
```

#### 1703. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25521` → after: `L25521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25521) · [Before (L25521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25521)

```diff
-   43567: (II, JI, iI) => {
+   43044: (ww, Pw, Uw) => {
```

#### 1704. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25523` → after: `L25523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25523) · [Before (L25523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25523)

```diff
-       d: () => rI
+       c: () => Dw
```

#### 1705. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25525` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25525) · [Before (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25525)

```diff
-     var pI = iI(43532);
+     var Fw = Uw(42997);
```

#### 1706. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25579` → after: `L25579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25579) · [Before (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25579)

```diff
-   43532: (II, JI, iI) => {
+   42997: (ww, Pw, Uw) => {
```

#### 1707. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25583` → after: `L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25583) · [Before (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25583)

```diff
-     var pI = iI(43480);
+     var Fw = Uw(42946);
```

#### 1708. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25586` → after: `L25586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25586) · [Before (L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25586)

```diff
-         return (0, pI.n)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+         return (0, Fw.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 1709. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25590` → after: `L25590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25590) · [Before (L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25590)

```diff
-   44002: (II, JI, iI) => {
+   43489: (ww, Pw, Uw) => {
```

#### 1710. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25592` → after: `L25592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25592) · [Before (L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25592)

```diff
-       b: () => pI
+       d: () => Fw
```

#### 1711. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25629` → after: `L25629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25629) · [Before (L25629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25629)

```diff
-   43747: (II, JI, iI) => {
+   43224: (ww, Pw, Uw) => {
```

#### 1712. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25632` → after: `L25632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25632) · [Before (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25632)

```diff
-       d: () => pI
+       e: () => Fw
```

#### 1713. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25692` → after: `L25692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25692) · [Before (L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25692)

```diff
-   43693: (II, JI, iI) => {
+   43169: (ww, Pw, Uw) => {
```

#### 1714. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25694-L25696` → after: `L25694-L25696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25694-L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25694-L25696) · [Before (L25694-L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25694-L25696)

```diff
-       c: () => mI,
-       g: () => rI,
-       h: () => pI
+       e: () => uw,
+       h: () => Dw,
+       i: () => Fw
```

#### 1715. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25717` → after: `L25717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25717) · [Before (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25717)

```diff
-   43670: (II, JI, iI) => {
+   43142: (ww, Pw, Uw) => {
```

#### 1716. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25719` → after: `L25719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25719) · [Before (L25719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25719)

```diff
-       e: () => rI
+       d: () => Dw
```

#### 1717. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25798` → after: `L25798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25798) · [Before (L25798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25798)

```diff
-   43515: (II, JI, iI) => {
+   42973: (ww, Pw, Uw) => {
```

#### 1718. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25800-L25801` → after: `L25800-L25801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25800-L25801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25800-L25801) · [Before (L25800-L25801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25800-L25801)

```diff
-       b: () => rI,
-       f: () => EI
+       c: () => Dw,
+       d: () => jw
```

#### 1719. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25833` → after: `L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25833) · [Before (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25833)

```diff
-   43554: (II, JI, iI) => {
+   43028: (ww, Pw, Uw) => {
```

#### 1720. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25849` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25849) · [Before (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25849)

```diff
-       return JI - II > II - iI ? iI : JI
+       return Pw - ww > ww - Uw ? Uw : Pw
```

#### 1721. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25876-L25879` → after: `L25877-L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25877-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25877-L25879) · [Before (L25876-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25876-L25879)

```diff
-       i: () => wI,
-       l: () => pI,
-       n: () => rI,
-       r: () => mI
+       f: () => Fw,
+       j: () => Dw,
+       m: () => uw
```

#### 1722. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25882` → after: `L25882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25882) · [Before (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25882)

```diff
-   43740: (II, JI, iI) => {
+   43206: (ww, Pw, Uw) => {
```

#### 1723. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25884-L25885` → after: `L25884-L25885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25884-L25885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25884-L25885) · [Before (L25884-L25885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25884-L25885)

```diff
-       b: () => XI,
-       c: () => LI
+       e: () => gw,
+       f: () => Zw
```

#### 1724. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25887-L25898` → after: `L25887-L25898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25887-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25887-L25898) · [Before (L25887-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25887-L25898)

```diff
-     var pI, rI = iI(43440),
-       mI = iI(43480),
-       EI = iI(43461),
-       gI = iI(43742),
-       wI = iI(43532),
-       MI = iI(43498),
-       uI = iI(43679),
-       xI = iI(43446),
-       kI = iI(43674),
-       eI = iI(43515),
-       PI = iI(43744),
-       DI = iI(43657);
+     var Fw, Dw = Uw(42913),
+       uw = Uw(42946),
+       jw = Uw(42929),
+       pw = Uw(43212),
+       ow = Uw(42997),
+       Lw = Uw(42965),
+       Kw = Uw(43159),
+       tw = Uw(42917),
+       ew = Uw(43155),
+       Qw = Uw(42973),
+       hw = Uw(43218),
+       Ew = Uw(43131);
```

#### 1725. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25943` → after: `L25943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25943) · [Before (L25943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25943)

```diff
-         return xI.c.UseFallbackTexture
+         return tw.d.UseFallbackTexture
```

#### 1726. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25946` → after: `L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25946) · [Before (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25946)

```diff
-         xI.c.UseFallbackTexture = II
+         tw.d.UseFallbackTexture = ww
```

#### 1727. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25955` → after: `L25955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25955) · [Before (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25955)

```diff
-         return xI.c.FallbackTexture
+         return tw.d.FallbackTexture
```

#### 1728. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25958` → after: `L25958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25958) · [Before (L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25958)

```diff
-         xI.c.FallbackTexture = II
+         tw.d.FallbackTexture = ww
```

#### 1729. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25971` → after: `L25971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25971) · [Before (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25971)

```diff
-         eI.b.SetImmediate(II)
+         Qw.c.SetImmediate(ww)
```

#### 1730. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25981` → after: `L25981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25981) · [Before (L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25981)

```diff
-         return JI < 0 ? II : II.substring(JI + 1)
+         return Pw < 0 ? ww : ww.substring(Pw + 1)
```

#### 1731. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25986` → after: `L25986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L25986) · [Before (L25986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L25986)

```diff
-         return iI < 0 ? JI ? II : "" : II.substring(0, iI + 1)
+         return Uw < 0 ? Pw ? ww : "" : ww.substring(0, Uw + 1)
```

#### 1732. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26001` → after: `L26001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26001) · [Before (L26001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26001)

```diff
-         return !0 === JI || void 0 !== II && null != II ? Array.isArray(II) ? II : [II] : null
+         return !0 === Pw || void 0 !== ww && null != ww ? Array.isArray(ww) ? ww : [ww] : null
```

#### 1733. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26004` → after: `L26004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26004) · [Before (L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26004)

```diff
-         return (0, mI.n)() && !window.PointerEvent ? "mouse" : "pointer"
+         return (0, uw.k)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 1734. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26007` → after: `L26007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26007) · [Before (L26007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26007)

```diff
-         (0, kI.w)(II, JI)
+         (0, ew.z)(ww, Pw)
```

#### 1735. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26019` → after: `L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26019) · [Before (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26019)

```diff
-         return (0, kI.o)(II, JI, iI, pI, rI, mI)
+         return (0, ew.l)(ww, Pw, Uw, Fw, Dw, uw)
```

#### 1736. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26022` → after: `L26022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26022) · [Before (L26022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26022)

```diff
-         return (0, kI.n)(II, JI, iI, pI, rI, mI)
+         return (0, ew.k)(ww, Pw, Uw, Fw, Dw, uw)
```

#### 1737. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26027` → after: `L26027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26027) · [Before (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26027)

```diff
-           (0, kI.n)(II, (II => {
+           (0, ew.k)(ww, (ww => {
```

#### 1738. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26049` → after: `L26049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26049) · [Before (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26049)

```diff
-           const JI = `${pI._DefaultCdnUrl}/v${pI._CdnVersion}`;
+           const Pw = `${Fw._DefaultCdnUrl}/v${Fw._CdnVersion}`;
```

#### 1739. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26083` → after: `L26083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26083) · [Before (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26083)

```diff
-             iI?.(`Unable to load script '${II}' in worker`, wI)
+             Uw?.(`Unable to load script '${ww}' in worker`, ow)
```

#### 1740. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26087` → after: `L26087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26087) · [Before (L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26087)

```diff
-         if (!(0, mI.n)()) return void iI?.(`Cannot load script '${II}' outside of a window or a worker`);
+         if (!(0, uw.k)()) return void Uw?.(`Cannot load script '${ww}' outside of a window or a worker`);
```

#### 1741. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26093` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26093) · [Before (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26093)

```diff
-           iI && iI(`Unable to load script '${II}'`, JI)
+           Uw && Uw(`Unable to load script '${ww}'`, Pw)
```

#### 1742. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26118` → after: `L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26118) · [Before (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26118)

```diff
-         return (0, kI.q)(II, JI, iI, pI, rI)
+         return (0, ew.p)(ww, Pw, Uw, Fw, Dw)
```

#### 1743. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26129` → after: `L26129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26129) · [Before (L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26129)

```diff
-         gI.b.DeepCopy(II, JI, iI, pI)
+         pw.d.DeepCopy(ww, Pw, Uw, Fw)
```

#### 1744. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26155` → after: `L26155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26155) · [Before (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26155)

```diff
-         throw (0, MI.j)("DumpTools")
+         throw (0, Lw.k)("DumpTools")
```

#### 1745. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26158` → after: `L26158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26158) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26158)

```diff
-         throw (0, MI.j)("DumpTools")
+         throw (0, Lw.k)("DumpTools")
```

#### 1746. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26161` → after: `L26161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26161) · [Before (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26161)

```diff
-         throw (0, MI.j)("DumpTools")
+         throw (0, Lw.k)("DumpTools")
```

#### 1747. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26236` → after: `L26236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26236) · [Before (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26236)

```diff
-         throw (0, MI.j)("ScreenshotTools")
+         throw (0, Lw.k)("ScreenshotTools")
```

#### 1748. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26239` → after: `L26239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26239) · [Before (L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26239)

```diff
-         throw (0, MI.j)("ScreenshotTools")
+         throw (0, Lw.k)("ScreenshotTools")
```

#### 1749. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26242` → after: `L26242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26242) · [Before (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26242)

```diff
-         throw (0, MI.j)("ScreenshotTools")
+         throw (0, Lw.k)("ScreenshotTools")
```

#### 1750. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26245` → after: `L26245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26245) · [Before (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26245)

```diff
-         throw (0, MI.j)("ScreenshotTools")
+         throw (0, Lw.k)("ScreenshotTools")
```

#### 1751. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26248` → after: `L26248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26248) · [Before (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26248)

```diff
-         return (0, DI.b)()
+         return (0, Ew.d)()
```

#### 1752. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26251` → after: `L26251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26251) · [Before (L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26251)

```diff
-         return (0, kI.j)(II)
+         return (0, ew.h)(ww)
```

#### 1753. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26257` → after: `L26257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26257) · [Before (L26257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26257)

```diff
-         return EI.e.errorsCount
+         return jw.b.errorsCount
```

#### 1754. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26260` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26260) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26260)

```diff
-         EI.e.Log(II)
+         jw.b.Log(ww)
```

#### 1755. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26263` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26263) · [Before (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26263)

```diff
-         EI.e.Warn(II)
+         jw.b.Warn(ww)
```

#### 1756. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26266` → after: `L26266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26266) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26266)

```diff
-         EI.e.Error(II)
+         jw.b.Error(ww)
```

#### 1757. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26269` → after: `L26269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26269) · [Before (L26269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26269)

```diff
-         return EI.e.LogCache
+         return jw.b.LogCache
```

#### 1758. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26272` → after: `L26272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26272) · [Before (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26272)

```diff
-         EI.e.ClearLogCache()
+         jw.b.ClearLogCache()
```

#### 1759. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26275` → after: `L26275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26275) · [Before (L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26275)

```diff
-         EI.e.LogLevels = II
+         jw.b.LogLevels = ww
```

#### 1760. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26285` → after: `L26285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26285) · [Before (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26285)

```diff
-           if (!(0, mI.n)()) return;
+           if (!(0, uw.k)()) return;
```

#### 1761. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26303` → after: `L26303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26303) · [Before (L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26303)

```diff
-           if (pI._NativePerformanceCounterHandles.has(II)) pI.Warn(`Performance counter with name ${II} is already started.`);
+           if (Fw._NativePerformanceCounterHandles.has(ww)) Fw.Warn(`Performance counter with name ${ww} is already started.`);
```

#### 1762. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26312` → after: `L26312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26312) · [Before (L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26312)

```diff
-           JI ? (_native.endPerformanceCounter(JI), pI._NativePerformanceCounterHandles.delete(II)) : pI.Warn(`Performance counter with name ${II} was not started.`)
+           Pw ? (_native.endPerformanceCounter(Pw), Fw._NativePerformanceCounterHandles.delete(ww)) : Fw.Warn(`Performance counter with name ${ww} was not started.`)
```

#### 1763. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26324` → after: `L26324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26324) · [Before (L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26324)

```diff
-             iI = (JI ? II : Object.getPrototypeOf(II)).constructor.__bjsclassName__
+             Uw = (Pw ? ww : Object.getPrototypeOf(ww)).constructor.__bjsclassName__
```

#### 1764. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26342` → after: `L26342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26342) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26342)

```diff
-             const rI = JI ? II : Object.getPrototypeOf(II);
+             const Dw = Pw ? ww : Object.getPrototypeOf(ww);
```

#### 1765. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26347` → after: `L26347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26347) · [Before (L26347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26347)

```diff
-         return iI ? (null != pI ? pI + "." : "") + iI : null
+         return Uw ? (null != Fw ? Fw + "." : "") + Uw : null
```

#### 1766. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26357` → after: `L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26357) · [Before (L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26357)

```diff
-         return !!(0, mI.k)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+         return !!(0, uw.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

#### 1767. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26360` → after: `L26360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26360) · [Before (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26360)

```diff
-     pI = LI, LI.AssetBaseUrl = "", LI.UseCustomRequestHeaders = !1, LI.CustomRequestHeaders = uI.c.CustomRequestHeaders, LI.GetDOMTextContent = mI.c, LI._DefaultCdnUrl = "https://cdn.babylonjs.com", LI._CdnVersion = "9.28.0", LI._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+     Fw = Zw, Zw.AssetBaseUrl = "", Zw.UseCustomRequestHeaders = !1, Zw.CustomRequestHeaders = Kw.d.CustomRequestHeaders, Zw.GetDOMTextContent = uw.d, Zw._DefaultCdnUrl = "https://cdn.babylonjs.com", Zw._CdnVersion = "9.28.0", Zw._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
```

#### 1768. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26365` → after: `L26365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26365) · [Before (L26365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26365)

```diff
-     }, LI.NoneLogLevel = EI.e.NoneLogLevel, LI.MessageLogLevel = EI.e.MessageLogLevel, LI.WarningLogLevel = EI.e.WarningLogLevel, LI.ErrorLogLevel = EI.e.ErrorLogLevel, LI.AllLogLevel = EI.e.AllLogLevel, LI.IsWindowObjectExist = mI.n, LI.PerformanceNoneLogLevel = 0, LI.Performanc … [truncated]
+     }, Zw.NoneLogLevel = jw.b.NoneLogLevel, Zw.MessageLogLevel = jw.b.MessageLogLevel, Zw.WarningLogLevel = jw.b.WarningLogLevel, Zw.ErrorLogLevel = jw.b.ErrorLogLevel, Zw.AllLogLevel = jw.b.AllLogLevel, Zw.IsWindowObjectExist = uw.k, Zw.PerformanceNoneLogLevel = 0, Zw.Performanc … [truncated]
```

#### 1769. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26399` → after: `L26399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26399) · [Before (L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26399)

```diff
-   43627: (II, JI, iI) => {
+   43099: (ww, Pw, Uw) => {
```

#### 1770. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26401-L26402` → after: `L26401-L26402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26401-L26402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26401-L26402) · [Before (L26401-L26402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26401-L26402)

```diff
-       e: () => mI,
-       g: () => rI
+       b: () => uw,
+       e: () => Dw
```

#### 1771. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26414` → after: `L26414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26414) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26414)

```diff
-   43679: (II, JI, iI) => {
+   43159: (ww, Pw, Uw) => {
```

#### 1772. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26416` → after: `L26416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26416) · [Before (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26416)

```diff
-       c: () => pI
+       d: () => Fw
```

#### 1773. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26492` → after: `L26492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26492) · [Before (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26492)

```diff
-               } else mI(new Error(`HTTP ${EI.status} loading '${EI.requestURL}': ${EI.statusText}`))
+               } else uw(new Error(`HTTP ${jw.status} loading '${jw.requestURL}': ${jw.statusText}`))
```

#### 1774. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26564` → after: `L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26564) · [Before (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26564)

```diff
-   43782: (II, JI, iI) => {
+   43261: (ww, Pw, Uw) => {
```

#### 1775. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26566` → after: `L26566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26566) · [Before (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26566)

```diff
-       b: () => mI
+       c: () => uw
```

#### 1776. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26568-L26569` → after: `L26568-L26569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26568-L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26568-L26569) · [Before (L26568-L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26568-L26569)

```diff
-     var pI = iI(43780),
-       rI = iI(43440);
+     var Fw = Uw(43259),
+       Dw = Uw(42913);
```

#### 1777. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26577` → after: `L26577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26577) · [Before (L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26577)

```diff
-         II.push(1, 1), II.push(-1, 1), II.push(-1, -1), II.push(1, -1), this._vertexBuffers[pI.l.PositionKind] = new pI.l(this._scene.DH(), II, pI.l.PositionKind, !1, !1, 2), this._buildIndexBuffer()
+         ww.push(1, 1), ww.push(-1, 1), ww.push(-1, -1), ww.push(1, -1), this._vertexBuffers[Fw.l.PositionKind] = new Fw.l(this._scene.jW(), ww, Fw.l.PositionKind, !1, !1, 2), this._buildIndexBuffer()
```

#### 1778. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26581` → after: `L26581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26581) · [Before (L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26581)

```diff
-         II.push(0), II.push(1), II.push(2), II.push(0), II.push(2), II.push(3), this._indexBuffer = this._scene.DH().createIndexBuffer(II)
+         ww.push(0), ww.push(1), ww.push(2), ww.push(0), ww.push(2), ww.push(3), this._indexBuffer = this._scene.jW().createIndexBuffer(ww)
```

#### 1779. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26609` → after: `L26609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26609) · [Before (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26609)

```diff
-         const gI = this._scene.DH();
+         const pw = this._scene.jW();
```

#### 1780. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26611` → after: `L26611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26611) · [Before (L26611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26611)

```diff
-           wI < II.length - 1 ? II[wI + 1].activate(this._scene.activeCamera || this._scene, JI?.texture) : (JI ? gI.bindFramebuffer(JI, pI, void 0, void 0, iI, rI) : mI || gI.restoreDefaultFramebuffer(), gI._debugInsertMarker?.(`post process ${II[wI].name} output`));
+           ow < ww.length - 1 ? ww[ow + 1].activate(this._scene.activeCamera || this._scene, Pw?.texture) : (Pw ? pw.bindFramebuffer(Pw, Fw, void 0, void 0, Uw, Dw) : uw || pw.restoreDefaultFramebuffer(), pw._debugInsertMarker?.(`post process ${ww[ow].name} output`));
```

#### 1781. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26623` → after: `L26623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26623) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26623)

```diff
-         const EI = this._scene.DH();
+         const jw = this._scene.jW();
```

#### 1782. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26626` → after: `L26626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26626) · [Before (L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26626)

```diff
-           if (gI < wI - 1 ? MI._outputTexture = pI[gI + 1].activate(mI, JI?.texture) : (JI ? (EI.bindFramebuffer(JI, iI, void 0, void 0, rI), MI._outputTexture = JI) : (EI.restoreDefaultFramebuffer(), MI._outputTexture = null), EI._debugInsertMarker?.(`post process ${pI[gI].name} … [truncated]
+           if (pw < ow - 1 ? Lw._outputTexture = Fw[pw + 1].activate(uw, Pw?.texture) : (Pw ? (jw.bindFramebuffer(Pw, Uw, void 0, void 0, Dw), Lw._outputTexture = Pw) : (jw.restoreDefaultFramebuffer(), Lw._outputTexture = null), jw._debugInsertMarker?.(`post process ${Fw[pw].name} … [truncated]
```

#### 1783. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26634` → after: `L26634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26634) · [Before (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26634)

```diff
-         II && (II.dispose(), this._vertexBuffers[pI.l.PositionKind] = null), this._indexBuffer && (this._scene.DH()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+         ww && (ww.dispose(), this._vertexBuffers[Fw.l.PositionKind] = null), this._indexBuffer && (this._scene.jW()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
```

#### 1784. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26638` → after: `L26638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26638) · [Before (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26638)

```diff
-   43801: (II, JI, iI) => {
+   43277: (ww, Pw, Uw) => {
```

#### 1785. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26640` → after: `L26640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26640) · [Before (L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26640)

```diff
-       d: () => MI
+       b: () => Lw
```

#### 1786. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26642-L26643` → after: `L26642-L26643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26642-L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26642-L26643) · [Before (L26642-L26643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26642-L26643)

```diff
-     var pI = iI(43747),
-       rI = iI(43596);
+     var Fw = Uw(43224),
+       Dw = Uw(43082);
```

#### 1787. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26665` → after: `L26665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26665) · [Before (L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26665)

```diff
-         this.index = II, this._opaqueSubMeshes = new pI.d(256), this._transparentSubMeshes = new pI.d(256), this._alphaTestSubMeshes = new pI.d(256), this._depthOnlySubMeshes = new pI.d(256), this._particleSystems = new pI.d(256), this._spriteManagers = new pI.d(256), this._empty … [truncated]
+         this.index = ww, this._opaqueSubMeshes = new Fw.e(256), this._transparentSubMeshes = new Fw.e(256), this._alphaTestSubMeshes = new Fw.e(256), this._depthOnlySubMeshes = new Fw.e(256), this._particleSystems = new Fw.e(256), this._spriteManagers = new Fw.e(256), this._empty … [truncated]
```

#### 1788. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26674` → after: `L26674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26674) · [Before (L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26674)

```diff
-         const MI = this._scene.DH();
+         const Lw = this._scene.jW();
```

#### 1789. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26704` → after: `L26704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26704) · [Before (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26704)

```diff
-           for (; xI < II.length; xI++) uI = II.data[xI], uI._alphaIndex = uI.getMesh().alphaIndex, uI._distanceToCamera = rI.v.Distance(uI.e_().ypI.centerWorld, kI);
+           for (; tw < ww.length; tw++) Kw = ww.data[tw], Kw._alphaIndex = Kw.getMesh().alphaIndex, Kw._distanceToCamera = Dw.o.Distance(Kw.W4().hFw.centerWorld, ew);
```

#### 1790. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26720` → after: `L26720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26720) · [Before (L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26720)

```diff
-         const mI = II[0].getMesh().k_();
+         const uw = ww[0].getMesh().K4();
```

#### 1791. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26725` → after: `L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26725) · [Before (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26725)

```diff
-             const II = rI.ziI();
+             const ww = Dw.OUw();
```

#### 1792. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26728` → after: `L26728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26728) · [Before (L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26728)

```diff
-               const iI = II.k_().DH();
+               const Uw = ww.K4().jW();
```

#### 1793. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26745` → after: `L26745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26745) · [Before (L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26745)

```diff
-               iI(rI, II[JI]) < 0 ? EI = JI : mI = JI + 1
+               Uw(Dw, ww[Pw]) < 0 ? jw = Pw : uw = Pw + 1
```

#### 1794. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26802` → after: `L26802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26802) · [Before (L26802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26802)

```diff
-         void 0 === JI && (JI = II.getMesh()), void 0 === iI && (iI = II.ziI()), null !== iI && void 0 !== iI && (iI.needAlphaBlendingForMesh(JI) ? this._transparentSubMeshes.push(II) : iI.needAlphaTestingForMesh(JI) ? (iI.needDepthPrePass && !this.disableDepthPrePass && this._dep … [truncated]
+         void 0 === Pw && (Pw = ww.getMesh()), void 0 === Uw && (Uw = ww.OUw()), null !== Uw && void 0 !== Uw && (Uw.needAlphaBlendingForMesh(Pw) ? this._transparentSubMeshes.push(ww) : Uw.needAlphaTestingForMesh(Pw) ? (Uw.needDepthPrePass && !this.disableDepthPrePass && this._dep … [truncated]
```

#### 1795. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26833` → after: `L26833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26833) · [Before (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26833)

```diff
-     MI._ZeroVector = rI.v.Zero()
+     Lw._ZeroVector = Dw.o.Zero()
```

#### 1796. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26835` → after: `L26835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26835) · [Before (L26835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26835)

```diff
-   43797: (II, JI, iI) => {
+   43272: (ww, Pw, Uw) => {
```

#### 1797. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26837` → after: `L26837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26837) · [Before (L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26837)

```diff
-       d: () => mI
+       c: () => uw
```

#### 1798. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26839` → after: `L26839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26839) · [Before (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26839)

```diff
-     var pI = iI(43801);
+     var Fw = Uw(43277);
```

#### 1799. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26857-L26858` → after: `L26857-L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26857-L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26857-L26858) · [Before (L26857-L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26857-L26858)

```diff
-           if (II.gC)
-             for (const JI of II.gC) JI._wasDispatched = !1;
+           if (ww.ZY)
+             for (const Pw of ww.ZY) Pw._wasDispatched = !1;
```

#### 1800. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26861` → after: `L26861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26861) · [Before (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26861)

```diff
-         for (const II of this._scene.uC) II._wasDispatched = !1
+         for (const ww of this._scene.aY) ww._wasDispatched = !1
```

#### 1801. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26881` → after: `L26881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26881) · [Before (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26881)

```diff
-         this._depthStencilBufferAlreadyCleaned || (this._scene.DH().clear(null, !1, II, JI), this._depthStencilBufferAlreadyCleaned = !0)
+         this._depthStencilBufferAlreadyCleaned || (this._scene.jW().clear(null, !1, ww, Pw), this._depthStencilBufferAlreadyCleaned = !0)
```

#### 1802. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26891` → after: `L26891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26891) · [Before (L26891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26891)

```diff
-         xI.ip = this._scene, xI.camera = this._scene.activeCamera, xI.renderingManager = this;
+         tw.OF = this._scene, tw.camera = this._scene.activeCamera, tw.renderingManager = this;
```

#### 1803. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26941` → after: `L26941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26941) · [Before (L26941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26941)

```diff
-         void 0 === this._renderingGroups[II] && (this._renderingGroups[II] = new pI.d(II, this._scene, this._customOpaqueSortCompareFn[II], this._customAlphaTestSortCompareFn[II], this._customTransparentSortCompareFn[II]), this._renderingGroups[II].disableDepthPrePass = this._dis … [truncated]
+         void 0 === this._renderingGroups[ww] && (this._renderingGroups[ww] = new Fw.b(ww, this._scene, this._customOpaqueSortCompareFn[ww], this._customAlphaTestSortCompareFn[ww], this._customTransparentSortCompareFn[ww]), this._renderingGroups[ww].disableDepthPrePass = this._dis … [truncated]
```

#### 1804. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26976` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26976) · [Before (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26976)

```diff
-   43538: (II, JI, iI) => {
+   43001: (ww, Pw, Uw) => {
```

#### 1805. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26978` → after: `L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26978) · [Before (L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26978)

```diff
-       c: () => pI
+       d: () => Fw
```

#### 1806. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27025` → after: `L27025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27025) · [Before (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27025)

```diff
-             const JI = rI < this._numTargetEnabled ? rI : 0;
+             const Pw = Dw < this._numTargetEnabled ? Dw : 0;
```

#### 1807. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27032` → after: `L27032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27032) · [Before (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27032)

```diff
-             const JI = II < this._numTargetEnabled ? 4 * II : 0;
+             const Pw = ww < this._numTargetEnabled ? 4 * ww : 0;
```

#### 1808. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27039` → after: `L27039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27039) · [Before (L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27039)

```diff
-             const JI = II < this._numTargetEnabled ? 2 * II : 0;
+             const Pw = ww < this._numTargetEnabled ? 2 * ww : 0;
```

#### 1809. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27115` → after: `L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27115) · [Before (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27115)

```diff
-   43830: (II, JI, iI) => {
+   43300: (ww, Pw, Uw) => {
```

#### 1810. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27122` → after: `L27122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27122) · [Before (L27122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27122)

```diff
-   43879: (II, JI, iI) => {
+   43349: (ww, Pw, Uw) => {
```

#### 1811. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27124` → after: `L27124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27124) · [Before (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27124)

```diff
-       c: () => xI
+       d: () => tw
```

#### 1812. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27126-L27132` → after: `L27126-L27132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27126-L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27126-L27132) · [Before (L27126-L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27126-L27132)

```diff
-     var pI = iI(43640),
-       rI = iI(43596),
-       mI = iI(43642),
-       EI = iI(43440),
-       gI = iI(43446),
-       wI = iI(43498),
-       MI = iI(43662);
+     var Fw = Uw(43112),
+       Dw = Uw(43082),
+       uw = Uw(43117),
+       jw = Uw(42913),
+       pw = Uw(42917),
+       ow = Uw(42965),
+       Lw = Uw(43140);
```

#### 1813. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27219` → after: `L27219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27219) · [Before (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27219)

```diff
-           this._onDisposeObserver && this.y_.remove(this._onDisposeObserver), this._onDisposeObserver = this.y_.add(II)
+           this._onDisposeObserver && this.u6.remove(this._onDisposeObserver), this._onDisposeObserver = this.u6.add(ww)
```

#### 1814. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27234` → after: `L27234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27234) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27234)

```diff
-           this._isDirty = !1, this._nodeDataStorage = new uI, this.name = (0, pI.i)(this, PI, void 0), this.id = ((0, pI.i)(this, DI), (0, pI.i)(this, LI, void 0)), this.uniqueId = ((0, pI.i)(this, XI), (0, pI.i)(this, HI, void 0)), this.state = ((0, pI.i)(this, qI), (0, pI.i)(th … [truncated]
+           this._isDirty = !1, this._nodeDataStorage = new Kw, this.name = (0, Fw.h)(this, hw, void 0), this.id = ((0, Fw.h)(this, Ew), (0, Fw.h)(this, Zw, void 0)), this.uniqueId = ((0, Fw.h)(this, gw), (0, Fw.h)(this, Ww, void 0)), this.state = ((0, Fw.h)(this, nw), (0, Fw.h)(th … [truncated]
```

#### 1815. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27240` → after: `L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27240) · [Before (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27240)

```diff
-           return this._scene.DH()
+           return this._scene.jW()
```

#### 1816. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27294` → after: `L27294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27294) · [Before (L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27294)

```diff
-         QpI(II) {
+         GFw(ww) {
```

#### 1817. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27372` → after: `L27372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27372) · [Before (L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27372)

```diff
-           const rI = MI.c.Clone((() => new II(JI, this.k_())), this);
+           const Dw = Lw.c.Clone((() => new ww(Pw, this.K4())), this);
```

#### 1818. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27403` → after: `L27403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27403) · [Before (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27403)

```diff
-           return this._worldMatrix || (this._worldMatrix = rI.e.Identity()), this._worldMatrix
+           return this._worldMatrix || (this._worldMatrix = Dw.d.Identity()), this._worldMatrix
```

#### 1819. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27411` → after: `L27411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27411) · [Before (L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27411)

```diff
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.y_.notifyObservers(this), this.y_.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.u6.notifyObservers(this), this.u6.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
```

#### 1820. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27416-L27418` → after: `L27416-L27418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27416-L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27416-L27418) · [Before (L27416-L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27416-L27418)

```diff
-           if (JI.Lk)
-             for (let pI = 0; pI < JI.Lk.length; pI++) {
-               const iI = JI.Lk[pI];
+           if (Pw.Le)
+             for (let Fw = 0; Fw < Pw.Le.length; Fw++) {
+               const Uw = Pw.Le[Fw];
```

#### 1821. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27425` → after: `L27425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27425) · [Before (L27425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27425)

```diff
-           this.k_().incrementRenderId(), this.computeWorldMatrix(!0);
+           this.K4().incrementRenderId(), this.computeWorldMatrix(!0);
```

#### 1822. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27427-L27428` → after: `L27427-L27428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27427-L27428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27427-L27428) · [Before (L27427-L27428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27427-L27428)

```diff
-           if (mI.e_ && mI.gC) {
-             const iI = mI.e_();
+           if (uw.W4 && uw.ZY) {
+             const Uw = uw.W4();
```

#### 1823. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27430` → after: `L27430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27430) · [Before (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27430)

```diff
-           } else II = new rI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), JI = new rI.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+           } else ww = new Dw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), Pw = new Dw.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 1824. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27436-L27437` → after: `L27436-L27437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27436-L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27436-L27437) · [Before (L27436-L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27436-L27437)

```diff
-               if (!iI.e_ || 0 === iI.getTotalVertices()) continue;
-               const EI = iI.e_().boundingBox,
+               if (!Uw.W4 || 0 === Uw.getTotalVertices()) continue;
+               const jw = Uw.W4().boundingBox,
```

#### 1825. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27440` → after: `L27440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27440) · [Before (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27440)

```diff
-               rI.v.CheckExtends(gI, II, JI), rI.v.CheckExtends(wI, II, JI)
+               Dw.o.CheckExtends(pw, ww, Pw), Dw.o.CheckExtends(ow, ww, Pw)
```

#### 1826. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27450` → after: `L27450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27450) · [Before (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27450)

```diff
-         JI = [(0, mI.L)()], iI = [(0, mI.L)()], xI = [(0, mI.L)()], kI = [(0, mI.L)()], eI = [(0, mI.L)()], (0, pI.g)(null, null, JI, {
+         Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], tw = [(0, uw.D)()], ew = [(0, uw.D)()], Qw = [(0, uw.D)()], (0, Fw.g)(null, null, Pw, {
```

#### 1827. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27522` → after: `L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27522) · [Before (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27522)

```diff
-         throw (0, wI.j)("AnimationRange")
+         throw (0, ow.k)("AnimationRange")
```

#### 1828. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27526` → after: `L27526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27526) · [Before (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27526)

```diff
-   43726: (II, JI, iI) => {
+   43190: (ww, Pw, Uw) => {
```

#### 1829. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27528` → after: `L27528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27528) · [Before (L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27528)

```diff
-       e: () => pI.h
+       c: () => Fw.f
```

#### 1830. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27530` → after: `L27530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27530) · [Before (L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27530)

```diff
-     var pI = iI(43732);
+     var Fw = Uw(43197);
```

#### 1831. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27533` → after: `L27533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27533) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27533)

```diff
-   43732: (II, JI, iI) => {
+   43197: (ww, Pw, Uw) => {
```

#### 1832. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27536` → after: `L27536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27536) · [Before (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27536)

```diff
-       h: () => Ei
+       f: () => jU
```

#### 1833. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27538-L27542` → after: `L27538-L27542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27538-L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27538-L27542) · [Before (L27538-L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27538-L27542)

```diff
-     var pI = iI(43740),
-       rI = iI(43515),
-       mI = iI(43532),
-       EI = iI(43440),
-       gI = iI(43747);
+     var Fw = Uw(43206),
+       Dw = Uw(42973),
+       uw = Uw(42997),
+       jw = Uw(42913),
+       pw = Uw(43224);
```

#### 1834. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27560` → after: `L27560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27560) · [Before (L27560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27560)

```diff
-         return void 0 !== iI ? iI : (this.add(II, JI), JI)
+         return void 0 !== Uw ? Uw : (this.add(ww, Pw), Pw)
```

#### 1835. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27597-L27601` → after: `L27597-L27601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27597-L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27597-L27601) · [Before (L27597-L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27597-L27601)

```diff
-     var MI = iI(43670),
-       uI = iI(43596),
-       xI = iI(43752),
-       kI = iI(43766),
-       eI = iI(43773);
+     var Lw = Uw(43142),
+       Kw = Uw(43082),
+       tw = Uw(43229),
+       ew = Uw(43246),
+       Qw = Uw(43255);
```

#### 1836. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27607` → after: `L27607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27607) · [Before (L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27607)

```diff
-         const pI = II.k_();
+         const Fw = ww.K4();
```

#### 1837. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27620-L27627` → after: `L27620-L27627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27620-L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27620-L27627) · [Before (L27620-L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27620-L27627)

```diff
-     var DI = iI(43782),
-       LI = iI(43788),
-       XI = iI(43797),
-       HI = iI(43805),
-       qI = iI(43480),
-       hI = iI(43446),
-       ZI = iI(43498),
-       KI = iI(43813);
+     var Ew = Uw(43261),
+       Zw = Uw(43266),
+       gw = Uw(43272),
+       Ww = Uw(43282),
+       nw = Uw(42946),
+       sw = Uw(42917),
+       aw = Uw(42965),
+       Aw = Uw(43288);
```

#### 1838. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27652` → after: `L27652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27652) · [Before (L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27652)

```diff
-     var cI, nI, CI, FI, NI, AI, VI, bI = iI(43816);
+     var dw, Hw, qw, Mw, mw, fw, Bw, zw = Uw(43293);
```

#### 1839. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27674` → after: `L27674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27674) · [Before (L27674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27674)

```diff
-     var WI = iI(43822);
+     var Yw = Uw(43297);
```

#### 1840. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27685` → after: `L27685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27685) · [Before (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27685)

```diff
-             throw `Unable to generate event for device ${cI[II]}`
+             throw `Unable to generate event for device ${dw[ww]}`
```

#### 1841. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27696` → after: `L27696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27696) · [Before (L27696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27696)

```diff
-         switch (EI.pointerId = 1, EI.type = "wheel", EI.deltaMode = WI.e.DOM_DELTA_PIXEL, EI.deltaX = 0, EI.deltaY = 0, EI.deltaZ = 0, iI) {
+         switch (jw.pointerId = 1, jw.type = "wheel", jw.deltaMode = Yw.b.DOM_DELTA_PIXEL, jw.deltaX = 0, jw.deltaY = 0, jw.deltaZ = 0, Uw) {
```

#### 1842. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27760` → after: `L27760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27760) · [Before (L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27760)

```diff
-         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = pI.c.IsSafari(), this._usingMacOs = (0, qI.k)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = II => {}, this._keyboardUpEvent = II => {}, this._k … [truncated]
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Fw.f.IsSafari(), this._usingMacOs = (0, nw.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ww => {}, this._keyboardUpEvent = ww => {}, this._k … [truncated]
```

#### 1843. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27766` → after: `L27766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27766) · [Before (L27766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27766)

```diff
-         if (!rI) throw `Unable to find device ${cI[II]}`;
+         if (!Dw) throw `Unable to find device ${dw[ww]}`;
```

#### 1844. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27769-L27770` → after: `L27769-L27770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27769-L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27769-L27770) · [Before (L27769-L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27769-L27770)

```diff
-         if (void 0 === mI) throw `Unable to find input ${iI} for device ${cI[II]} in slot ${JI}`;
-         return iI === nI.Move && pI.c.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), mI
+         if (void 0 === uw) throw `Unable to find input ${Uw} for device ${dw[ww]} in slot ${Pw}`;
+         return Uw === Hw.Move && Fw.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), uw
```

#### 1845. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27813` → after: `L27813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27813) · [Before (L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27813)

```diff
-         if (void 0 === JI) throw `Unable to register device ${cI[II]} to undefined slot.`;
+         if (void 0 === Pw) throw `Unable to register device ${dw[ww]} to undefined slot.`;
```

#### 1846. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27859` → after: `L27859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27859) · [Before (L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27859)

```diff
-         this._maxTouchPoints = (0, qI.k)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         this._maxTouchPoints = (0, nw.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
```

#### 1847. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27867` → after: `L27867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27867) · [Before (L27867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27867)

```diff
-             if (!(rI >= 0)) return void pI.c.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             if (!(Dw >= 0)) return void Fw.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
```

#### 1848. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27881` → after: `L27881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L27881) · [Before (L27881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L27881)

```diff
-             if (-1 === JI && (JI = this._activeTouchIds.indexOf(-1)), !(JI >= 0)) return void pI.c.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             if (-1 === Pw && (Pw = this._activeTouchIds.indexOf(-1)), !(Pw >= 0)) return void Fw.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
```

#### 1849. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28079` → after: `L28079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28079) · [Before (L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28079)

```diff
-         })), this.onDeviceDisconnectedObservable = new EI.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = II.y_.add((() => {
+         })), this.onDeviceDisconnectedObservable = new jw.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ww.u6.add((() => {
```

#### 1850. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28084` → after: `L28084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28084) · [Before (L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28084)

```diff
-         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
+         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
```

#### 1851. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28120` → after: `L28120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28120) · [Before (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28120)

```diff
-     var TI = iI(43830);
+     var yw = Uw(43300);
```

#### 1852. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28152` → after: `L28152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28152) · [Before (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28152)

```diff
-         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
```

#### 1853. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28161` → after: `L28161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28161) · [Before (L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28161)

```diff
-         return new uI.t(this._unTranslatedPointerX, this._unTranslatedPointerY)
+         return new Kw.n(this._unTranslatedPointerX, this._unTranslatedPointerY)
```

#### 1854. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28176` → after: `L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28176) · [Before (L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28176)

```diff
-         const JI = this._scene.DH().getInputElementClientRect();
+         const Pw = this._scene.jW().getInputElementClientRect();
```

#### 1855. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28181` → after: `L28181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28181) · [Before (L28181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28181)

```diff
-           pI = iI.DH(),
+           Fw = Uw.jW(),
```

#### 1856. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28189` → after: `L28189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28189) · [Before (L28189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28189)

```diff
-         const mI = JI.inputIndex >= nI.MouseWheelX && JI.inputIndex <= nI.MouseWheelZ ? KI.b.POINTERWHEEL : KI.b.POINTERMOVE;
+         const uw = Pw.inputIndex >= Hw.MouseWheelX && Pw.inputIndex <= Hw.MouseWheelZ ? Aw.d.POINTERWHEEL : Aw.d.POINTERMOVE;
```

#### 1857. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28191` → after: `L28191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28191) · [Before (L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28191)

```diff
-         iI.onPointerMove && (II = II || this._pickMove(JI), iI.onPointerMove(JI, II, mI)), II ? (EI = new KI.h(mI, JI, II), this._setRayOnPointerInfo(II, JI)) : (EI = new KI.h(mI, JI, null, this), this._movePointerInfo = EI), iI.onPointerObservable.hasObservers() && iI.onPointerO … [truncated]
+         Uw.onPointerMove && (ww = ww || this._pickMove(Pw), Uw.onPointerMove(Pw, ww, uw)), ww ? (jw = new Aw.g(uw, Pw, ww), this._setRayOnPointerInfo(ww, Pw)) : (jw = new Aw.g(uw, Pw, null, this), this._movePointerInfo = jw), Uw.onPointerObservable.hasObservers() && Uw.onPointerO … [truncated]
```

#### 1858. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28195` → after: `L28195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28195) · [Before (L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28195)

```diff
-         II && TI.d._IsPickingAvailable && (II.ray || (II.ray = iI.createPickingRay(JI.offsetX, JI.offsetY, uI.e.Identity(), iI.activeCamera)))
+         ww && yw.d._IsPickingAvailable && (ww.ray || (ww.ray = Uw.createPickingRay(Pw.offsetX, Pw.offsetY, Kw.d.Identity(), Uw.activeCamera)))
```

#### 1859. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28213` → after: `L28213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28213) · [Before (L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28213)

```diff
-           iI = JI.Le(this._unTranslatedPointerX, this._unTranslatedPointerY, JI.pointerMovePredicate, JI.pointerMoveFastCheck, JI.cameraToUseForPointers, JI.pointerMoveTrianglePredicate);
+           Uw = Pw.LQ(this._unTranslatedPointerX, this._unTranslatedPointerY, Pw.pointerMovePredicate, Pw.pointerMoveFastCheck, Pw.cameraToUseForPointers, Pw.pointerMoveTrianglePredicate);
```

#### 1860. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28229` → after: `L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28229) · [Before (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28229)

```diff
-         II.pointerMovePredicate || (II.pointerMovePredicate = JI => (JI._isPointerMovePickable ?? JI.QG) && JI.isVisible && JI.isReady() && JI.isEnabled() && (JI.enablePointerMoveEvents || II.constantlyUpdateMeshUnderPointer || null !== JI._getActionManagerForTrigger()) && (!II.c … [truncated]
+         ww.pointerMovePredicate || (ww.pointerMovePredicate = Pw => (Pw._isPointerMovePickable ?? Pw.Sy) && Pw.isVisible && Pw.isReady() && Pw.isEnabled() && (Pw.enablePointerMoveEvents || ww.constantlyUpdateMeshUnderPointer || null !== Pw._getActionManagerForTrigger()) && (!ww.c … [truncated]
```

#### 1861. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28232` → after: `L28232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28232) · [Before (L28232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28232)

```diff
-         const pI = iI.DH().getInputElement();
+         const Fw = Uw.jW().getInputElement();
```

#### 1862. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28242` → after: `L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28242) · [Before (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28242)

```diff
-         iI.inputIndex = nI.Move, this._checkPrePointerObservable(II, iI, KI.b.POINTERMOVE) || this._processPointerMove(II, iI)
+         Uw.inputIndex = Hw.Move, this._checkPrePointerObservable(ww, Uw, Aw.d.POINTERMOVE) || this._processPointerMove(ww, Uw)
```

#### 1863. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28246` → after: `L28246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28246) · [Before (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28246)

```diff
-         iI.inputIndex = iI.button + 2, this._checkPrePointerObservable(II, iI, KI.b.POINTERDOWN) || this._processPointerDown(II, iI)
+         Uw.inputIndex = Uw.button + 2, this._checkPrePointerObservable(ww, Uw, Aw.d.POINTERDOWN) || this._processPointerDown(ww, Uw)
```

#### 1864. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28265` → after: `L28265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28265) · [Before (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28265)

```diff
-               const II = iI.Le(this._unTranslatedPointerX, this._unTranslatedPointerY, (II => II.QG && II.isVisible && II.isReady() && II.actionManager && II.actionManager.hasSpecificTrigger(8) && II === this._pickedDownMesh), !1, iI.cameraToUseForPointers);
+               const ww = Uw.LQ(this._unTranslatedPointerX, this._unTranslatedPointerY, (ww => ww.Sy && ww.isVisible && ww.isReady() && ww.actionManager && ww.actionManager.hasSpecificTrigger(8) && ww === this._pickedDownMesh), !1, Uw.cameraToUseForPointers);
```

#### 1865. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28272-L28273` → after: `L28272-L28273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28272-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28272-L28273) · [Before (L28272-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28272-L28273)

```diff
-         const rI = KI.b.POINTERDOWN;
-         II ? (iI.onPointerDown && iI.onPointerDown(JI, II, rI), pI = new KI.h(rI, JI, II), this._setRayOnPointerInfo(II, JI)) : pI = new KI.h(rI, JI, null, this), iI.onPointerObservable.hasObservers() && iI.onPointerObservable.notifyObservers(pI, rI)
+         const Dw = Aw.d.POINTERDOWN;
+         ww ? (Uw.onPointerDown && Uw.onPointerDown(Pw, ww, Dw), Fw = new Aw.g(Dw, Pw, ww), this._setRayOnPointerInfo(ww, Pw)) : Fw = new Aw.g(Dw, Pw, null, this), Uw.onPointerObservable.hasObservers() && Uw.onPointerObservable.notifyObservers(Fw, Dw)
```

#### 1866. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28282` → after: `L28282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28282) · [Before (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28282)

```diff
-         iI ? rI.lu = !0 : rI.singleClick = !0, this._checkPrePointerObservable(II, pI, KI.b.POINTERUP) || this._processPointerUp(II, pI, rI)
+         Uw ? Dw.NK = !0 : Dw.singleClick = !0, this._checkPrePointerObservable(ww, Fw, Aw.d.POINTERUP) || this._processPointerUp(ww, Fw, Dw)
```

#### 1867. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28288-L28289` → after: `L28288-L28289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28288-L28289) · [Before (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28288-L28289)

```diff
-             const iI = KI.b.POINTERPICK,
-               rI = new KI.h(iI, JI, II);
+             const Uw = Aw.d.POINTERPICK,
+               Dw = new Aw.g(Uw, Pw, ww);
```

#### 1868. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28296` → after: `L28296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28296) · [Before (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28296)

```diff
-             iI.lu && pI && pI.processTrigger(6, PI.CreateNew(II.pickedMesh, JI, II))
+             Uw.NK && Fw && Fw.processTrigger(6, hw.CreateNew(ww.pickedMesh, Pw, ww))
```

#### 1869. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28299` → after: `L28299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28299) · [Before (L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28299)

```diff
-           for (const rI of pI._pointerUpStage) II = rI.action(this._unTranslatedPointerX, this._unTranslatedPointerY, II, JI, iI.lu);
+           for (const Dw of Fw._pointerUpStage) ww = Dw.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ww, Pw, Uw.NK);
```

#### 1870. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28305-L28306` → after: `L28305-L28306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28305-L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28305-L28306) · [Before (L28305-L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28305-L28306)

```diff
-           const rI = new KI.h(KI.b.POINTERUP, JI, II);
-           if (this._setRayOnPointerInfo(II, JI), pI.onPointerObservable.notifyObservers(rI, KI.b.POINTERUP), pI.onPointerUp && pI.onPointerUp(JI, II, KI.b.POINTERUP), !iI.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+           const Dw = new Aw.g(Aw.d.POINTERUP, Pw, ww);
+           if (this._setRayOnPointerInfo(ww, Pw), Fw.onPointerObservable.notifyObservers(Dw, Aw.d.POINTERUP), Fw.onPointerUp && Fw.onPointerUp(Pw, ww, Aw.d.POINTERUP), !Uw.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
```

#### 1871. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28308-L28309` → after: `L28308-L28309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28308-L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28308-L28309) · [Before (L28308-L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28308-L28309)

```diff
-             if (iI.singleClick ? rI = KI.b.POINTERTAP : iI.lu && (rI = KI.b.POINTERDOUBLETAP), rI) {
-               const iI = new KI.h(rI, JI, II);
+             if (Uw.singleClick ? Dw = Aw.d.POINTERTAP : Uw.NK && (Dw = Aw.d.POINTERDOUBLETAP), Dw) {
+               const Uw = new Aw.g(Dw, Pw, ww);
```

#### 1872. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28325` → after: `L28325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28325) · [Before (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28325)

```diff
-           mI = rI.DH();
+           uw = Dw.jW();
```

#### 1873. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28328` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28328) · [Before (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28328)

```diff
-             const JI = rI.skipPointerUpPicking || 0 === rI._registeredActions && !this._checkForPicking() && !rI.onPointerUp ? null : rI.Le(this._unTranslatedPointerX, this._unTranslatedPointerY, rI.pointerUpPredicate, rI.pointerUpFastCheck, rI.cameraToUseForPointers, rI.pointerU … [truncated]
+             const Pw = Dw.skipPointerUpPicking || 0 === Dw._registeredActions && !this._checkForPicking() && !Dw.onPointerUp ? null : Dw.LQ(this._unTranslatedPointerX, this._unTranslatedPointerY, Dw.pointerUpPredicate, Dw.pointerUpFastCheck, Dw.cameraToUseForPointers, Dw.pointerU … [truncated]
```

#### 1874. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28335-L28336` → after: `L28335-L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28335-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28335-L28336) · [Before (L28335-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28335-L28336)

```diff
-               iI = KI.b.POINTERTAP,
-               pI = new KI.h(iI, JI, this._currentPickResult);
+               Uw = Aw.d.POINTERTAP,
+               Fw = new Aw.g(Uw, Pw, this._currentPickResult);
```

#### 1875. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28343` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28343) · [Before (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28343)

```diff
-             EI = II.hasSpecificMask(KI.b.POINTERPICK) || JI.hasSpecificMask(KI.b.POINTERPICK) || II.hasSpecificMask(KI.b.POINTERTAP) || JI.hasSpecificMask(KI.b.POINTERTAP) || II.hasSpecificMask(KI.b.POINTERDOUBLETAP) || JI.hasSpecificMask(KI.b.POINTERDOUBLETAP);
+             jw = ww.hasSpecificMask(Aw.d.POINTERPICK) || Pw.hasSpecificMask(Aw.d.POINTERPICK) || ww.hasSpecificMask(Aw.d.POINTERTAP) || Pw.hasSpecificMask(Aw.d.POINTERTAP) || ww.hasSpecificMask(Aw.d.POINTERDOUBLETAP) || Pw.hasSpecificMask(Aw.d.POINTERDOUBLETAP);
```

#### 1876. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28350` → after: `L28350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28350) · [Before (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28350)

```diff
-               if (wI || (wI = !II.hasSpecificMask(KI.b.POINTERDOUBLETAP) && !JI.hasSpecificMask(KI.b.POINTERDOUBLETAP), wI && !yI.HasSpecificTrigger(6) && (mI = this._initActionManager(mI, rI), mI && (wI = !mI.hasSpecificTrigger(6)))), wI)(Date.now() - this._previousStartingPoint … [truncated]
+               if (ow || (ow = !ww.hasSpecificMask(Aw.d.POINTERDOUBLETAP) && !Pw.hasSpecificMask(Aw.d.POINTERDOUBLETAP), ow && !lw.HasSpecificTrigger(6) && (uw = this._initActionManager(uw, Dw), uw && (ow = !uw.hasSpecificTrigger(6)))), ow)(Date.now() - this._previousStartingPoint … [truncated]
```

#### 1877. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28359-L28360` → after: `L28359-L28360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28359-L28360) · [Before (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28359-L28360)

```diff
-               let MI = II.hasSpecificMask(KI.b.POINTERDOUBLETAP) || JI.hasSpecificMask(KI.b.POINTERDOUBLETAP);
-               !MI && yI.HasSpecificTrigger(6) && (mI = this._initActionManager(mI, rI), mI && (MI = mI.hasSpecificTrigger(6))), MI && (EI === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < aI.DoubleClickDelay && !this._doubleClickOccured ? (rI.has … [truncated]
+               let Lw = ww.hasSpecificMask(Aw.d.POINTERDOUBLETAP) || Pw.hasSpecificMask(Aw.d.POINTERDOUBLETAP);
+               !Lw && lw.HasSpecificTrigger(6) && (uw = this._initActionManager(uw, Dw), uw && (Lw = uw.hasSpecificTrigger(6))), Lw && (jw === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Ow.DoubleClickDelay && !this._doubleClickOccured ? (Dw.has … [truncated]
```

#### 1878. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28371` → after: `L28371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28371) · [Before (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28371)

```diff
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > aI.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > aI.DragMovementThreshold), mI.isPointerLo … [truncated]
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Ow.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Ow.DragMovementThreshold), uw.isPointerLo … [truncated]
```

#### 1879. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28387-L28388` → after: `L28387-L28388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28387-L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28387-L28388) · [Before (L28387-L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28387-L28388)

```diff
-                     iI = KI.b.POINTERTAP,
-                     mI = new KI.h(iI, JI, this._currentPickResult);
+                     Uw = Aw.d.POINTERTAP,
+                     uw = new Aw.g(Uw, Pw, this._currentPickResult);
```

#### 1880. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28390` → after: `L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28390) · [Before (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28390)

```diff
-                 } if (this._updatePointerPosition(II), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = II.button), rI.preventDefaultOnPointerDown && pI && (II.preventDefault(), pI.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
+                 } if (this._updatePointerPosition(ww), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ww.button), Dw.preventDefaultOnPointerDown && Fw && (ww.preventDefault(), Fw.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
```

#### 1881. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28393` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28393) · [Before (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28393)

```diff
-           this._pointerCaptures[II.pointerId] = !0, rI.pointerDownPredicate || (rI.pointerDownPredicate = II => II.QG && II.isVisible && II.isReady() && II.isEnabled() && (!rI.cameraToUseForPointers || 0 !== (rI.cameraToUseForPointers.layerMask & II.layerMask))), this._pickedDown … [truncated]
+           this._pointerCaptures[ww.pointerId] = !0, Dw.pointerDownPredicate || (Dw.pointerDownPredicate = ww => ww.Sy && ww.isVisible && ww.isReady() && ww.isEnabled() && (!Dw.cameraToUseForPointers || 0 !== (Dw.cameraToUseForPointers.layerMask & ww.layerMask))), this._pickedDown … [truncated]
```

#### 1882. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28397-L28398` → after: `L28397-L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28397-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28397-L28398) · [Before (L28397-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28397-L28398)

```diff
-               if (this._checkPrePointerObservable(null, II, KI.b.POINTERUP)) return this._swipeButtonPressed === II.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === II.buttons && (this._pointerCaptures[II.pointerId] = !1));
-               JI.hasSwiped || (JI.singleClick && rI.onPrePointerObservable.hasSpecificMask(KI.b.POINTERTAP) && this._checkPrePointerObservable(null, II, KI.b.POINTERTAP) && (this._skipPointerTap = !0), JI.lu && rI.onPrePointerObservable.hasSpecificMask(KI.b.POINTERDOUBLETAP) && t … [truncated]
+               if (this._checkPrePointerObservable(null, ww, Aw.d.POINTERUP)) return this._swipeButtonPressed === ww.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ww.buttons && (this._pointerCaptures[ww.pointerId] = !1));
+               Pw.hasSwiped || (Pw.singleClick && Dw.onPrePointerObservable.hasSpecificMask(Aw.d.POINTERTAP) && this._checkPrePointerObservable(null, ww, Aw.d.POINTERTAP) && (this._skipPointerTap = !0), Pw.NK && Dw.onPrePointerObservable.hasSpecificMask(Aw.d.POINTERDOUBLETAP) && t … [truncated]
```

#### 1883. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28400` → after: `L28400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28400) · [Before (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28400)

```diff
-             this._pointerCaptures[II.pointerId] ? (0 === II.buttons && (this._pointerCaptures[II.pointerId] = !1), (rI.cameraToUseForPointers || rI.activeCamera) && (rI.pointerUpPredicate || (rI.pointerUpPredicate = II => II.QG && II.isVisible && II.isReady() && II.isEnabled() && … [truncated]
+             this._pointerCaptures[ww.pointerId] ? (0 === ww.buttons && (this._pointerCaptures[ww.pointerId] = !1), (Dw.cameraToUseForPointers || Dw.activeCamera) && (Dw.pointerUpPredicate || (Dw.pointerUpPredicate = ww => ww.Sy && ww.isVisible && ww.isReady() && ww.isEnabled() && … [truncated]
```

#### 1884. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28403` → after: `L28403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28403) · [Before (L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28403)

```diff
-           const JI = bI.b.KEYDOWN;
+           const Pw = zw.e.KEYDOWN;
```

#### 1885. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28405` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28405) · [Before (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28405)

```diff
-             const iI = new bI.d(JI, II);
+             const Uw = new zw.i(Pw, ww);
```

#### 1886. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28409` → after: `L28409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28409) · [Before (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28409)

```diff
-             const iI = new bI.h(JI, II);
+             const Uw = new zw.j(Pw, ww);
```

#### 1887. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28414` → after: `L28414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28414) · [Before (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28414)

```diff
-           const JI = bI.b.KEYUP;
+           const Pw = zw.e.KEYUP;
```

#### 1888. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28416` → after: `L28416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28416) · [Before (L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28416)

```diff
-             const iI = new bI.d(JI, II);
+             const Uw = new zw.i(Pw, ww);
```

#### 1889. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28420` → after: `L28420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28420) · [Before (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28420)

```diff
-             const iI = new bI.h(JI, II);
+             const Uw = new zw.j(Pw, ww);
```

#### 1890. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28463-L28465` → after: `L28463-L28465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28463-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28463-L28465) · [Before (L28463-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28463-L28465)

```diff
-     var OI = iI(43567),
-       YI = iI(43672),
-       RI = iI(43836);
+     var Tw = Uw(43044),
+       Jw = Uw(43146),
+       Vw = Uw(43308);
```

#### 1891. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28473-L28475` → after: `L28473-L28475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28473-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28473-L28475) · [Before (L28473-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28473-L28475)

```diff
-     var UI = iI(43674),
-       lI = iI(43854),
-       vI = iI(43613);
+     var Iw = Uw(43155),
+       Xw = Uw(43320),
+       Nw = Uw(43087);
```

#### 1892. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28481-L28484` → after: `L28481-L28484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28481-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28481-L28484) · [Before (L28481-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28481-L28484)

```diff
-     var BI, IJ, JJ, iJ, pJ, rJ, mJ, EJ, gJ, wJ, MJ, uJ, xJ, kJ, eJ, PJ, DJ, LJ, XJ, HJ, qJ, hJ, ZJ, KJ, yJ, cJ, nJ, CJ, FJ, NJ, AJ, VJ, bJ, WJ, GJ, jJ, oJ, fJ, sJ, tJ, SJ, TJ, dJ, aJ, OJ, YJ, RJ, QJ, UJ, lJ, vJ, zJ, BJ, Ii = iI(43461),
-       Ji = iI(43627);
-     const ii = new uI.x,
-       ri = new uI.x;
+     var wP, PP, UP, FP, DP, uP, jP, pP, oP, LP, KP, tP, eP, QP, hP, EP, ZP, gP, WP, nP, sP, aP, AP, lP, dP, HP, qP, MP, mP, fP, BP, zP, YP, SP, iP, kP, xP, GP, vP, CP, yP, RP, OP, cP, TP, JP, VP, rP, IP, XP, NP, bP, wU, PU = Uw(42929),
+       UU = Uw(43099);
+     const FU = new Kw.s,
+       DU = new Kw.s;
```

#### 1893. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28491` → after: `L28491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28491) · [Before (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28491)

```diff
-         throw (0, ZI.j)("StandardMaterial")
+         throw (0, aw.k)("StandardMaterial")
```

#### 1894. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28494` → after: `L28494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28494) · [Before (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28494)

```diff
-         throw (0, ZI.j)("DefaultCollisionCoordinator")
+         throw (0, aw.k)("DefaultCollisionCoordinator")
```

#### 1895. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28560` → after: `L28560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28560) · [Before (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28560)

```diff
-         this._onDisposeObserver && this.y_.remove(this._onDisposeObserver), this._onDisposeObserver = this.y_.add(II)
+         this._onDisposeObserver && this.u6.remove(this._onDisposeObserver), this._onDisposeObserver = this.u6.add(ww)
```

#### 1896. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28656` → after: `L28656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28656) · [Before (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28656)

```diff
-         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? uI.v.ZeroReadOnly
+         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Kw.o.ZeroReadOnly
```

#### 1897. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28720` → after: `L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28720) · [Before (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28720)

```diff
-         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), II && (this._unObserveActiveCameras = (0, vI.k)(II, (() => {
+         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ww && (this._unObserveActiveCameras = (0, Nw.l)(ww, (() => {
```

#### 1898. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28787` → after: `L28787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28787) · [Before (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28787)

```diff
-         this._inputManager = new aI(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new YI.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new EI.c, … [truncated]
+         this._inputManager = new Ow(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Jw.h(.2, .2, .3, 1), this.onClearColorChangedObservable = new jw.c, … [truncated]
```

#### 1899. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28803` → after: `L28803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28803) · [Before (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28803)

```diff
-         this.defaultCameraLayerMask = iI.defaultCameraLayerMask, this.defaultRenderableLayerMask = iI.defaultRenderableLayerMask, II = this._engine = II || hI.c.LastCreatedEngine, iI.virtual ? II._virtualScenes.push(this) : (hI.c._LastCreatedScene = this, II.scenes.push(this)), ( … [truncated]
+         this.defaultCameraLayerMask = Uw.defaultCameraLayerMask, this.defaultRenderableLayerMask = Uw.defaultRenderableLayerMask, ww = this._engine = ww || sw.d.LastCreatedEngine, Uw.virtual ? ww._virtualScenes.push(this) : (sw.d._LastCreatedScene = this, ww.scenes.push(this)), ( … [truncated]
```

#### 1900. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28812` → after: `L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28812) · [Before (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28812)

```diff
-         return this._defaultSubMeshCandidates.data = II.gC, this._defaultSubMeshCandidates.length = II.gC.length, this._defaultSubMeshCandidates
+         return this._defaultSubMeshCandidates.data = ww.ZY, this._defaultSubMeshCandidates.length = ww.ZY.length, this._defaultSubMeshCandidates
```

#### 1901. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28915` → after: `L28915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28915) · [Before (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28915)

```diff
-         const iI = this.DH(),
+         const Uw = this.jW(),
```

#### 1902. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28921` → after: `L28921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28921) · [Before (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28921)

```diff
-           if (!pI.gC || 0 === pI.gC.length) continue;
+           if (!Fw.ZY || 0 === Fw.ZY.length) continue;
```

#### 1903. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28934-L28935` → after: `L28934-L28935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28934-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28934-L28935) · [Before (L28934-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28934-L28935)

```diff
-               for (const II of pI.gC) {
-                 const JI = II.ziI();
+               for (const ww of Fw.ZY) {
+                 const Pw = ww.OUw();
```

#### 1904. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28953` → after: `L28953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L28953) · [Before (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L28953)

```diff
-         for (const mI of this.uC) mI.isReady() || (rI = !1);
+         for (const uw of this.aY) uw.isReady() || (Dw = !1);
```

#### 1905. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29053` → after: `L29053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29053) · [Before (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29053)

```diff
-         this._multiviewSceneUboIsActive = !!(iI && pI && this._multiviewSceneUbo), this._viewUpdateFlag === II.updateFlag && this._projectionUpdateFlag === JI.updateFlag || (this._viewUpdateFlag = II.updateFlag, this._projectionUpdateFlag = JI.updateFlag, this._viewMatrix = II, t … [truncated]
+         this._multiviewSceneUboIsActive = !!(Uw && Fw && this._multiviewSceneUbo), this._viewUpdateFlag === ww.updateFlag && this._projectionUpdateFlag === Pw.updateFlag || (this._viewUpdateFlag = ww.updateFlag, this._projectionUpdateFlag = Pw.updateFlag, this._viewMatrix = ww, t … [truncated]
```

#### 1906. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29059-L29060` → after: `L29059-L29060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29059-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29059-L29060) · [Before (L29059-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29059-L29060)

```diff
-         const iI = "boolean" === typeof JI ? JI : JI?.trackUBOsInFrame,
-           pI = new kI.e(this._engine, void 0, !1, II ?? "ip", void 0, iI);
+         const Uw = "boolean" === typeof Pw ? Pw : Pw?.trackUBOsInFrame,
+           Fw = new ew.d(this._engine, void 0, !1, ww ?? "OF", void 0, Uw);
```

#### 1907. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29070` → after: `L29070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29070) · [Before (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29070)

```diff
-         return this.floatingOriginMode ? this._eyePosition : uI.v.ZeroReadOnly
+         return this.floatingOriginMode ? this._eyePosition : Kw.o.ZeroReadOnly
```

#### 1908. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29075` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29075) · [Before (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29075)

```diff
-       TiI(II) {
+       YUw(ww) {
```

#### 1909. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29077` → after: `L29077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29077) · [Before (L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29077)

```diff
-         if (!this._blockEntityCollection && (this.meshes.push(II), II._resyncLightSources(), II.parent || II._addToSceneRootNodes(), rI.b.SetImmediate((() => {
+         if (!this._blockEntityCollection && (this.meshes.push(ww), ww._resyncLightSources(), ww.parent || ww._addToSceneRootNodes(), Dw.c.SetImmediate((() => {
```

#### 1910. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29081` → after: `L29081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29081) · [Before (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29081)

```diff
-           for (const II of JI) this.TiI(II)
+           for (const ww of Pw) this.YUw(ww)
```

#### 1911. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29084` → after: `L29084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29084) · [Before (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29084)

```diff
-       PpI(II) {
+       jFw(ww) {
```

#### 1912. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29089` → after: `L29089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29089) · [Before (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29089)

```diff
-           for (const II of JI) this.PpI(II)
+           for (const ww of Pw) this.jFw(ww)
```

#### 1913. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29094` → after: `L29094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29094) · [Before (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29094)

```diff
-         this._blockEntityCollection || II.k_() === this && -1 !== II._indexInSceneTransformNodesArray || (II._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(II), II.parent || II._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+         this._blockEntityCollection || ww.K4() === this && -1 !== ww._indexInSceneTransformNodesArray || (ww._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ww), ww.parent || ww._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
```

#### 1914. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29131-L29132` → after: `L29131-L29132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29131-L29132) · [Before (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29131-L29132)

```diff
-         const JI = this.uC.indexOf(II);
-         return -1 !== JI && (this.uC.splice(JI, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(II), JI
+         const Pw = this.aY.indexOf(ww);
+         return -1 !== Pw && (this.aY.splice(Pw, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ww), Pw
```

#### 1915. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29186` → after: `L29186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29186) · [Before (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29186)

```diff
-           rI.b.SetImmediate((() => {
+           Dw.c.SetImmediate((() => {
```

#### 1916. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29192` → after: `L29192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29192) · [Before (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29192)

```diff
-         this.requireLightSorting && this.lights.sort(lI.d.CompareLightsPriority)
+         this.requireLightSorting && this.lights.sort(Xw.b.CompareLightsPriority)
```

#### 1917. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29195` → after: `L29195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29195) · [Before (L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29195)

```diff
-         this._blockEntityCollection || (this.cameras.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.cameras.push(ww), Dw.c.SetImmediate((() => {
```

#### 1918. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29200` → after: `L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29200) · [Before (L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29200)

```diff
-         this._blockEntityCollection || (this.skeletons.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.skeletons.push(ww), Dw.c.SetImmediate((() => {
```

#### 1919. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29205` → after: `L29205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29205) · [Before (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29205)

```diff
-         this._blockEntityCollection || (this.uC.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.aY.push(ww), Dw.c.SetImmediate((() => {
```

#### 1920. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29213` → after: `L29213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29213) · [Before (L29213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29213)

```diff
-         this._blockEntityCollection || (this.animationGroups.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.animationGroups.push(ww), Dw.c.SetImmediate((() => {
```

#### 1921. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29218` → after: `L29218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29218) · [Before (L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29218)

```diff
-         this._blockEntityCollection || (this.multiMaterials.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.multiMaterials.push(ww), Dw.c.SetImmediate((() => {
```

#### 1922. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29223` → after: `L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29223) · [Before (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29223)

```diff
-         this._blockEntityCollection || II.k_() === this && -1 !== II._indexInSceneMaterialArray || (II._indexInSceneMaterialArray = this.materials.length, this.materials.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || ww.K4() === this && -1 !== ww._indexInSceneMaterialArray || (ww._indexInSceneMaterialArray = this.materials.length, this.materials.push(ww), Dw.c.SetImmediate((() => {
```

#### 1923. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29240` → after: `L29240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29240) · [Before (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29240)

```diff
-         this.frameGraphs.push(II), rI.b.SetImmediate((() => {
+         this.frameGraphs.push(ww), Dw.c.SetImmediate((() => {
```

#### 1924. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29245` → after: `L29245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29245) · [Before (L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29245)

```diff
-         this.objectRenderers.push(II), rI.b.SetImmediate((() => {
+         this.objectRenderers.push(ww), Dw.c.SetImmediate((() => {
```

#### 1925. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29250` → after: `L29250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29250) · [Before (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29250)

```diff
-         this._blockEntityCollection || (this.postProcesses.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.postProcesses.push(ww), Dw.c.SetImmediate((() => {
```

#### 1926. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29255` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29255) · [Before (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29255)

```diff
-         this._blockEntityCollection || (this.effectLayers.push(II), rI.b.SetImmediate((() => {
+         this._blockEntityCollection || (this.effectLayers.push(ww), Dw.c.SetImmediate((() => {
```

#### 1927. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29370-L29371` → after: `L29370-L29371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29370-L29371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29370-L29371) · [Before (L29370-L29371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29370-L29371)

```diff
-         for (let JI = 0; JI < this.uC.length; JI++)
-           if (this.uC[JI].id === II) return this.uC[JI];
+         for (let Pw = 0; Pw < this.aY.length; Pw++)
+           if (this.aY[Pw].id === ww) return this.aY[Pw];
```

#### 1928. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29394` → after: `L29394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29394) · [Before (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29394)

```diff
-         return !(!JI && this._getGeometryByUniqueId(II.uniqueId)) && (this.addGeometry(II), rI.b.SetImmediate((() => {
+         return !(!Pw && this._getGeometryByUniqueId(ww.uniqueId)) && (this.addGeometry(ww), Dw.c.SetImmediate((() => {
```

#### 1929. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29559` → after: `L29559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29559) · [Before (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29559)

```diff
-         return this._uid || (this._uid = pI.c.RandomId()), this._uid
+         return this._uid || (this._uid = Fw.f.RandomId()), this._uid
```

#### 1930. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29578` → after: `L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29578) · [Before (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29578)

```diff
-           const iI = II.ziI();
+           const Uw = ww.OUw();
```

#### 1931. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29621` → after: `L29621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29621) · [Before (L29621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29621)

```diff
-           return this._freezeActiveMeshesCancel = (0, rI.f)((() => {
+           return this._freezeActiveMeshesCancel = (0, Dw.d)((() => {
```

#### 1932. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29633` → after: `L29633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29633) · [Before (L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29633)

```diff
-               iI ? iI(JI) : (Ii.e.Error(JI), II && Ii.e.Error(II))
+               Uw ? Uw(Pw) : (PU.b.Error(Pw), ww && PU.b.Error(ww))
```

#### 1933. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29636` → after: `L29636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29636) · [Before (L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29636)

```diff
-               iI ? iI(JI) : (Ii.e.Error(JI), II && (Ii.e.Error(II), II.stack && Ii.e.Error(II.stack)))
+               Uw ? Uw(Pw) : (PU.b.Error(Pw), ww && (PU.b.Error(ww), ww.stack && PU.b.Error(ww.stack)))
```

#### 1934. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29685` → after: `L29685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29685) · [Before (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29685)

```diff
-           iI = OI.d.Enabled,
+           Uw = Tw.c.Enabled,
```

#### 1935. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29689` → after: `L29689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29689) · [Before (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29689)

```diff
-             mI = !pI && !JI.jiI && !JI._internalMeshDataInfo?._LODLevels.length;
+             uw = !Fw && !Pw.qUw && !Pw._internalMeshDataInfo?._LODLevels.length;
```

#### 1936. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29691` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29691) · [Before (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29691)

```diff
-           if ((mI || (EI = JI._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), EI ? EI[1] = -1 : (EI = [JI, -1], JI._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, EI))), !JI.isBlocked) && (iI && this._totalVertices.addCount(JI.getTotalVertices() … [truncated]
+           if ((uw || (jw = Pw._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), jw ? jw[1] = -1 : (jw = [Pw, -1], Pw._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, jw))), !Pw.isBlocked) && (Uw && this._totalVertices.addCount(Pw.getTotalVertices() … [truncated]
```

#### 1937. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29694` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29694) · [Before (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29694)

```diff
-             if (gI !== JI && 0 !== gI.billboardMode && gI.computeWorldMatrix(), JI._preActivate(), JI.isVisible && JI.visibility > 0 && 0 !== (JI.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || JI.lG || JI.isInFrustum(this._frustumPlanes))) {
+             if (pw !== Pw && 0 !== pw.billboardMode && pw.computeWorldMatrix(), Pw._preActivate(), Pw.isVisible && Pw.visibility > 0 && 0 !== (Pw.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Pw.Gy || Pw.isInFrustum(this._frustumPlanes))) {
```

#### 1938. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29699` → after: `L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29699) · [Before (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29699)

```diff
-               JI._activate(this._renderId, !1) && (JI.jiI ? JI._internalAbstractMeshDataInfo._actAsRegularMesh && (gI = JI) : gI._internalAbstractMeshDataInfo._onlyForInstances = !1, gI._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(JI, gI)), JI._postActivate()
+               Pw._activate(this._renderId, !1) && (Pw.qUw ? Pw._internalAbstractMeshDataInfo._actAsRegularMesh && (pw = Pw) : pw._internalAbstractMeshDataInfo._onlyForInstances = !1, pw._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Pw, pw)), Pw._postActivate()
```

#### 1939. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29705-L29706` → after: `L29705-L29706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29705-L29706) · [Before (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29705-L29706)

```diff
-           for (let II = 0; II < this.uC.length; II++) {
-             const JI = this.uC[II];
+           for (let ww = 0; ww < this.aY.length; ww++) {
+             const Pw = this.aY[ww];
```

#### 1940. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29719-L29720` → after: `L29719-L29720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29719-L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29719-L29720) · [Before (L29719-L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29719-L29720)

```diff
-         let iI = II.fiI || II.jiI || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || JI.lG;
-         if (JI && JI.gC && JI.gC.length > 0) {
+         let Uw = ww.mUw || ww.qUw || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Pw.Gy;
+         if (Pw && Pw.ZY && Pw.ZY.length > 0) {
```

#### 1941. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29772` → after: `L29772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29772) · [Before (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29772)

```diff
-             pI.c.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             Fw.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
```

#### 1942. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29782` → after: `L29782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29782) · [Before (L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29782)

```diff
-             JI && II && (JI.renderList.data = II, JI.renderList.length = II.length), pI.c.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+             Pw && ww && (Pw.renderList.data = ww, Pw.renderList.length = ww.length), Fw.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
```

#### 1943. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29832` → after: `L29832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29832) · [Before (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29832)

```diff
-                   rI = pI.SpI(JI, II.usePreciseIntersection),
+                   Dw = Fw.BFw(Pw, ww.usePreciseIntersection),
```

#### 1944. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29852` → after: `L29852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29852) · [Before (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29852)

```diff
-           for (mI = Math.min(mI, rI); II > 0 && pI < mI;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = JI * iI, this._animate(JI), this.onAfterAnimationsObservable.notifyObservers(this), this.DrI && this._advancePhysicsEngineStep(JI), this.onAfterStep … [truncated]
+           for (uw = Math.min(uw, Dw); ww > 0 && Fw < uw;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Pw * Uw, this._animate(Pw), this.onAfterAnimationsObservable.notifyObservers(this), this.oDw && this._advancePhysicsEngineStep(Pw), this.onAfterStep … [truncated]
```

#### 1945. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29856` → after: `L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29856) · [Before (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29856)

```diff
-           this._animationRatio = .06 * II, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.DrI && this._advancePhysicsEngineStep(II)
+           this._animationRatio = .06 * ww, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.oDw && this._advancePhysicsEngineStep(ww)
```

#### 1946. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29891` → after: `L29891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29891) · [Before (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29891)

```diff
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), pI.c.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Fw.f.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
```

#### 1947. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29897` → after: `L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29897) · [Before (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29897)

```diff
-           pI.c.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+           Fw.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 1948. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29921` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29921) · [Before (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29921)

```diff
-               iI._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, iI.isBlocked || (this._totalVertices.addCount(iI.getTotalVertices(), !1), iI.isReady() && iI.isEnabled() && !iI.Gx.hasAZeroComponent && (iI.computeWorldMatrix(II), iI.actionManager && iI.actionManager.hasSpe … [truncated]
+               Uw._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Uw.isBlocked || (this._totalVertices.addCount(Uw.getTotalVertices(), !1), Uw.isReady() && Uw.isEnabled() && !Uw.xt.hasAZeroComponent && (Uw.computeWorldMatrix(ww), Uw.actionManager && Uw.actionManager.hasSpe … [truncated]
```

#### 1949. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29924-L29925` → after: `L29924-L29925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29924-L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29924-L29925) · [Before (L29924-L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29924-L29925)

```diff
-               for (let II = 0; II < this.uC.length; II++) {
-                 const JI = this.uC[II];
+               for (let ww = 0; ww < this.aY.length; ww++) {
+                 const Pw = this.aY[ww];
```

#### 1950. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29946` → after: `L29946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29946) · [Before (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29946)

```diff
-         if (this.pB) return;
+         if (this.xI) return;
```

#### 1951. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29955` → after: `L29955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29955) · [Before (L29955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29955)

```diff
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), LI.c.k_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Zw.d.K4 = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
```

#### 1952. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29974` → after: `L29974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29974) · [Before (L29974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29974)

```diff
-             pI.c.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             Fw.f.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
```

#### 1953. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29980` → after: `L29980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L29980) · [Before (L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L29980)

```diff
-             pI.c.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             Fw.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
```

#### 1954. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30017` → after: `L30017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30017) · [Before (L30017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30017)

```diff
-         if (this.pB) return;
+         if (this.xI) return;
```

#### 1955. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30027` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30027) · [Before (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30027)

```diff
-           this.y_.notifyObservers(this)
+           this.u6.notifyObservers(this)
```

#### 1956. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30029` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30029) · [Before (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30029)

```diff
-           Ii.e.Error("An error occurred while calling onDisposeObservable!", rI)
+           PU.b.Error("An error occurred while calling onDisposeObservable!", Dw)
```

#### 1957. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30037` → after: `L30037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30037) · [Before (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30037)

```diff
-         this._disposeList(iI), this._disposeList(this.uC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         this._disposeList(Uw), this._disposeList(this.aY), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
```

#### 1958. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30039-L30041` → after: `L30039-L30041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30039-L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30039-L30041) · [Before (L30039-L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30039-L30041)

```diff
-         if (pI > -1 && this._engine.scenes.splice(pI, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, LI.h)(), hI.c._LastCreatedScene === this) {
-           hI.c._LastCreatedScene = null;
-           let II = hI.c.Instances.length - 1;
+         if (Fw > -1 && this._engine.scenes.splice(Fw, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Zw.i)(), sw.d._LastCreatedScene === this) {
+           sw.d._LastCreatedScene = null;
+           let ww = sw.d.Instances.length - 1;
```

#### 1959. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30043` → after: `L30043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30043) · [Before (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30043)

```diff
-             const JI = hI.c.Instances[II];
+             const Pw = sw.d.Instances[ww];
```

#### 1960. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30045` → after: `L30045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30045) · [Before (L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30045)

```diff
-               hI.c._LastCreatedScene = JI.scenes[this._engine.scenes.length - 1];
+               sw.d._LastCreatedScene = Pw.scenes[this._engine.scenes.length - 1];
```

#### 1961. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30051` → after: `L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30051) · [Before (L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30051)

```diff
-         pI = this._engine._virtualScenes.indexOf(this), pI > -1 && this._engine._virtualScenes.splice(pI, 1), this._engine.wipeCaches(!0), this.y_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+         Fw = this._engine._virtualScenes.indexOf(this), Fw > -1 && this._engine._virtualScenes.splice(Fw, 1), this._engine.wipeCaches(!0), this.u6.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 1962. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30074-L30075` → after: `L30074-L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30074-L30075) · [Before (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30074-L30075)

```diff
-         const JI = new uI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           iI = new uI.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         const Pw = new Kw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Uw = new Kw.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 1963. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30079-L30080` → after: `L30079-L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30079-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30079-L30080) · [Before (L30079-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30079-L30080)

```diff
-           if (rI.computeWorldMatrix(!0), !rI.gC || 0 === rI.gC.length || rI.infiniteDistance) continue;
-           const II = rI.e_(),
+           if (Dw.computeWorldMatrix(!0), !Dw.ZY || 0 === Dw.ZY.length || Dw.infiniteDistance) continue;
+           const ww = Dw.W4(),
```

#### 1964. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30083` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30083) · [Before (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30083)

```diff
-           uI.v.CheckExtends(pI, JI, iI), uI.v.CheckExtends(mI, JI, iI)
+           Kw.o.CheckExtends(Fw, Pw, Uw), Kw.o.CheckExtends(uw, Pw, Uw)
```

#### 1965. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30086-L30087` → after: `L30086-L30087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30086-L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30086-L30087) · [Before (L30086-L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30086-L30087)

```diff
-           min: uI.v.Zero(),
-           max: uI.v.Zero()
+           min: Kw.o.Zero(),
+           max: Kw.o.Zero()
```

#### 1966. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30094` → after: `L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30094) · [Before (L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30094)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1967. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30097` → after: `L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30097) · [Before (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30097)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1968. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30100` → after: `L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30100) · [Before (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30100)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1969. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30103` → after: `L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30103) · [Before (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30103)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1970. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30106-L30107` → after: `L30106-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30106-L30107) · [Before (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30106-L30107)

```diff
-         const EI = (0, ZI.j)("Ray", !0);
-         return EI && Ii.e.Warn(EI), new eI.e
+         const jw = (0, aw.k)("Ray", !0);
+         return jw && PU.b.Warn(jw), new Qw.e
```

#### 1971. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30110-L30111` → after: `L30110-L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30110-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30110-L30111) · [Before (L30110-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30110-L30111)

```diff
-         const mI = (0, ZI.j)("Ray", !0);
-         return mI && Ii.e.Warn(mI), new eI.e
+         const uw = (0, aw.k)("Ray", !0);
+         return uw && PU.b.Warn(uw), new Qw.e
```

#### 1972. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30114` → after: `L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30114) · [Before (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30114)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1973. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30117` → after: `L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30117) · [Before (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30117)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1974. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30120` → after: `L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30120) · [Before (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30120)

```diff
-         throw (0, ZI.j)("Ray")
+         throw (0, aw.k)("Ray")
```

#### 1975. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30133` → after: `L30133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30133) · [Before (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30133)

```diff
-         for (const II of this.uC) II.rebuild();
+         for (const ww of this.aY) ww.rebuild();
```

#### 1976. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30146` → after: `L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30146) · [Before (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30146)

```diff
-           MI.e && MI.e.MatchesQuery(mI, JI) && (!iI || iI(mI)) && pI.push(mI)
+           Lw.d && Lw.d.MatchesQuery(uw, Pw) && (!Uw || Uw(uw)) && Fw.push(uw)
```

#### 1977. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30190` → after: `L30190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30190) · [Before (L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30190)

```diff
-           for (const iI of this.materials) JI && !JI(iI) || iI.QpI(II)
+           for (const Uw of this.materials) Pw && !Pw(Uw) || Uw.GFw(ww)
```

#### 1978. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30193` → after: `L30193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30193) · [Before (L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30193)

```diff
-         const gI = (0, UI.n)(II, JI, iI, pI ? this.offlineProvider : void 0, rI, mI, EI);
+         const pw = (0, Iw.k)(ww, Pw, Uw, Fw ? this.offlineProvider : void 0, Dw, uw, jw);
```

#### 1979. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30209` → after: `L30209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30209) · [Before (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30209)

```diff
-         const pI = `${II}|${JI?"binary":"string"}`;
+         const Fw = `${ww}|${Pw?"binary":"string"}`;
```

#### 1980. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30224` → after: `L30224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30224) · [Before (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30224)

```diff
-         const gI = (0, UI.u)(II, JI, iI, pI ? this.offlineProvider : void 0, rI, mI, EI);
+         const pw = (0, Iw.v)(ww, Pw, Uw, Fw ? this.offlineProvider : void 0, Dw, uw, jw);
```

#### 1981. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30239` → after: `L30239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30239) · [Before (L30239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30239)

```diff
-         const mI = (0, UI.q)(II, JI, iI, pI, rI);
+         const uw = (0, Iw.p)(ww, Pw, Uw, Fw, Dw);
```

#### 1982. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30254` → after: `L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30254) · [Before (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30254)

```diff
-         throw (0, ZI.j)("performanceViewerSceneExtension")
+         throw (0, aw.k)("performanceViewerSceneExtension")
```

#### 1983. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30324` → after: `L30324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30324) · [Before (L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30324)

```diff
-       gi || (gi = !0, (0, Ji.g)("BABYLON.Scene", Ei))
+       pU || (pU = !0, (0, UU.e)("BABYLON.Scene", jU))
```

#### 1984. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30327` → after: `L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30327) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30327)

```diff
-   43805: (II, JI, iI) => {
+   43282: (ww, Pw, Uw) => {
```

#### 1985. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30329-L30330` → after: `L30329-L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30329-L30330) · [Before (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30329-L30330)

```diff
-       b: () => pI,
-       d: () => rI
+       c: () => Fw,
+       f: () => Dw
```

#### 1986. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30333` → after: `L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30333) · [Before (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30333)

```diff
-     pI.NAME_EFFECTLAYER = "EffectLayer", pI.NAME_LAYER = "Layer", pI.NAME_LENSFLARESYSTEM = "LensFlareSystem", pI.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", pI.NAME_PARTICLESYSTEM = "ParticleSystem", pI.NAME_GAMEPAD = "Gamepad", pI.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     Fw.NAME_EFFECTLAYER = "EffectLayer", Fw.NAME_LAYER = "Layer", Fw.NAME_LENSFLARESYSTEM = "LensFlareSystem", Fw.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Fw.NAME_PARTICLESYSTEM = "ParticleSystem", Fw.NAME_GAMEPAD = "Gamepad", Fw.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
```

#### 1987. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30357` → after: `L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30357) · [Before (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30357)

```diff
-   43640: (II, JI, iI) => {
+   43112: (ww, Pw, Uw) => {
```

#### 1988. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30360` → after: `L30360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30360) · [Before (L30360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30360)

```diff
-       f: () => EI,
+       d: () => jw,
```

#### 1989. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30362` → after: `L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30362) · [Before (L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30362)

```diff
-       i: () => rI
+       h: () => Dw
```

#### 1990. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30370` → after: `L30370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30370) · [Before (L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30370)

```diff
-       for (var gI, wI = pI.kind, MI = "getter" === wI ? "get" : "setter" === wI ? "set" : "value", uI = !JI && II ? pI.static ? II : II.prototype : null, xI = JI || (uI ? Object.getOwnPropertyDescriptor(uI, pI.name) : {}), kI = !1, eI = iI.length - 1; eI >= 0; eI--) {
+       for (var pw, ow = Fw.kind, Lw = "getter" === ow ? "get" : "setter" === ow ? "set" : "value", Kw = !Pw && ww ? Fw.static ? ww : ww.prototype : null, tw = Pw || (Kw ? Object.getOwnPropertyDescriptor(Kw, Fw.name) : {}), ew = !1, Qw = Uw.length - 1; Qw >= 0; Qw--) {
```

#### 1991. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30393` → after: `L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30393) · [Before (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30393)

```diff
-       return pI ? iI : void 0
+       return Fw ? Uw : void 0
```

#### 1992. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30400-L30401` → after: `L30400-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30400-L30401) · [Before (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30400-L30401)

```diff
-       if ("function" === typeof JI ? II !== JI || !pI : !JI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === iI ? pI : "a" === iI ? pI.call(II) : pI ? pI.value : JI.get(II)
+       if ("function" === typeof Pw ? ww !== Pw || !Fw : !Pw.has(ww)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === Uw ? Fw : "a" === Uw ? Fw.call(ww) : Fw ? Fw.value : Pw.get(ww)
```

#### 1993. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30407-L30408` → after: `L30407-L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L30407-L30408) · [Before (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L30407-L30408)

```diff
-       if ("function" === typeof JI ? II !== JI || !rI : !JI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === pI ? rI.call(II, iI) : rI ? rI.value = iI : JI.set(II, iI), iI
+       if ("function" === typeof Pw ? ww !== Pw || !Dw : !Pw.has(ww)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === Fw ? Dw.call(ww, Uw) : Dw ? Dw.value = Uw : Pw.set(ww, Uw), Uw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/341.js#L4)

```diff
-   43857: (II, JI, iI) => {
+   43328: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/341.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/341.js#L8-L14)

```diff
-     var pI = iI(43640),
-       rI = iI(43642),
-       mI = iI(43596),
-       EI = iI(43861),
-       gI = iI(43907),
-       wI = iI(43816),
-       MI = iI(43740);
+     var Fw = Uw(43112),
+       Dw = Uw(43117),
+       uw = Uw(43082),
+       jw = Uw(43331),
+       pw = Uw(43379),
+       ow = Uw(43293),
+       Lw = Uw(43206);
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/341.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/341.js#L41)

```diff
-           this.keysUp = (0, pI.i)(this, XI, [38]), this.keysUpward = ((0, pI.i)(this, HI), (0, pI.i)(this, qI, [33])), this.keysDown = ((0, pI.i)(this, hI), (0, pI.i)(this, ZI, [40])), this.keysDownward = ((0, pI.i)(this, KI), (0, pI.i)(this, yI, [34])), this.keysLeft = ((0, pI.i … [truncated]
+           this.keysUp = (0, Fw.h)(this, gw, [38]), this.keysUpward = ((0, Fw.h)(this, Ww), (0, Fw.h)(this, nw, [33])), this.keysDown = ((0, Fw.h)(this, sw), (0, Fw.h)(this, aw, [40])), this.keysDownward = ((0, Fw.h)(this, Aw), (0, Fw.h)(this, lw, [34])), this.keysLeft = ((0, Fw.h … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/341.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/341.js#L44)

```diff
-           II = MI.c.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.k_(), this._engine = this._scene.DH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           ww = Lw.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.K4(), this._engine = this._scene.jW(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```
