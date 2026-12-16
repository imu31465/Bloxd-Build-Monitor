# Changed — Bundle Modifications Report (Part 062 / 145)

- **Updated at**: `2026-12-17T02:47 JST`
- **Part**: `62 / 145` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (kqlyxh.90a31328 → awn0ps.888c7eee · continued)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (288 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 209. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3736-L3737` → after: `L3736-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3736-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3736-L3737) · [Before (L3736-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3736-L3737)

```diff
-                 this._transformedDirection.addInPlace(this.Ox);
-                 gI.v.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Ox.WU(this._transformedDirection)
+                 this._transformedDirection.addInPlace(this.Rt);
+                 pw.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Rt.cV(this._transformedDirection)
```

#### 210. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3740-L3741` → after: `L3740-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3740-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3740-L3741) · [Before (L3740-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3740-L3741)

```diff
-                   const II = gI.p.Matrix[0];
-                   this.parent.getWorldMatrix().getRotationMatrixToRef(II), II.transposeToRef(II), gI.v.TransformCoordinatesToRef(this._transformedDirection, II, this._transformedDirection)
+                   const ww = pw.m.Matrix[0];
+                   this.parent.getWorldMatrix().getRotationMatrixToRef(ww), ww.transposeToRef(ww), pw.o.TransformCoordinatesToRef(this._transformedDirection, ww, this._transformedDirection)
```

#### 211. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3743` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3743) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3743)

```diff
-                 this.Ox.addInPlace(this._transformedDirection)
+                 this.Rt.addInPlace(this._transformedDirection)
```

#### 212. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3762` → after: `L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3762) · [Before (L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3762)

```diff
-               const JI = this._scene.DH().getDeltaTime() / 1e3,
+               const Pw = this._scene.jW().getDeltaTime() / 1e3,
```

#### 213. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3766-L3767` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3766-L3767) · [Before (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3766-L3767)

```diff
-                 const JI = gI.p.pC[0].set(SI(this._goalTarget.x, this.Ox.x), SI(this._goalTarget.y, this.Ox.y), SI(this._goalTarget.z, this.Ox.z));
-                 gI.v.LerpToRef(this.target, JI, iI, this.Ox), 10 * gI.v.Distance(this.target, JI) / pI < eI.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.WU(JI), this.setTarget(this.target, !1, !0, !0)) : II = !0
+                 const Pw = pw.m.FY[0].set(Cw(this._goalTarget.x, this.Rt.x), Cw(this._goalTarget.y, this.Rt.y), Cw(this._goalTarget.z, this.Rt.z));
+                 pw.o.LerpToRef(this.target, Pw, Uw, this.Rt), 10 * pw.o.Distance(this.target, Pw) / Fw < Qw.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.cV(Pw), this.setTarget(this.target, !1, !0, !0)) : ww = !0
```

#### 214. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3770-L3772` → after: `L3770-L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3770-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3770-L3772) · [Before (L3770-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3770-L3772)

```diff
-                 const JI = gI.i.RotationAlphaBetaGammaToRef(SI(this._goalAlpha, this.alpha), SI(this._goalBeta, this.beta), 0, gI.p.Quaternion[0]),
-                   pI = gI.i.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, gI.p.Quaternion[1]),
-                   rI = gI.i.SlerpToRef(pI, JI, iI, gI.p.Quaternion[2]);
+                 const Pw = pw.f.RotationAlphaBetaGammaToRef(Cw(this._goalAlpha, this.alpha), Cw(this._goalBeta, this.beta), 0, pw.m.Quaternion[0]),
+                   Fw = pw.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, pw.m.Quaternion[1]),
+                   Dw = pw.f.SlerpToRef(Fw, Pw, Uw, pw.m.Quaternion[2]);
```

#### 215. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3774-L3775` → after: `L3774-L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3774-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3774-L3775) · [Before (L3774-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3774-L3775)

```diff
-                 const mI = rI.toAlphaBetaGammaToRef(gI.p.pC[0]);
-                 if (this.alpha = mI.x, this.beta = mI.y, rI.isApprox(JI, eI.c / 5)) {
+                 const uw = Dw.toAlphaBetaGammaToRef(pw.m.FY[0]);
+                 if (this.alpha = uw.x, this.beta = uw.y, Dw.isApprox(Pw, Qw.b / 5)) {
```

#### 216. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3777` → after: `L3777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3777) · [Before (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3777)

```diff
-                   const II = JI.toAlphaBetaGammaToRef(gI.p.pC[0]);
+                   const ww = Pw.toAlphaBetaGammaToRef(pw.m.FY[0]);
```

#### 217. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3781-L3783` → after: `L3781-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3781-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3781-L3783) · [Before (L3781-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3781-L3783)

```diff
-               if (isNaN(this._goalRadius) || (this.radius += (pI - this.radius) * iI, Math.abs(pI / this.radius - 1) < eI.c ? (this._goalRadius = NaN, this.radius = pI) : II = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
-                 const JI = gI.p.Vector2[0].set(SI(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), SI(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
-                 gI.t.LerpToRef(this.targetScreenOffset, JI, iI, this.targetScreenOffset), gI.t.Distance(this.targetScreenOffset, JI) < eI.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.WU(JI)) : II = !0
+               if (isNaN(this._goalRadius) || (this.radius += (Fw - this.radius) * Uw, Math.abs(Fw / this.radius - 1) < Qw.b ? (this._goalRadius = NaN, this.radius = Fw) : ww = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
+                 const Pw = pw.m.Vector2[0].set(Cw(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Cw(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
+                 pw.n.LerpToRef(this.targetScreenOffset, Pw, Uw, this.targetScreenOffset), pw.n.Distance(this.targetScreenOffset, Pw) < Qw.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.cV(Pw)) : ww = !0
```

#### 218. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3793` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3793) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3793)

```diff
-             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || gI.v.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
+             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || pw.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
```

#### 219. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3804` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3804) · [Before (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3804)

```diff
-             this._position.equals(II) || (this._position.WU(II), this.rebuildAnglesAndRadius())
+             this._position.equals(ww) || (this._position.cV(ww), this.rebuildAnglesAndRadius())
```

#### 220. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3810) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3810)

```diff
-             if (pI = this.overrideCloneAlphaBetaRadius ?? pI, II.computeWorldMatrix) JI && II.e_ ? this._targetBoundingCenter = II.e_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, II.computeWorldMatrix(), this._targetHost = II, this.Ox = this._getTargetPo … [truncated]
+             if (Fw = this.overrideCloneAlphaBetaRadius ?? Fw, ww.computeWorldMatrix) Pw && ww.W4 ? this._targetBoundingCenter = ww.W4().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ww.computeWorldMatrix(), this._targetHost = ww, this.Rt = this._getTargetPo … [truncated]
```

#### 221. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3815` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3815) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3815)

```diff
-               this._targetHost = null, this.Ox = JI, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
+               this._targetHost = null, this.Rt = Pw, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
```

#### 222. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3826-L3827` → after: `L3826-L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3826-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3826-L3827) · [Before (L3826-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3826-L3827)

```diff
-             if (this._computationVector.WiI(this.radius * II * pI, this.radius * iI, this.radius * JI * pI), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || gI.v.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
-               const II = this.k_().collisionCoordinator;
+             if (this._computationVector.dUw(this.radius * ww * Fw, this.radius * Uw, this.radius * Pw * Fw), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || pw.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
+               const ww = this.K4().collisionCoordinator;
```

#### 223. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3830` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3830) · [Before (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3830)

```diff
-               this._position.WU(this._newPosition);
+               this._position.cV(this._newPosition);
```

#### 224. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3832` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3832) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3832)

```diff
-               this.allowUpsideDown && pI < 0 && (II = II.Ze()), this._computeViewMatrix(this._position, rI, II), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
+               this.allowUpsideDown && Fw < 0 && (ww = ww.EQ()), this._computeViewMatrix(this._position, Dw, ww), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
```

#### 225. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3834` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3834) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3834)

```diff
-             return this._currentTarget.WU(rI), this._viewMatrix
+             return this._currentTarget.cV(Dw), this._viewMatrix
```

#### 226. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3838-L3839` → after: `L3838-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3838-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3838-L3839) · [Before (L3838-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3838-L3839)

```diff
-             II = II || this.k_().meshes;
-             const iI = uI.b.MinMax(II);
+             ww = ww || this.K4().meshes;
+             const Uw = Kw.c.MinMax(ww);
```

#### 227. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3842` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3842) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3842)

```diff
-               const II = this.k_().DH().getAspectRatio(this),
+               const ww = this.K4().jW().getAspectRatio(this),
```

#### 228. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3855-L3856` → after: `L3855-L3856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3855-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3855-L3856) · [Before (L3855-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3855-L3856)

```diff
-               const pI = II || this.k_().meshes;
-               JI = uI.b.MinMax(pI), iI = gI.v.Distance(JI.min, JI.max)
+               const Fw = ww || this.K4().meshes;
+               Pw = Kw.c.MinMax(Fw), Uw = pw.o.Distance(Pw.min, Pw.max)
```

#### 229. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3860` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3860) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3860)

```diff
-             this.Ox = uI.b.Center(JI), pI || (this.maxZ = 2 * iI)
+             this.Rt = Kw.c.Center(Pw), Fw || (this.maxZ = 2 * Uw)
```

#### 230. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3875` → after: `L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3875) · [Before (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3875)

```diff
-             const rI = new II(JI, this.alpha + pI, this.beta, this.radius, this.Ox, this.k_());
+             const Dw = new ww(Pw, this.alpha + Fw, this.beta, this.radius, this.Rt, this.K4());
```

#### 231. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3896-L3897` → after: `L3896-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3896-L3897) · [Before (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3896-L3897)

```diff
-             const pI = gI.v.Distance(II, JI),
-               rI = this.k_().DH().getAspectRatio(this),
+             const Fw = pw.o.Distance(ww, Pw),
+               Dw = this.K4().jW().getAspectRatio(this),
```

#### 232. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L3913)

```diff
-           JI = [(0, mI.L)()], iI = [(0, mI.L)()], pI = [(0, mI.L)()], MI = [(0, mI.L)()], xI = [(0, mI.J)("target")], kI = [(0, mI.B)("targetHost")], DI = [(0, mI.L)()], LI = [(0, mI.L)()], ZI = [(0, mI.L)()], yI = [(0, mI.L)()], cI = [(0, mI.L)()], nI = [(0, mI.L)()], CI = [(0,  … [truncated]
+           Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], Fw = [(0, uw.D)()], Lw = [(0, uw.D)()], tw = [(0, uw.A)("target")], ew = [(0, uw.r)("targetHost")], Ew = [(0, uw.D)()], Zw = [(0, uw.D)()], aw = [(0, uw.D)()], lw = [(0, uw.D)()], dw = [(0, uw.D)()], Hw = [(0, uw.D)()], qw = [(0,  … [truncated]
```

#### 233. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4017` → after: `L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4017) · [Before (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4017)

```diff
-             name: "Ox",
+             name: "Rt",
```

#### 234. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4021-L4022` → after: `L4021-L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4021-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4021-L4022) · [Before (L4021-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4021-L4022)

```diff
-               has: II => "Ox" in II,
-               get: II => II.Ox,
+               has: ww => "Rt" in ww,
+               get: ww => ww.Rt,
```

#### 235. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4024` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4024) · [Before (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4024)

```diff
-                 II.Ox = JI
+                 ww.Rt = Pw
```

#### 236. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4271` → after: `L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4271) · [Before (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4271)

```diff
-     dI || (dI = !0, MI.c.AddNodeConstructor("ArcRotateCamera", ((II, JI) => () => new TI(II, 0, 0, 1, gI.v.Zero(), JI))), (0, oI.g)("BABYLON.ArcRotateCamera", TI))
+     Rw || (Rw = !0, Lw.d.AddNodeConstructor("ArcRotateCamera", ((ww, Pw) => () => new yw(ww, 0, 0, 1, pw.o.Zero(), Pw))), (0, kw.e)("BABYLON.ArcRotateCamera", yw))
```

#### 237. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4273` → after: `L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4273) · [Before (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4273)

```diff
-   46165: (II, JI, iI) => {
+   45601: (ww, Pw, Uw) => {
```

#### 238. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4277-L4291` → after: `L4277-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4277-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4277-L4291) · [Before (L4277-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4277-L4291)

```diff
-     var pI = iI(43640),
-       rI = iI(43642),
-       mI = iI(43515),
-       EI = iI(43596),
-       gI = iI(43635),
-       wI = iI(46174),
-       MI = iI(43627),
-       uI = iI(43440),
-       xI = iI(43662),
-       kI = iI(43435),
-       eI = iI(43461),
-       PI = iI(43674),
-       DI = iI(43657),
-       LI = iI(43719);
-     var XI = iI(43520);
+     var Fw = Uw(43112),
+       Dw = Uw(43117),
+       uw = Uw(42973),
+       jw = Uw(43082),
+       pw = Uw(43104),
+       ow = Uw(45610),
+       Lw = Uw(43099),
+       Kw = Uw(42913),
+       tw = Uw(43140),
+       ew = Uw(42905),
+       Qw = Uw(42929),
+       hw = Uw(43155),
+       Ew = Uw(43131),
+       Zw = Uw(43184);
+     var gw = Uw(42981);
```

#### 239. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4295` → after: `L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4295) · [Before (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4295)

```diff
-         let JI, iI, MI, qI, hI, ZI, KI, yI, cI, nI = gI.c,
+         let Pw, Uw, Lw, nw, sw, aw, Aw, lw, dw, Hw = pw.d,
```

#### 240. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4315` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4315) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4315)

```diff
-             const JI = this.k_();
+             const Pw = this.K4();
```

#### 241. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4322)

```diff
-             this._rotationY = II, this.setReflectionTextureMatrix(EI.e.RotationY(this._rotationY))
+             this._rotationY = ww, this.setReflectionTextureMatrix(jw.d.RotationY(this._rotationY))
```

#### 242. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4347` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4347) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4347)

```diff
-             super(JI), this._delayedOnLoad = (0, pI.i)(this, CI), this.onLoadObservable = new uI.c, this.url = (0, pI.i)(this, FI, void 0), this.boundingBoxPosition = ((0, pI.i)(this, NI), (0, pI.i)(this, AI, EI.v.Zero())), this._boundingBoxSize = (0, pI.i)(this, VI), this._rotat … [truncated]
+             super(Pw), this._delayedOnLoad = (0, Fw.h)(this, qw), this.onLoadObservable = new Kw.c, this.url = (0, Fw.h)(this, Mw, void 0), this.boundingBoxPosition = ((0, Fw.h)(this, mw), (0, Fw.h)(this, fw, jw.o.Zero())), this._boundingBoxSize = (0, Fw.h)(this, Bw), this._rotat … [truncated]
```

#### 243. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4354` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4354) · [Before (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4354)

```diff
-             }, XI.d.prototype._cascadeLoadFiles = function(II, JI, iI) {
+             }, gw.c.prototype._cascadeLoadFiles = function(ww, Pw, Uw) {
```

#### 244. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4359` → after: `L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4359) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4359)

```diff
-             }, XI.d.prototype._cascadeLoadImgs = function(II, JI, iI, pI) {
+             }, gw.c.prototype._cascadeLoadImgs = function(ww, Pw, Uw, Fw) {
```

#### 245. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4365` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4365) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4365)

```diff
-             }, XI.d.prototype._partialLoadImg = function(II, JI, iI, pI, rI, mI) {
+             }, gw.c.prototype._partialLoadImg = function(ww, Pw, Uw, Fw, Dw, uw) {
```

#### 246. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4368-L4369` → after: `L4368-L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4368-L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4368-L4369) · [Before (L4368-L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4368-L4369)

```diff
-               const wI = (0, DI.b)();
-               (0, PI.o)(II, (II => {
+               const ow = (0, Ew.d)();
+               (0, hw.l)(ww, (ww => {
```

#### 247. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4374` → after: `L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4374) · [Before (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4374)

```diff
-             }, XI.d.prototype.createCubeTextureBase = function(II, JI, iI, pI) {
+             }, gw.c.prototype.createCubeTextureBase = function(ww, Pw, Uw, Fw) {
```

#### 248. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4387` → after: `L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4387) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4387)

```diff
-               const qI = xI || new kI.d(this, 7);
+               const nw = tw || new ew.e(this, 7);
```

#### 249. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4398` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4398) · [Before (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4398)

```diff
-                   qI.dispose(), mI ? mI(II, JI) : II && eI.e.Warn(II)
+                   nw.dispose(), uw ? uw(ww, Pw) : ww && Qw.b.Warn(ww)
```

#### 250. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4401` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4401) · [Before (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4401)

```diff
-                   II === hI ? mI && yI(mI.status + " " + mI.statusText, xI) : (eI.e.Warn(`Failed to load ${II}, falling back to the ${hI}`), this.createCubeTextureBase(hI, JI, iI, !!pI, rI, yI, EI, gI, wI, MI, uI, qI, PI, DI, XI, HI))
+                   ww === sw ? uw && lw(uw.status + " " + uw.statusText, tw) : (Qw.b.Warn(`Failed to load ${ww}, falling back to the ${sw}`), this.createCubeTextureBase(sw, Pw, Uw, !!Fw, Dw, lw, jw, pw, ow, Lw, Kw, nw, hw, Ew, gw, Ww))
```

#### 251. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4418` → after: `L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4418) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4418)

```diff
-             }), this.name = II, this.url = II, this._noMipmap = mI, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = EI.e.Identity(), this.coordinatesMode = wI.h.CUBIC_MODE;
+             }), this.name = ww, this.url = ww, this._noMipmap = uw, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = jw.d.Identity(), this.coordinatesMode = ow.f.CUBIC_MODE;
```

#### 252. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4420` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4420) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4420)

```diff
-             null === rI || Array.isArray(rI) ? (this._noMipmap = mI, this._format = qI, this._createPolynomials = KI, iI = rI, this._loaderOptions = nI, this._useSRGBBuffer = dI, this._lodScale = yI, this._lodOffset = cI) : (iI = rI.extensions ?? null, this._noMipmap = rI.noMipma … [truncated]
+             null === Dw || Array.isArray(Dw) ? (this._noMipmap = uw, this._format = nw, this._createPolynomials = Aw, Uw = Dw, this._loaderOptions = Hw, this._useSRGBBuffer = Rw, this._lodScale = lw, this._lodOffset = dw) : (Uw = Dw.extensions ?? null, this._noMipmap = Dw.noMipma … [truncated]
```

#### 253. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4455-L4459` → after: `L4455-L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4455-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4455-L4459) · [Before (L4455-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4455-L4459)

```diff
-             if (II.isIdentity() !== this._textureMatrix.isIdentity() && this.k_()?.markAllMaterialsAsDirty(1, (II => -1 !== II.getActiveTextures().indexOf(this))), this._textureMatrix = II, !this.k_()?.useRightHandedSystem) return;
-             const JI = EI.p.pC[0],
-               iI = EI.p.Quaternion[0],
-               pI = EI.p.pC[1];
-             this._textureMatrix.decompose(JI, iI, pI), iI.z *= -1, iI.w *= -1, EI.e.ComposeToRef(JI, iI, pI, this._textureMatrixRefraction)
+             if (ww.isIdentity() !== this._textureMatrix.isIdentity() && this.K4()?.markAllMaterialsAsDirty(1, (ww => -1 !== ww.getActiveTextures().indexOf(this))), this._textureMatrix = ww, !this.K4()?.useRightHandedSystem) return;
+             const Pw = jw.m.FY[0],
+               Uw = jw.m.Quaternion[0],
+               Fw = jw.m.FY[1];
+             this._textureMatrix.decompose(Pw, Uw, Fw), Uw.z *= -1, Uw.w *= -1, jw.d.ComposeToRef(Pw, Uw, Fw, this._textureMatrixRefraction)
```

#### 254. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4462` → after: `L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4462) · [Before (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4462)

```diff
-             return this.k_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
+             return this.K4()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
```

#### 255. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4467` → after: `L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4467) · [Before (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4467)

```diff
-             const iI = this.k_(),
+             const Uw = this.K4(),
```

#### 256. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4471` → after: `L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4471) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4471)

```diff
-                 this.onLoadObservable.notifyObservers(this), pI && (pI.dispose(), this.k_()?.markAllMaterialsAsDirty(1)), II && II()
+                 this.onLoadObservable.notifyObservers(this), Fw && (Fw.dispose(), this.K4()?.markAllMaterialsAsDirty(1)), ww && ww()
```

#### 257. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4477` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4477) · [Before (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4477)

```diff
-                 }, JI && JI(II, iI), wI.h.OnTextureLoadErrorObservable.notifyObservers(this)
+                 }, Pw && Pw(ww, Uw), ow.f.OnTextureLoadErrorObservable.notifyObservers(this)
```

#### 258. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4479` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4479) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4479)

```diff
-             this._texture ? this._texture.isReady ? mI.b.SetImmediate((() => rI())) : this._texture.onLoadedObservable.add((() => rI())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, iI, this._lodScale, this._lodOffset, II, EI, th … [truncated]
+             this._texture ? this._texture.isReady ? uw.c.SetImmediate((() => Dw())) : this._texture.onLoadedObservable.add((() => Dw())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Uw, this._lodScale, this._lodOffset, ww, jw, th … [truncated]
```

#### 259. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4485` → after: `L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4485) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4485)

```diff
-                 const iI = new II(this.url, this.k_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
+                 const Uw = new ww(this.url, this.K4() || this._getEngine(), this._extensions, this._noMipmap, this._files);
```

#### 260. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4492` → after: `L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4492) · [Before (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4492)

```diff
-           JI = [(0, rI.L)()], iI = [(0, rI.J)()], MI = [(0, rI.J)()], qI = [(0, rI.L)("rotationY")], hI = [(0, rI.L)("files")], ZI = [(0, rI.L)("forcedExtension")], KI = [(0, rI.L)("extensions")], yI = [(0, rI.y)("textureMatrix")], cI = [(0, rI.y)("textureMatrixRefraction")], (0, … [truncated]
+           Pw = [(0, Dw.D)()], Uw = [(0, Dw.A)()], Lw = [(0, Dw.A)()], nw = [(0, Dw.D)("rotationY")], sw = [(0, Dw.D)("files")], aw = [(0, Dw.D)("forcedExtension")], Aw = [(0, Dw.D)("extensions")], lw = [(0, Dw.q)("textureMatrix")], dw = [(0, Dw.q)("textureMatrixRefraction")], (0, … [truncated]
```

#### 261. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4635` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4635) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4635)

```diff
-       if (II.boundingBoxPosition && (pI.boundingBoxPosition = EI.v.FromArray(II.boundingBoxPosition)), II.boundingBoxSize && (pI.boundingBoxSize = EI.v.FromArray(II.boundingBoxSize)), II.animations)
+       if (ww.boundingBoxPosition && (Fw.boundingBoxPosition = jw.o.FromArray(ww.boundingBoxPosition)), ww.boundingBoxSize && (Fw.boundingBoxSize = jw.o.FromArray(ww.boundingBoxSize)), ww.animations)
```

#### 262. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4638` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4638) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4638)

```diff
-             iI = (0, MI.e)("BABYLON.Animation");
+             Uw = (0, Lw.b)("BABYLON.Animation");
```

#### 263. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4643` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4643) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4643)

```diff
-     hI || (hI = !0, qI.CreateFromImages = ZI, qI.CreateFromPrefilteredData = KI, qI.Parse = yI, wI.h._CubeTextureParser = yI, (0, MI.g)("BABYLON.CubeTexture", qI))
+     sw || (sw = !0, nw.CreateFromImages = aw, nw.CreateFromPrefilteredData = Aw, nw.Parse = lw, ow.f._CubeTextureParser = lw, (0, Lw.e)("BABYLON.CubeTexture", nw))
```

#### 264. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4645` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4645) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4645)

```diff
-   46225: (II, JI, iI) => {
+   45652: (ww, Pw, Uw) => {
```

#### 265. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4649-L4653` → after: `L4649-L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4649-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4649-L4653) · [Before (L4649-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4649-L4653)

```diff
-     var pI = iI(43461),
-       rI = iI(46174),
-       mI = iI(43554),
-       EI = iI(43450),
-       gI = iI(43435);
+     var Fw = Uw(42929),
+       Dw = Uw(45610),
+       uw = Uw(43028),
+       jw = Uw(42920),
+       pw = Uw(42905);
```

#### 266. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4655` → after: `L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4655) · [Before (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4655)

```diff
-     class MI extends rI.h {
+     class Lw extends Dw.f {
```

#### 267. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4662-L4664` → after: `L4662-L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4662-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4662-L4664) · [Before (L4662-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4662-L4664)

```diff
-         super(null, kI ? iI : iI?.ip, kI ? !pI : iI, xI, MI, void 0, void 0, void 0, void 0, uI), wI || (wI = !0, EI.ThinEngine.prototype.createDynamicTexture = function(II, JI, iI, pI) {
-           const rI = new gI.d(this, 4);
-           return rI.baseWidth = II, rI.baseHeight = JI, iI && (II = this.needPOTTextures ? (0, mI.i)(II, this._caps.maxTextureSize) : II, JI = this.needPOTTextures ? (0, mI.i)(JI, this._caps.maxTextureSize) : JI), rI.width = II, rI.height = JI, rI.isReady = !1, rI.generateMipMaps … [truncated]
+         super(null, ew ? Uw : Uw?.OF, ew ? !Fw : Uw, tw, Lw, void 0, void 0, void 0, void 0, Kw), ow || (ow = !0, jw.ThinEngine.prototype.createDynamicTexture = function(ww, Pw, Uw, Fw) {
+           const Dw = new pw.e(this, 4);
+           return Dw.baseWidth = ww, Dw.baseHeight = Pw, Uw && (ww = this.needPOTTextures ? (0, uw.e)(ww, this._caps.maxTextureSize) : ww, Pw = this.needPOTTextures ? (0, uw.e)(Pw, this._caps.maxTextureSize) : Pw), Dw.width = ww, Dw.height = Pw, Dw.isReady = !1, Dw.generateMipMaps … [truncated]
```

#### 268. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4678` → after: `L4678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4678) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4678)

```diff
-         }), this.name = II, this.wrapU = rI.h.CLAMP_ADDRESSMODE, this.wrapV = rI.h.CLAMP_ADDRESSMODE, this._generateMipMaps = pI;
+         }), this.name = ww, this.wrapU = Dw.f.CLAMP_ADDRESSMODE, this.wrapV = Dw.f.CLAMP_ADDRESSMODE, this._generateMipMaps = Fw;
```

#### 269. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4736` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4736) · [Before (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4736)

```diff
-         const II = this.k_();
+         const ww = this.K4();
```

#### 270. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4743-L4744` → after: `L4743-L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4743-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4743-L4744) · [Before (L4743-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4743-L4744)

```diff
-         const II = this.k_();
-         II && !II.isReady() && pI.e.Warn("The scene must be ready before serializing the dynamic texture");
+         const ww = this.K4();
+         ww && !ww.isReady() && Fw.b.Warn("The scene must be ready before serializing the dynamic texture");
```

#### 271. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4756` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4756) · [Before (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4756)

```diff
-   46199: (II, JI, iI) => {
+   45631: (ww, Pw, Uw) => {
```

#### 272. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4758` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4758) · [Before (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4758)

```diff
-       e: () => rI
+       c: () => Dw
```

#### 273. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4760-L4761` → after: `L4760-L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4760-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4760-L4761) · [Before (L4760-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4760-L4761)

```diff
-     var pI = iI(46174);
-     class rI extends pI.h {
+     var Fw = Uw(45610);
+     class Dw extends Fw.f {
```

#### 274. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4768` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4768) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4768)

```diff
-           MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : pI.h.TRILINEAR_SAMPLINGMODE,
+           Lw = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Fw.f.TRILINEAR_SAMPLINGMODE,
```

#### 275. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4772` → after: `L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4772) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4772)

```diff
-         super(null, EI, !gI, wI), this.format = mI, this._texture = EI.DH().createRawTexture2DArray(II, JI, iI, rI, mI, gI, wI, MI, null, uI, xI ?? 0, kI), this._depth = rI, this.is2DArray = !0
+         super(null, jw, !pw, ow), this.format = uw, this._texture = jw.jW().createRawTexture2DArray(ww, Pw, Uw, Dw, uw, pw, ow, Lw, null, Kw, tw ?? 0, ew), this._depth = Dw, this.is2DArray = !0
```

#### 276. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4785` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4785) · [Before (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4785)

```diff
-   46182: (II, JI, iI) => {
+   45619: (ww, Pw, Uw) => {
```

#### 277. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4787` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4787) · [Before (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4787)

```diff
-       e: () => pI.h
+       b: () => Fw.f
```

#### 278. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4789-L4790` → after: `L4789-L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4789-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4789-L4790) · [Before (L4789-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4789-L4790)

```diff
-     var pI = iI(46174);
-     (0, pI.d)()
+     var Fw = Uw(45610);
+     (0, Fw.e)()
```

#### 279. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4792)

```diff
-   46191: (II, JI, iI) => {
+   45626: (ww, Pw, Uw) => {
```

#### 280. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4794` → after: `L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4794) · [Before (L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4794)

```diff
-       c: () => pI.b
+       e: () => Fw.d
```

#### 281. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4796-L4797` → after: `L4796-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4796-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4796-L4797) · [Before (L4796-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4796-L4797)

```diff
-     var pI = iI(43993);
-     (0, pI.c)()
+     var Fw = Uw(43475);
+     (0, Fw.e)()
```

#### 282. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4799-L4800` → after: `L4799-L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4799-L4800) · [Before (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4799-L4800)

```diff
-   46145: (II, JI, iI) => {
-     (0, iI(44077).f)()
+   45584: (ww, Pw, Uw) => {
+     (0, Uw(43575).e)()
```

#### 283. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4802` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4802) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4802)

```diff
-   46211: (II, JI, iI) => {
+   45646: (ww, Pw, Uw) => {
```

#### 284. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4804)

```diff
-       b: () => pI.b
+       e: () => Fw.c
```

#### 285. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4806-L4807` → after: `L4806-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4806-L4807) · [Before (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4806-L4807)

```diff
-     var pI = iI(44028);
-     (0, pI.c)()
+     var Fw = Uw(43517);
+     (0, Fw.e)()
```

#### 286. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4809` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4809) · [Before (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4809)

```diff
-   45246: (II, JI, iI) => {
+   44694: (ww, Pw, Uw) => {
```

#### 287. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4811` → after: `L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4811) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4811)

```diff
-       b: () => pI.g
+       e: () => Fw.h
```

#### 288. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4813-L4814` → after: `L4813-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4813-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/339.js#L4813-L4814) · [Before (L4813-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/339.js#L4813-L4814)

```diff
-     var pI = iI(44066);
-     (0, pI.d)()
+     var Fw = Uw(43563);
+     (0, Fw.e)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (1993 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4)

```diff
-   43780: (II, JI, iI) => {
+   43259: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L6-L8)

```diff
-       e: () => gI,
-       g: () => DI,
-       k: () => MI,
+       d: () => pw,
+       f: () => Ew,
+       j: () => Lw,
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L11-L14)

```diff
-     var pI = iI(43551),
-       rI = iI(43461),
-       mI = iI(43701),
-       EI = iI(43576);
+     var Fw = Uw(43022),
+       Dw = Uw(42929),
+       uw = Uw(43171),
+       jw = Uw(43066);
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L26)

```diff
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, EI.c)(), II && II.k_ ? this._engine = II.k_().DH() : this._engine = II, this._updatable = iI, this._instanced = gI, this._divisor = MI || 1, this._label = uI, JI instanceof pI.e ? (this._data = null, this._buffer = JI) … [truncated]
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, jw.b)(), ww && ww.K4 ? this._engine = ww.K4().jW() : this._engine = ww, this._updatable = Uw, this._instanced = pw, this._divisor = Lw || 1, this._label = Kw, Pw instanceof Fw.c ? (this._data = null, this._buffer = Pw) … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L31-L32)

```diff
-         const gI = mI ? JI : JI * Float32Array.BYTES_PER_ELEMENT,
-           MI = pI ? mI ? pI : pI * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         const pw = uw ? Pw : Pw * Float32Array.BYTES_PER_ELEMENT,
+           Lw = Fw ? uw ? Fw : Fw * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L56)

```diff
-           rI.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+           Dw.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L64)

```diff
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, II, pI ? JI : JI * Float32Array.BYTES_PER_ELEMENT, iI ? iI * this.byteStride : void 0), this._data = 0 === JI && void 0 === iI ? II : null)
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ww, Fw ? Pw : Pw * Float32Array.BYTES_PER_ELEMENT, Uw ? Uw * this.byteStride : void 0), this._data = 0 === Pw && void 0 === Uw ? ww : null)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L97-L98)

```diff
-         const hI = (0, mI.l)(this.type);
-         XI ? (this._size = eI || (EI ? EI / hI : MI(iI)), this.byteStride = EI || this._buffer.byteStride || this._size * hI, this.byteOffset = kI || 0) : (this._size = eI || EI || MI(iI), this.byteStride = EI ? EI * hI : this._buffer.byteStride || this._size * hI, this.byteOffse … [truncated]
+         const sw = (0, uw.o)(this.type);
+         gw ? (this._size = Qw || (jw ? jw / sw : Lw(Uw)), this.byteStride = jw || this._buffer.byteStride || this._size * sw, this.byteOffset = ew || 0) : (this._size = Qw || jw || Lw(Uw), this.byteStride = jw ? jw * sw : this._buffer.byteStride || this._size * sw, this.byteOffse … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L119)

```diff
-             throw new Error(`Invalid vertex buffer type '${II}'`)
+             throw new Error(`Invalid vertex buffer type '${ww}'`)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L139)

```diff
-         return iI ? (0, mI.k)(iI, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, II, JI) : null
+         return Uw ? (0, uw.m)(Uw, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ww, Pw) : null
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L148)

```diff
-         return this.byteStride / (0, mI.l)(this.type)
+         return this.byteStride / (0, uw.o)(this.type)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L150-L151)

```diff
-       lpI() {
-         return this.byteOffset / (0, mI.l)(this.type)
+       CFw() {
+         return this.byteOffset / (0, uw.o)(this.type)
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L154)

```diff
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, mI.l)(this.type) : this._size
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, uw.o)(this.type) : this._size
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L176)

```diff
-         (0, mI.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, II, this.normalized, ((II, iI) => {
+         (0, uw.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ww, this.normalized, ((ww, Uw) => {
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L213)

```diff
-       return (0, mI.l)(II)
+       return (0, uw.o)(ww)
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L217)

```diff
-       (0, mI.f)(II, JI, iI, pI, rI, EI, gI, ((II, JI) => {
+       (0, uw.i)(ww, Pw, Uw, Fw, Dw, jw, pw, ((ww, Pw) => {
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L223)

```diff
-       return (0, mI.k)(II, JI, iI, pI, rI, EI, gI, wI)
+       return (0, uw.m)(ww, Pw, Uw, Fw, Dw, jw, pw, ow)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L232)

```diff
-   43701: (II, JI, iI) => {
+   43171: (ww, Pw, Uw) => {
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L234-L239` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L234-L239) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L234-L239)

```diff
-       c: () => xI,
-       f: () => wI,
-       h: () => kI,
-       k: () => MI,
-       l: () => gI,
-       o: () => uI
+       e: () => tw,
+       i: () => ow,
+       j: () => ew,
+       m: () => Lw,
+       o: () => pw,
+       r: () => Kw
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L241-L242)

```diff
-     var pI = iI(43461),
-       rI = iI(43710);
+     var Fw = Uw(42929),
+       Dw = Uw(43175);
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L248)

```diff
-           return pI && (JI = Math.max(JI / 127, -1)), JI
+           return Fw && (Pw = Math.max(Pw / 127, -1)), Pw
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L252)

```diff
-           return pI && (JI /= 255), JI
+           return Fw && (Pw /= 255), Pw
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L256)

```diff
-           return pI && (JI = Math.max(JI / 32767, -1)), JI
+           return Fw && (Pw = Math.max(Pw / 32767, -1)), Pw
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L260)

```diff
-           return pI && (JI /= 65535), JI
+           return Fw && (Pw /= 65535), Pw
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L271)

```diff
-           throw new Error(`Invalid component type ${JI}`)
+           throw new Error(`Invalid component type ${Pw}`)
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L302)

```diff
-           throw new Error(`Invalid component type ${JI}`)
+           throw new Error(`Invalid component type ${Pw}`)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L320)

```diff
-           throw new Error(`Invalid type '${II}'`)
+           throw new Error(`Invalid type '${ww}'`)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L364)

```diff
-           return 0 !== (3 & JI) && (pI.e.Warn("Float array must be aligned to 4-bytes border"), uI = !0), uI ? new Float32Array(II.buffer.slice(JI, JI + kI * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(II.buffer, JI, kI)
+           return 0 !== (3 & Pw) && (Fw.b.Warn("Float array must be aligned to 4-bytes border"), Kw = !0), Kw ? new Float32Array(ww.buffer.slice(Pw, Pw + ew * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ww.buffer, Pw, ew)
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L391)

```diff
-               throw new Error(`Invalid component type '${II}'`)
+               throw new Error(`Invalid component type '${ww}'`)
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L422)

```diff
-       return 1 !== uI && 0 !== (PI & uI - 1) && (pI.e.Warn("Array must be aligned to border of element size. Data will be copied."), MI = !0), MI ? new xI(eI.slice(PI, PI + kI * uI)) : new xI(eI, PI, kI)
+       return 1 !== Kw && 0 !== (hw & Kw - 1) && (Fw.b.Warn("Array must be aligned to border of element size. Data will be copied."), Lw = !0), Lw ? new tw(Qw.slice(hw, hw + ew * Kw)) : new tw(Qw, hw, ew)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L435)

```diff
-         if (0 !== (3 & JI)) return pI.e.Warn("Float array must be aligned to 4-bytes border"), void uI.set(new Float32Array(II.buffer.slice(JI, JI + kI * Float32Array.BYTES_PER_ELEMENT)));
+         if (0 !== (3 & Pw)) return Fw.b.Warn("Float array must be aligned to 4-bytes border"), void Kw.set(new Float32Array(ww.buffer.slice(Pw, Pw + ew * Float32Array.BYTES_PER_ELEMENT)));
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L453)

```diff
-   43551: (II, JI, iI) => {
+   43022: (ww, Pw, Uw) => {
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L455)

```diff
-       e: () => pI
+       c: () => Fw
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L467)

```diff
-   43870: (II, JI, iI) => {
+   43340: (ww, Pw, Uw) => {
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L471-L482` → after: `L471-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L471-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L471-L482) · [Before (L471-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L471-L482)

```diff
-     var pI = iI(43640),
-       rI = iI(43642),
-       mI = iI(43747),
-       EI = iI(43440),
-       gI = iI(43596),
-       wI = iI(43879),
-       MI = iI(43461),
-       uI = iI(43498),
-       xI = iI(43884),
-       kI = iI(43836),
-       eI = iI(43572),
-       PI = iI(43662);
+     var Fw = Uw(43112),
+       Dw = Uw(43117),
+       uw = Uw(43224),
+       jw = Uw(42913),
+       pw = Uw(43082),
+       ow = Uw(43349),
+       Lw = Uw(42929),
+       Kw = Uw(42965),
+       tw = Uw(43357),
+       ew = Uw(43308),
+       Qw = Uw(43051),
+       hw = Uw(43140);
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L485)

```diff
-       let JI, iI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI, VI, bI = wI.c,
+       let Pw, Uw, Ew, Zw, gw, Ww, nw, sw, aw, Aw, lw, dw, Hw, qw, Mw, mw, fw, Bw, zw = ow.d,
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L526)

```diff
-           if (this.mode === II.PERSPECTIVE_CAMERA) this.fovMode === II.FOVMODE_VERTICAL_FIXED ? (iI = 2 * this.minZ * Math.tan(this.fov / 2), JI = this.DH().getAspectRatio(this) * iI) : (JI = 2 * this.minZ * Math.tan(this.fov / 2), iI = JI / this.DH().getAspectRatio(this));
+           if (this.mode === ww.PERSPECTIVE_CAMERA) this.fovMode === ww.FOVMODE_VERTICAL_FIXED ? (Uw = 2 * this.minZ * Math.tan(this.fov / 2), Pw = this.jW().getAspectRatio(this) * Uw) : (Pw = 2 * this.minZ * Math.tan(this.fov / 2), Uw = Pw / this.jW().getAspectRatio(this));
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L528-L529` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L528-L529) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L528-L529)

```diff
-             const II = this.DH().getRenderWidth() / 2,
-               pI = this.DH().getRenderHeight() / 2;
+             const ww = this.jW().getRenderWidth() / 2,
+               Fw = this.jW().getRenderHeight() / 2;
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L584)

```diff
-           (0, eI.b)(), super(JI, rI, !1), this.inputs = (0, pI.i)(this, WI), this._position = (0, pI.i)(this, GI, gI.v.Zero()), this._upVector = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, gI.v.Up())), this.oblique = ((0, pI.i)(this, fI), null), this._orthoLeft = null, this._orthoR … [truncated]
+           (0, Qw.c)(), super(Pw, Dw, !1), this.inputs = (0, Fw.h)(this, Yw), this._position = (0, Fw.h)(this, Sw, pw.o.Zero()), this._upVector = ((0, Fw.h)(this, iw), (0, Fw.h)(this, kw, pw.o.Up())), this.oblique = ((0, Fw.h)(this, xw), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L599)

```diff
-           return "ie"
+           return "Ve"
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L628)

```diff
-           super._initCache(), this._cache.position = new gI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+           super._initCache(), this._cache.position = new pw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new pw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L631)

```diff
-           II || super._updateCache(), this._cache.position.WU(this.position), this._cache.upVector.WU(this.upVector)
+           ww || super._updateCache(), this._cache.position.cV(this.position), this._cache.upVector.cV(this.upVector)
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L643)

```diff
-           const pI = this.DH();
+           const Fw = this.jW();
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L678)

```diff
-           return !II.isReusable() && this._postProcesses.indexOf(II) > -1 ? (MI.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == JI || JI < 0 ? this._postProcesses.push(II) : null === this._postProcesses[JI] ? this._postProcesses[JI] = II : … [truncated]
+           return !ww.isReusable() && this._postProcesses.indexOf(ww) > -1 ? (Lw.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Pw || Pw < 0 ? this._postProcesses.push(ww) : null === this._postProcesses[Pw] ? this._postProcesses[Pw] = ww : … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L681)

```diff
-           const JI = this._postProcesses.indexOf(II); - 1 !== JI && (this._postProcesses[JI] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.QpI(), this._cascadePostProcessesToRigCams()
+           const Pw = this._postProcesses.indexOf(ww); - 1 !== Pw && (this._postProcesses[Pw] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.GFw(), this._cascadePostProcessesToRigCams()
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L687)

```diff
-           return gI.e.Identity()
+           return pw.d.Identity()
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L690)

```diff
-           return !II && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.k_().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
+           return !ww && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.K4().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L702-L704` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L702-L704) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L702-L704)

```diff
-           const pI = this.DH(),
-             rI = this.k_(),
-             mI = pI.KU;
+           const Fw = this.jW(),
+             Dw = this.K4(),
+             uw = Fw.RV;
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L707)

```diff
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = pI.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), JI = rI.useRightHandedSystem ? gI.e.PerspectiveFovRHToRef … [truncated]
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Fw.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Pw = Dw.useRightHandedSystem ? pw.d.PerspectiveFovRHToRef … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L711)

```diff
-             rI.useRightHandedSystem ? this.oblique ? gI.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -II, this.orthoRight ?? II, this.orthoBottom ?? -JI, this.orthoTop ?? JI, mI ? iI : this.minZ, mI ? this.minZ : iI, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+             Dw.useRightHandedSystem ? this.oblique ? pw.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ww, this.orthoRight ?? ww, this.orthoBottom ?? -Pw, this.orthoTop ?? Pw, uw ? Uw : this.minZ, uw ? this.minZ : Uw, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L719)

```diff
-           return (this.radius || (this.target ? gI.v.Distance(this.position, this.target) : this.position.length())) + II
+           return (this.radius || (this.target ? pw.o.Distance(this.position, this.target) : this.position.length())) + ww
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L722)

```diff
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? kI.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = kI.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? ew.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ew.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L737)

```diff
-           throw (0, uI.j)("Ray")
+           throw (0, Kw.k)("Ray")
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L740)

```diff
-           throw (0, uI.j)("Ray")
+           throw (0, Kw.k)("Ray")
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L744)

```diff
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.k_().stopAnimation(this), this.k_().removeCamera … [truncated]
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.K4().stopAnimation(this), this.K4().removeCamera … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L763)

```diff
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.k_().DH().releaseRenderPassId(this.renderPassId), super.dispose(JI, iI)
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.K4().jW().releaseRenderPassId(this.renderPassId), super.dispose(Pw, Uw)
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L800)

```diff
-           return gI.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.DH().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+           return pw.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.jW().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L809)

```diff
-           for (let II = 0; II < this._rigCameras.length; II++) this._rigCameras[II].minZ = this.minZ, this._rigCameras[II].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[II].fov = this.fov, this._rigCameras[II].upVector.WU(this.upVector);
+           for (let ww = 0; ww < this._rigCameras.length; ww++) this._rigCameras[ww].minZ = this.minZ, this._rigCameras[ww].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ww].fov = this.fov, this._rigCameras[ww].upVector.cV(this.upVector);
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L815)

```diff
-           return II.uniqueId = this.uniqueId, II.type = this.getClassName(), this.parent && this.parent._serializeAsParent(II), this.inputs && this.inputs.serialize(II), PI.c.AppendSerializedAnimations(this, II), II.Lk = this.serializeAnimationRanges(), II.isEnabled = this.isEnab … [truncated]
+           return ww.uniqueId = this.uniqueId, ww.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ww), this.inputs && this.inputs.serialize(ww), hw.c.AppendSerializedAnimations(this, ww), ww.Le = this.serializeAnimationRanges(), ww.isEnabled = this.isEnab … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L819)

```diff
-           const pI = PI.c.Clone(II.GetConstructorFromName(this.getClassName(), JI, this.k_(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           const Fw = hw.c.Clone(ww.GetConstructorFromName(this.getClassName(), Pw, this.K4(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L822-L823` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L822-L823) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L822-L823)

```diff
-         vpI(II) {
-           const JI = gI.v.Zero();
+         yFw(ww) {
+           const Pw = pw.o.Zero();
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L830)

```diff
-           gI.v.TransformNormalToRef(II, this.getWorldMatrix(), JI)
+           pw.o.TransformNormalToRef(ww, this.getWorldMatrix(), Pw)
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L835)

```diff
-           const EI = wI.c.Construct(JI, iI, pI, {
+           const jw = ow.d.Construct(Pw, Uw, Fw, {
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L845)

```diff
-           let II = this.k_().useRightHandedSystem ? -1 : 1;
+           let ww = this.K4().useRightHandedSystem ? -1 : 1;
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L850)

```diff
-         JI = [(0, rI.J)("position")], iI = [(0, rI.J)("upVector")], DI = [(0, rI.L)()], LI = [(0, rI.L)()], XI = [(0, rI.L)()], HI = [(0, rI.L)()], qI = [(0, rI.L)()], hI = [(0, rI.L)()], ZI = [(0, rI.L)()], KI = [(0, rI.L)()], yI = [(0, rI.L)()], cI = [(0, rI.L)()], nI = [(0, rI … [truncated]
+         Pw = [(0, Dw.A)("position")], Uw = [(0, Dw.A)("upVector")], Ew = [(0, Dw.D)()], Zw = [(0, Dw.D)()], gw = [(0, Dw.D)()], Ww = [(0, Dw.D)()], nw = [(0, Dw.D)()], sw = [(0, Dw.D)()], aw = [(0, Dw.D)()], Aw = [(0, Dw.D)()], lw = [(0, Dw.D)()], dw = [(0, Dw.D)()], Hw = [(0, Dw … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1073` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1073) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1073)

```diff
-         throw (0, uI.j)("UniversalCamera")
+         throw (0, Kw.k)("UniversalCamera")
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1077)

```diff
-   43907: (II, JI, iI) => {
+   43379: (ww, Pw, Uw) => {
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1079-L1080` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1079-L1080) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1079-L1080)

```diff
-       b: () => EI,
-       e: () => gI
+       c: () => jw,
+       g: () => pw
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1082-L1084` → after: `L1082-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1082-L1084) · [Before (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1082-L1084)

```diff
-     var pI = iI(43461),
-       rI = iI(43662),
-       mI = iI(43870),
+     var Fw = Uw(42929),
+       Dw = Uw(43140),
+       uw = Uw(43340),
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1092)

```diff
-         this.attached[JI] ? pI.e.Warn("camera input of type " + JI + " already exists on camera") : (this.attached[JI] = II, II.camera = this.camera, II.checkInputs && (this.checkInputs = this._addCheckInputs(II.checkInputs.bind(II))), this.attachedToElement && II.attachControl(t … [truncated]
+         this.attached[Pw] ? Fw.b.Warn("camera input of type " + Pw + " already exists on camera") : (this.attached[Pw] = ww, ww.camera = this.camera, ww.checkInputs && (this.checkInputs = this._addCheckInputs(ww.checkInputs.bind(ww))), this.attachedToElement && ww.attachControl(t … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1169)

```diff
-   43894: (II, JI, iI) => {
+   43371: (ww, Pw, Uw) => {
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1173` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1173) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1173)

```diff
-     var pI = iI(43596);
+     var Fw = Uw(43082);
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1176` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1176) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1176)

```diff
-         this._cameraPosition = JI, this._behavior = iI, this.activeInput = !1, this.speed = 1, this.zpI = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+         this._cameraPosition = Pw, this._behavior = Uw, this.activeInput = !1, this.speed = 1, this.RFw = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1179)

```diff
-         const II = this._scene.DH().getDeltaTime(),
+         const ww = this._scene.jW().getDeltaTime(),
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1181-L1183` → after: `L1181-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1181-L1183) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1181-L1183)

```diff
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.PB(0), this.rotationDeltaCurrentFrame.PB(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.WiI(this._calculateCurrentVelocity(this._p … [truncated]
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.BX(0), this.rotationDeltaCurrentFrame.BX(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.dUw(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1186) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1186)

```diff
-         this._rotationVelocity.PB(0), this.rotationAccumulatedPixels.PB(0)
+         this._rotationVelocity.BX(0), this.rotationAccumulatedPixels.BX(0)
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1189` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1189) · [Before (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1189)

```diff
-         this._panVelocity.PB(0), this.panAccumulatedPixels.PB(0)
+         this._panVelocity.BX(0), this.panAccumulatedPixels.BX(0)
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1198)

```diff
-         const JI = this._scene.DH().getDeltaTime(),
+         const Pw = this._scene.jW().getDeltaTime(),
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1209)

```diff
-         return II > 0 ? II : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+         return ww > 0 ? ww : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
```

#### 80. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1213)

```diff
-         const rI = this._scene.DH().getDeltaTime(),
+         const Dw = this._scene.jW().getDeltaTime(),
```

#### 81. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1219)

```diff
-           pI += JI / mI * (II > 0 ? (1 - EI) / II : 1)
+           Fw += Pw / uw * (ww > 0 ? (1 - jw) / ww : 1)
```

#### 82. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1225)

```diff
-   43898: (II, JI, iI) => {
+   43377: (ww, Pw, Uw) => {
```

#### 83. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1227)

```diff
-       e: () => pI
+       d: () => Fw
```

#### 84. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1339)

```diff
-   43861: (II, JI, iI) => {
+   43331: (ww, Pw, Uw) => {
```

#### 85. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1341` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1341) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1341)

```diff
-       e: () => PI
+       b: () => hw
```

#### 86. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1343-L1350` → after: `L1343-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1343-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1343-L1350) · [Before (L1343-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1343-L1350)

```diff
-     var pI = iI(43640),
-       rI = iI(43642),
-       mI = iI(43870),
-       EI = iI(43596),
-       gI = iI(43605),
-       wI = iI(43889),
-       MI = iI(43894),
-       uI = iI(43898);
+     var Fw = Uw(43112),
+       Dw = Uw(43117),
+       uw = Uw(43340),
+       jw = Uw(43082),
+       pw = Uw(43085),
+       ow = Uw(43364),
+       Lw = Uw(43371),
+       Kw = Uw(43377);
```

#### 87. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1353)

```diff
-         super(II, JI, iI), this.input = new uI.e({
+         super(ww, Pw, Uw), this.input = new Kw.d({
```

#### 88. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1381-L1382` → after: `L1381-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1381-L1382) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1381-L1382)

```diff
-     const kI = EI.e.Zero(),
-       eI = EI.i.Identity();
+     const ew = jw.d.Zero(),
+       Qw = jw.f.Identity();
```

#### 89. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1402` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1402) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1402)

```diff
-           super(II, JI, iI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new EI.v(0, 0, 0), this.cameraRotation = new EI.t(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, pI.i)(this, DI, !1), this.rotation = (( … [truncated]
+           super(ww, Pw, Uw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new jw.o(0, 0, 0), this.cameraRotation = new jw.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Fw.h)(this, Ew, !1), this.rotation = (( … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1406-L1407` → after: `L1406-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1406-L1407) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1406-L1407)

```diff
-           const JI = EI.p.pC[0],
-             iI = EI.p.pC[1];
+           const Pw = jw.m.FY[0],
+             Uw = jw.m.FY[1];
```

#### 91. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1422)

```diff
-           return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cam … [truncated]
+           return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cam … [truncated]
```

#### 92. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1425) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1425)

```diff
-           super._initCache(), this._cache.lockedTarget = new EI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new EI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new EI.i(Number.MAX_VALUE, Number.MAX_V … [truncated]
+           super._initCache(), this._cache.lockedTarget = new jw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new jw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new jw.f(Number.MAX_VALUE, Number.MAX_V … [truncated]
```

#### 93. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1430` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1430) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1430)

```diff
-           JI ? this._cache.lockedTarget ? this._cache.lockedTarget.WU(JI) : this._cache.lockedTarget = JI.clone() : this._cache.lockedTarget = null, this._cache.rotation.WU(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.WU(this.rotationQuaternion)
+           Pw ? this._cache.lockedTarget ? this._cache.lockedTarget.cV(Pw) : this._cache.lockedTarget = Pw.clone() : this._cache.lockedTarget = null, this._cache.rotation.cV(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.cV(this.rotationQuaternion)
```

#### 94. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1438` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1438) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1438)

```diff
-           const II = this.DH();
+           const ww = this.jW();
```

#### 95. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1442)

```diff
-           this.upVector.normalize(), this._initialFocalDistance = II.subtract(this.position).length(), this.position.z === II.z && (this.position.z += gI.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.k_().useRightHandedSystem ? EI.e.LookAtRHT … [truncated]
+           this.upVector.normalize(), this._initialFocalDistance = ww.subtract(this.position).length(), this.position.z === ww.z && (this.position.z += pw.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.K4().useRightHandedSystem ? jw.d.LookAtRHT … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1444) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1444)

```diff
-           EI.i.FromRotationMatrixToRef(kI, JI), JI.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
+           jw.f.FromRotationMatrixToRef(ew, Pw), Pw.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 97. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1459-L1460` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1459-L1460) · [Before (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1459-L1460)

```diff
-           if (this.parent) return this.parent.getWorldMatrix().invertToRef(EI.p.Matrix[0]), EI.v.TransformNormalToRef(this.cameraDirection, EI.p.Matrix[0], EI.p.pC[0]), this._deferredPositionUpdate.addInPlace(EI.p.pC[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
-           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.WU(this._deferredPositionUpdate)
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(jw.m.Matrix[0]), jw.o.TransformNormalToRef(this.cameraDirection, jw.m.Matrix[0], jw.m.FY[0]), this._deferredPositionUpdate.addInPlace(jw.m.FY[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.cV(this._deferredPositionUpdate)
```

#### 98. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1465)

```diff
-           II.panAccumulatedPixels.addInPlace(this.cameraDirection), II.rotationAccumulatedPixels.x += this.cameraRotation.x, II.rotationAccumulatedPixels.y += this.cameraRotation.y, II.computeCurrentFrameDeltas(), this.cameraDirection.WU(II.panDeltaCurrentFrame), this.cameraRotat … [truncated]
+           ww.panAccumulatedPixels.addInPlace(this.cameraDirection), ww.rotationAccumulatedPixels.x += this.cameraRotation.x, ww.rotationAccumulatedPixels.y += this.cameraRotation.y, ww.computeCurrentFrameDeltas(), this.cameraDirection.cV(ww.panDeltaCurrentFrame), this.cameraRotat … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1467) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1467)

```diff
-           !JI && Math.abs(this.cameraDirection.x) < iI && Math.abs(this.cameraDirection.y) < iI && Math.abs(this.cameraDirection.z) < iI && (this.cameraDirection.PB(0), II.resetPanVelocity());
+           !Pw && Math.abs(this.cameraDirection.x) < Uw && Math.abs(this.cameraDirection.y) < Uw && Math.abs(this.cameraDirection.z) < Uw && (this.cameraDirection.BX(0), ww.resetPanVelocity());
```

#### 100. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1471` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1471) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1471)

```diff
-           if (this._deferredUpdated = !1, this._deferredRotationUpdate.WU(this.rotation), this._deferredPositionUpdate.WU(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.WU(this.rotationQuaternion), rI && this._updatePosition(), mI) {
+           if (this._deferredUpdated = !1, this._deferredRotationUpdate.cV(this.rotation), this._deferredPositionUpdate.cV(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.cV(this.rotationQuaternion), Dw && this._updatePosition(), uw) {
```

#### 101. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1476-L1477` → after: `L1476-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1476-L1477) · [Before (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1476-L1477)

```diff
-             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.WU(this._deferredRotationUpdate), this.rotationQuaternion) {
-               this._deferredRotationUpdate.lengthSquared() && (EI.i.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.cV(this._deferredRotationUpdate), this.rotationQuaternion) {
+               this._deferredRotationUpdate.lengthSquared() && (jw.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1480) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1480)

```diff
-           this.cameraDirection.PB(0), this.cameraRotation.set(0, 0), super._checkInputs()
+           this.cameraDirection.BX(0), this.cameraRotation.set(0, 0), super._checkInputs()
```

#### 103. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1483` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1483) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1483)

```diff
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : EI.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : jw.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 104. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1486) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1486)

```diff
-           return EI.v.TransformNormalToRef(EI.v.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           return jw.o.TransformNormalToRef(jw.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 105. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1489` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1489) · [Before (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1489)

```diff
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 106. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1492)

```diff
-           if (this.k_().useRightHandedSystem ? EI.e.LookAtRHToRef(II, JI, iI, this._viewMatrix) : EI.e.LookAtLHToRef(II, JI, iI, this._viewMatrix), this.parent) {
+           if (this.K4().useRightHandedSystem ? jw.d.LookAtRHToRef(ww, Pw, Uw, this._viewMatrix) : jw.d.LookAtLHToRef(ww, Pw, Uw, this._viewMatrix), this.parent) {
```

#### 107. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1499-L1500` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1499-L1500) · [Before (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1499-L1500)

```diff
-             const iI = new II(JI, this.position.clone(), this.k_());
-             return iI.isRigCamera = !0, iI.rigParent = this, this.cameraRigMode === mI.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new EI.i), iI._cameraRigParams = {}, iI.rotationQuaternion = new EI.i), iI.mode = this.mode, iI.orthoLeft = this.orthoLef … [truncated]
+             const Uw = new ww(Pw, this.position.clone(), this.K4());
+             return Uw.isRigCamera = !0, Uw.rigParent = this, this.cameraRigMode === uw.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new jw.f), Uw._cameraRigParams = {}, Uw.rotationQuaternion = new jw.f), Uw.mode = this.mode, Uw.orthoLeft = this.orthoLef … [truncated]
```

#### 108. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1519` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1519) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1519)

```diff
-               II.rotationQuaternion && JI.rotationQuaternion && this.rotationQuaternion ? (II.rotationQuaternion.WU(this.rotationQuaternion), JI.rotationQuaternion.WU(this.rotationQuaternion)) : (II.rotation.WU(this.rotation), JI.rotation.WU(this.rotation)), II.position.WU(this.p … [truncated]
+               ww.rotationQuaternion && Pw.rotationQuaternion && this.rotationQuaternion ? (ww.rotationQuaternion.cV(this.rotationQuaternion), Pw.rotationQuaternion.cV(this.rotationQuaternion)) : (ww.rotation.cV(this.rotation), Pw.rotation.cV(this.rotation)), ww.position.cV(this.p … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1526)

```diff
-           EI.e.TranslationToRef(-pI.x, -pI.y, -pI.z, II._TargetTransformMatrix), II._TargetTransformMatrix.multiplyToRef(EI.e.RotationAxis(iI.upVector, JI), II._RigCamTransformMatrix), EI.e.TranslationToRef(pI.x, pI.y, pI.z, II._TargetTransformMatrix), II._RigCamTransformMatrix.m … [truncated]
+           jw.d.TranslationToRef(-Fw.x, -Fw.y, -Fw.z, ww._TargetTransformMatrix), ww._TargetTransformMatrix.multiplyToRef(jw.d.RotationAxis(Uw.upVector, Pw), ww._RigCamTransformMatrix), jw.d.TranslationToRef(Fw.x, Fw.y, Fw.z, ww._TargetTransformMatrix), ww._RigCamTransformMatrix.m … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1533) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1533)

```diff
-         JI = [(0, rI.L)()], iI = [(0, rI.J)()], MI = [(0, rI.L)()], uI = [(0, rI.B)("lockedTargetId")], (0, pI.g)(null, null, JI, {
+         Pw = [(0, Dw.D)()], Uw = [(0, Dw.A)()], Lw = [(0, Dw.D)()], Kw = [(0, Dw.r)("lockedTargetId")], (0, Fw.g)(null, null, Pw, {
```

#### 111. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1591` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1591) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1591)

```diff
-       })(), II._RigCamTransformMatrix = new EI.e, II._TargetTransformMatrix = new EI.e, II._TargetFocalPoint = new EI.v, II
+       })(), ww._RigCamTransformMatrix = new jw.d, ww._TargetTransformMatrix = new jw.d, ww._TargetFocalPoint = new jw.o, ww
```

#### 112. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1594` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1594) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1594)

```diff
-   43936: (II, JI, iI) => {
+   43414: (ww, Pw, Uw) => {
```

#### 113. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1596)

```diff
-       d: () => pI
+       c: () => Fw
```

#### 114. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1604)

```diff
-   43773: (II, JI, iI) => {
+   43255: (ww, Pw, Uw) => {
```

#### 115. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1608-L1609` → after: `L1608-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1608-L1609) · [Before (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1608-L1609)

```diff
-     var pI = iI(43596),
-       rI = iI(43780);
+     var Fw = Uw(43082),
+       Dw = Uw(43259);
```

#### 116. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1618` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1618) · [Before (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1618)

```diff
-         let iI, mI = this.pickedMesh.BpI();
+         let Uw, uw = this.pickedMesh.OFw();
```

#### 117. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1620-L1622` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1620-L1622) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1620-L1622)

```diff
-         const EI = pI.p.pC[0],
-           gI = pI.p.pC[1],
-           wI = pI.p.pC[2];
+         const jw = Fw.m.FY[0],
+           pw = Fw.m.FY[1],
+           ow = Fw.m.FY[2];
```

#### 118. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1625-L1628` → after: `L1625-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1625-L1628) · [Before (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1625-L1628)

```diff
-           let JI = mI ? pI.v.FromArrayToRef(II, 3 * mI[3 * this.faceId], EI) : EI.WiI(II[3 * this.faceId * 3], II[3 * this.faceId * 3 + 1], II[3 * this.faceId * 3 + 2]),
-             MI = mI ? pI.v.FromArrayToRef(II, 3 * mI[3 * this.faceId + 1], gI) : gI.WiI(II[3 * (3 * this.faceId + 1)], II[3 * (3 * this.faceId + 1) + 1], II[3 * (3 * this.faceId + 1) + 2]),
-             uI = mI ? pI.v.FromArrayToRef(II, 3 * mI[3 * this.faceId + 2], wI) : wI.WiI(II[3 * (3 * this.faceId + 2)], II[3 * (3 * this.faceId + 2) + 1], II[3 * (3 * this.faceId + 2) + 2]);
-           JI = JI.scale(this.bu), MI = MI.scale(this.bv), uI = uI.scale(1 - this.bu - this.bv), iI = new pI.v(JI.x + MI.x + uI.x, JI.y + MI.y + uI.y, JI.z + MI.z + uI.z)
+           let Pw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId], jw) : jw.dUw(ww[3 * this.faceId * 3], ww[3 * this.faceId * 3 + 1], ww[3 * this.faceId * 3 + 2]),
+             Lw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId + 1], pw) : pw.dUw(ww[3 * (3 * this.faceId + 1)], ww[3 * (3 * this.faceId + 1) + 1], ww[3 * (3 * this.faceId + 1) + 2]),
+             Kw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId + 2], ow) : ow.dUw(ww[3 * (3 * this.faceId + 2)], ww[3 * (3 * this.faceId + 2) + 1], ww[3 * (3 * this.faceId + 2) + 2]);
+           Pw = Pw.scale(this.bu), Lw = Lw.scale(this.bv), Kw = Kw.scale(1 - this.bu - this.bv), Uw = new Fw.o(Pw.x + Lw.x + Kw.x, Pw.y + Lw.y + Kw.y, Pw.z + Lw.z + Kw.z)
```

#### 119. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1631-L1633` → after: `L1631-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1631-L1633) · [Before (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1631-L1633)

```diff
-             JI = mI ? pI.v.FromArrayToRef(II, 3 * mI[3 * this.faceId], EI) : EI.WiI(II[3 * this.faceId * 3], II[3 * this.faceId * 3 + 1], II[3 * this.faceId * 3 + 2]),
-             MI = mI ? pI.v.FromArrayToRef(II, 3 * mI[3 * this.faceId + 1], gI) : gI.WiI(II[3 * (3 * this.faceId + 1)], II[3 * (3 * this.faceId + 1) + 1], II[3 * (3 * this.faceId + 1) + 2]),
-             uI = mI ? pI.v.FromArrayToRef(II, 3 * mI[3 * this.faceId + 2], wI) : wI.WiI(II[3 * (3 * this.faceId + 2)], II[3 * (3 * this.faceId + 2) + 1], II[3 * (3 * this.faceId + 2) + 2]),
+             Pw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId], jw) : jw.dUw(ww[3 * this.faceId * 3], ww[3 * this.faceId * 3 + 1], ww[3 * this.faceId * 3 + 2]),
+             Lw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId + 1], pw) : pw.dUw(ww[3 * (3 * this.faceId + 1)], ww[3 * (3 * this.faceId + 1) + 1], ww[3 * (3 * this.faceId + 1) + 2]),
+             Kw = uw ? Fw.o.FromArrayToRef(ww, 3 * uw[3 * this.faceId + 2], ow) : ow.dUw(ww[3 * (3 * this.faceId + 2)], ww[3 * (3 * this.faceId + 2) + 1], ww[3 * (3 * this.faceId + 2) + 2]),
```

#### 120. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1636` → after: `L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1636) · [Before (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1636)

```diff
-           iI = pI.v.Cross(xI, kI)
+           Uw = Fw.o.Cross(tw, ew)
```

#### 121. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1643-L1644` → after: `L1643-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1643-L1644) · [Before (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1643-L1644)

```diff
-               const II = pI.p.Matrix[0];
-               pI.e.FromArrayToRef(iI, rI, II), pI.v.TransformNormalToRef(JI, II, JI)
+               const ww = Fw.m.Matrix[0];
+               Fw.d.FromArrayToRef(Uw, Dw, ww), Fw.o.TransformNormalToRef(Pw, ww, Pw)
```

#### 122. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1648) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1648)

```diff
-           II.nonUniformScaling && (pI.p.Matrix[0].WU(iI), iI = pI.p.Matrix[0], iI.setTranslationFromFloats(0, 0, 0), iI.invert(), iI.transposeToRef(pI.p.Matrix[1]), iI = pI.p.Matrix[1]), pI.v.TransformNormalToRef(JI, iI, JI)
+           ww.nonUniformScaling && (Fw.m.Matrix[0].cV(Uw), Uw = Fw.m.Matrix[0], Uw.setTranslationFromFloats(0, 0, 0), Uw.invert(), Uw.transposeToRef(Fw.m.Matrix[1]), Uw = Fw.m.Matrix[1]), Fw.o.TransformNormalToRef(Pw, Uw, Pw)
```

#### 123. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1651-L1652` → after: `L1651-L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1651-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1651-L1652) · [Before (L1651-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1651-L1652)

```diff
-           const JI = pI.p.pC[0].WU(iI);
-           II || MI(this.pickedMesh, JI), pI.v.Dot(JI, this.ray.direction) > 0 && iI.negateInPlace()
+           const Pw = Fw.m.FY[0].cV(Uw);
+           ww || Lw(this.pickedMesh, Pw), Fw.o.Dot(Pw, this.ray.direction) > 0 && Uw.negateInPlace()
```

#### 124. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1659` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1659) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1659)

```diff
-         const JI = this.pickedMesh.BpI();
+         const Pw = this.pickedMesh.OFw();
```

#### 125. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1663-L1666` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1663-L1666) · [Before (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1663-L1666)

```diff
-         let mI = pI.t.FromArray(iI, 2 * JI[3 * this.faceId]),
-           EI = pI.t.FromArray(iI, 2 * JI[3 * this.faceId + 1]),
-           gI = pI.t.FromArray(iI, 2 * JI[3 * this.faceId + 2]);
-         return mI = mI.scale(this.bu), EI = EI.scale(this.bv), gI = gI.scale(1 - this.bu - this.bv), new pI.t(mI.x + EI.x + gI.x, mI.y + EI.y + gI.y)
+         let uw = Fw.n.FromArray(Uw, 2 * Pw[3 * this.faceId]),
+           jw = Fw.n.FromArray(Uw, 2 * Pw[3 * this.faceId + 1]),
+           pw = Fw.n.FromArray(Uw, 2 * Pw[3 * this.faceId + 2]);
+         return uw = uw.scale(this.bu), jw = jw.scale(this.bv), pw = pw.scale(1 - this.bu - this.bv), new Fw.n(uw.x + jw.x + pw.x, uw.y + jw.y + pw.y)
```

#### 126. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1670)

```diff
-   44053: (II, JI, iI) => {
+   43547: (ww, Pw, Uw) => {
```

#### 127. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1676)

```diff
-   43944: (II, JI, iI) => {
+   43424: (ww, Pw, Uw) => {
```

#### 128. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1678)

```diff
-       d: () => EI
+       e: () => jw
```

#### 129. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1680-L1682` → after: `L1680-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1680-L1682) · [Before (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1680-L1682)

```diff
-     var pI = iI(43613),
-       rI = iI(43596),
-       mI = iI(43605);
+     var Fw = Uw(43087),
+       Dw = Uw(43082),
+       uw = Uw(43085);
```

#### 130. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1685) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1685)

```diff
-         this.vectors = (0, pI.e)(8, rI.v.Zero), this.center = rI.v.Zero(), this.centerWorld = rI.v.Zero(), this.extendSize = rI.v.Zero(), this.extendSizeWorld = rI.v.Zero(), this.directions = (0, pI.e)(3, rI.v.Zero), this.vectorsWorld = (0, pI.e)(8, rI.v.Zero), this.minimumWorld  … [truncated]
+         this.vectors = (0, Fw.e)(8, Dw.o.Zero), this.center = Dw.o.Zero(), this.centerWorld = Dw.o.Zero(), this.extendSize = Dw.o.Zero(), this.extendSizeWorld = Dw.o.Zero(), this.directions = (0, Fw.e)(3, Dw.o.Zero), this.vectorsWorld = (0, Fw.e)(8, Dw.o.Zero), this.minimumWorld  … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1695)

```diff
-         this.minimum.WiI(pI, mI, EI), this.maximum.WiI(gI, wI, MI), uI[0].WiI(pI, mI, EI), uI[1].WiI(gI, wI, MI), uI[2].WiI(gI, mI, EI), uI[3].WiI(pI, wI, EI), uI[4].WiI(pI, mI, MI), uI[5].WiI(gI, wI, EI), uI[6].WiI(pI, wI, MI), uI[7].WiI(gI, mI, MI), JI.addToRef(II, this.center) … [truncated]
+         this.minimum.dUw(Fw, uw, jw), this.maximum.dUw(pw, ow, Lw), Kw[0].dUw(Fw, uw, jw), Kw[1].dUw(pw, ow, Lw), Kw[2].dUw(pw, uw, jw), Kw[3].dUw(Fw, ow, jw), Kw[4].dUw(Fw, uw, Lw), Kw[5].dUw(pw, ow, jw), Kw[6].dUw(Fw, ow, Lw), Kw[7].dUw(pw, uw, Lw), Pw.addToRef(ww, this.center) … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1718-L1720` → after: `L1718-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1718-L1720) · [Before (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1718-L1720)

```diff
-           JI.WU(this.minimum), iI.WU(this.maximum);
-           for (let II = 0; II < 8; ++II) mI[II].WU(EI[II]);
-           this.extendSizeWorld.WU(this.extendSize), this.centerWorld.WU(this.center)
+           Pw.cV(this.minimum), Uw.cV(this.maximum);
+           for (let ww = 0; ww < 8; ++ww) uw[ww].cV(jw[ww]);
+           this.extendSizeWorld.cV(this.extendSize), this.centerWorld.cV(this.center)
```

#### 133. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1722) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1722)

```diff
-           JI.PB(Number.MAX_VALUE), iI.PB(-Number.MAX_VALUE);
+           Pw.BX(Number.MAX_VALUE), Uw.BX(-Number.MAX_VALUE);
```

#### 134. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1725) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1725)

```diff
-             rI.v.TransformCoordinatesToRef(EI[pI], II, gI), JI.minimizeInPlace(gI), iI.maximizeInPlace(gI)
+             Dw.o.TransformCoordinatesToRef(jw[Fw], ww, pw), Pw.minimizeInPlace(pw), Uw.maximizeInPlace(pw)
```

#### 135. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1729` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1729) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1729)

```diff
-         rI.v.FromArrayToRef(II.m, 0, pI[0]), rI.v.FromArrayToRef(II.m, 4, pI[1]), rI.v.FromArrayToRef(II.m, 8, pI[2]), this._worldMatrix = II
+         Dw.o.FromArrayToRef(ww.m, 0, Fw[0]), Dw.o.FromArrayToRef(ww.m, 4, Fw[1]), Dw.o.FromArrayToRef(ww.m, 8, Fw[2]), this._worldMatrix = ww
```

#### 136. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1749)

```diff
-           eI = -mI.c;
+           Qw = -uw.b;
```

#### 137. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1780-L1781` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1780-L1781) · [Before (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1780-L1781)

```diff
-         rI.v.ClampToRef(iI, II, JI, mI);
-         return rI.v.DistanceSquared(iI, mI) <= pI * pI
+         Dw.o.ClampToRef(Uw, ww, Pw, uw);
+         return Dw.o.DistanceSquared(Uw, uw) <= Fw * Fw
```

#### 138. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1804) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1804)

```diff
-     EI._TmpVector3 = (0, pI.e)(3, rI.v.Zero)
+     jw._TmpVector3 = (0, Fw.e)(3, Dw.o.Zero)
```

#### 139. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1806` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1806) · [Before (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1806)

```diff
-   43940: (II, JI, iI) => {
+   43422: (ww, Pw, Uw) => {
```

#### 140. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1808)

```diff
-       c: () => xI
+       b: () => tw
```

#### 141. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1810-L1812` → after: `L1810-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1810-L1812) · [Before (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1810-L1812)

```diff
-     var pI = iI(43613),
-       rI = iI(43596),
-       mI = iI(43944);
+     var Fw = Uw(43087),
+       Dw = Uw(43082),
+       uw = Uw(43424);
```

#### 142. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1815)

```diff
-         this.center = rI.v.Zero(), this.centerWorld = rI.v.Zero(), this.minimum = rI.v.Zero(), this.maximum = rI.v.Zero(), this.reConstruct(II, JI, iI)
+         this.center = Dw.o.Zero(), this.centerWorld = Dw.o.Zero(), this.minimum = Dw.o.Zero(), this.maximum = Dw.o.Zero(), this.reConstruct(ww, Pw, Uw)
```

#### 143. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1818-L1820` → after: `L1818-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1818-L1820) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1818-L1820)

```diff
-         this.minimum.WU(II), this.maximum.WU(JI);
-         const pI = rI.v.Distance(II, JI);
-         JI.addToRef(II, this.center).scaleInPlace(.5), this.radius = .5 * pI, this._update(iI || rI.e.IdentityReadOnly)
+         this.minimum.cV(ww), this.maximum.cV(Pw);
+         const Fw = Dw.o.Distance(ww, Pw);
+         Pw.addToRef(ww, this.center).scaleInPlace(.5), this.radius = .5 * Fw, this._update(Uw || Dw.d.IdentityReadOnly)
```

#### 144. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1837)

```diff
-         if (II.isIdentity()) this.centerWorld.WU(this.center), this.radiusWorld = this.radius;
+         if (ww.isIdentity()) this.centerWorld.cV(this.center), this.radiusWorld = this.radius;
```

#### 145. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1839` → after: `L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1839) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1839)

```diff
-           rI.v.TransformCoordinatesToRef(this.center, II, this.centerWorld);
+           Dw.o.TransformCoordinatesToRef(this.center, ww, this.centerWorld);
```

#### 146. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1841` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1841) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1841)

```diff
-           rI.v.TransformNormalFromFloatsToRef(1, 1, 1, II, JI), this.radiusWorld = Math.max(Math.abs(JI.x), Math.abs(JI.y), Math.abs(JI.z)) * this.radius
+           Dw.o.TransformNormalFromFloatsToRef(1, 1, 1, ww, Pw), this.radiusWorld = Math.max(Math.abs(Pw.x), Math.abs(Pw.y), Math.abs(Pw.z)) * this.radius
```

#### 147. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1858` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1858) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1858)

```diff
-         const JI = rI.v.DistanceSquared(this.centerWorld, II);
+         const Pw = Dw.o.DistanceSquared(this.centerWorld, ww);
```

#### 148. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1862)

```diff
-         const iI = rI.v.DistanceSquared(II.centerWorld, JI.centerWorld),
+         const Uw = Dw.o.DistanceSquared(ww.centerWorld, Pw.centerWorld),
```

#### 149. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1867)

```diff
-         this._TmpVector3[0].WU(II), this._TmpVector3[1].WiI(0, 0, JI), this._TmpVector3[2].WU(II), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].LpI(this._TmpVector3[1]);
+         this._TmpVector3[0].cV(ww), this._TmpVector3[1].dUw(0, 0, Pw), this._TmpVector3[2].cV(ww), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].oFw(this._TmpVector3[1]);
```

#### 150. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1869` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1869) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1869)

```diff
-         return pI._worldMatrix = iI || rI.e.Identity(), pI
+         return Fw._worldMatrix = Uw || Dw.d.Identity(), Fw
```

#### 151. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1872` → after: `L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1872) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1872)

```diff
-     EI._TmpVector3 = (0, pI.e)(3, rI.v.Zero);
+     jw._TmpVector3 = (0, Fw.e)(3, Dw.o.Zero);
```

#### 152. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1882-L1883` → after: `L1882-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1882-L1883) · [Before (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1882-L1883)

```diff
-         const pI = rI.v.Dot(JI.centerWorld, II),
-           mI = Math.abs(rI.v.Dot(JI.directions[0], II)) * JI.extendSize.x + Math.abs(rI.v.Dot(JI.directions[1], II)) * JI.extendSize.y + Math.abs(rI.v.Dot(JI.directions[2], II)) * JI.extendSize.z;
+         const Fw = Dw.o.Dot(Pw.centerWorld, ww),
+           uw = Math.abs(Dw.o.Dot(Pw.directions[0], ww)) * Pw.extendSize.x + Math.abs(Dw.o.Dot(Pw.directions[1], ww)) * Pw.extendSize.y + Math.abs(Dw.o.Dot(Pw.directions[2], ww)) * Pw.extendSize.z;
```

#### 153. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1889` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1889) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1889)

```diff
-         this._isLocked = !1, this.boundingBox = new mI.d(II, JI, iI), this.ypI = new EI(II, JI, iI)
+         this._isLocked = !1, this.boundingBox = new uw.e(ww, Pw, Uw), this.hFw = new jw(ww, Pw, Uw)
```

#### 154. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1892)

```diff
-         this.boundingBox.reConstruct(II, JI, iI), this.ypI.reConstruct(II, JI, iI)
+         this.boundingBox.reConstruct(ww, Pw, Uw), this.hFw.reConstruct(ww, Pw, Uw)
```

#### 155. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1907` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1907) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1907)

```diff
-         this._isLocked || (this.boundingBox._update(II), this.ypI._update(II))
+         this._isLocked || (this.boundingBox._update(ww), this.hFw._update(ww))
```

#### 156. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1910-L1912` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1910-L1912) · [Before (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1910-L1912)

```diff
-         const iI = xI._TmpVector3[0].WU(II).LpI(JI),
-           pI = xI._TmpVector3[1].WU(II).addInPlace(JI);
-         return this.boundingBox.reConstruct(iI, pI, this.boundingBox.getWorldMatrix()), this.ypI.reConstruct(iI, pI, this.boundingBox.getWorldMatrix()), this
+         const Uw = tw._TmpVector3[0].cV(ww).oFw(Pw),
+           Fw = tw._TmpVector3[1].cV(ww).addInPlace(Pw);
+         return this.boundingBox.reConstruct(Uw, Fw, this.boundingBox.getWorldMatrix()), this.hFw.reConstruct(Uw, Fw, this.boundingBox.getWorldMatrix()), this
```

#### 157. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1915-L1916` → after: `L1915-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1915-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1915-L1916) · [Before (L1915-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1915-L1916)

```diff
-         const JI = rI.v.Minimize(this.minimum, II),
-           iI = rI.v.Maximize(this.maximum, II);
+         const Pw = Dw.o.Minimize(this.minimum, ww),
+           Uw = Dw.o.Maximize(this.maximum, ww);
```

#### 158. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1920` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1920) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1920)

```diff
-         const JI = rI.p.Matrix[0];
+         const Pw = Dw.m.Matrix[0];
```

#### 159. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1922-L1923` → after: `L1922-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1922-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1922-L1923) · [Before (L1922-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1922-L1923)

```diff
-         const iI = rI.p.pC[0];
-         return rI.v.TransformCoordinatesToRef(II.boundingBox.minimumWorld, JI, iI), this.encapsulate(iI), rI.v.TransformCoordinatesToRef(II.boundingBox.maximumWorld, JI, iI), this.encapsulate(iI), this
+         const Uw = Dw.m.FY[0];
+         return Dw.o.TransformCoordinatesToRef(ww.boundingBox.minimumWorld, Pw, Uw), this.encapsulate(Uw), Dw.o.TransformCoordinatesToRef(ww.boundingBox.maximumWorld, Pw, Uw), this.encapsulate(Uw), this
```

#### 160. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1926)

```diff
-         return this.boundingBox.scale(II), this.ypI.scale(II), this
+         return this.boundingBox.scale(ww), this.hFw.scale(ww), this
```

#### 161. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1930-L1931` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1930-L1931) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1930-L1931)

```diff
-         if ((2 === JI || 3 === JI) && this.ypI.isCenterInFrustum(II)) return !0;
-         if (!this.ypI.isInFrustum(II)) return !1;
+         if ((2 === Pw || 3 === Pw) && this.hFw.isCenterInFrustum(ww)) return !0;
+         if (!this.hFw.isInFrustum(ww)) return !1;
```

#### 162. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1942)

```diff
-         return II._canDoCollision(this.ypI.centerWorld, this.ypI.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+         return ww._canDoCollision(this.hFw.centerWorld, this.hFw.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
```

#### 163. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1945` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1945) · [Before (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1945)

```diff
-         return !!this.ypI.centerWorld && (!!this.ypI.intersectsPoint(II) && !!this.boundingBox.intersectsPoint(II))
+         return !!this.hFw.centerWorld && (!!this.hFw.intersectsPoint(ww) && !!this.boundingBox.intersectsPoint(ww))
```

#### 164. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1948-L1949` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1948-L1949) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1948-L1949)

```diff
-         if (!EI.Intersects(this.ypI, II.ypI)) return !1;
-         if (!mI.d.Intersects(this.boundingBox, II.boundingBox)) return !1;
+         if (!jw.Intersects(this.hFw, ww.hFw)) return !1;
+         if (!uw.e.Intersects(this.boundingBox, ww.boundingBox)) return !1;
```

#### 165. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1953) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1953)

```diff
-         return !!uI(iI.directions[0], iI, pI) && (!!uI(iI.directions[1], iI, pI) && (!!uI(iI.directions[2], iI, pI) && (!!uI(pI.directions[0], iI, pI) && (!!uI(pI.directions[1], iI, pI) && (!!uI(pI.directions[2], iI, pI) && (!!uI(rI.v.Cross(iI.directions[0], pI.directions[0]), iI … [truncated]
+         return !!Kw(Uw.directions[0], Uw, Fw) && (!!Kw(Uw.directions[1], Uw, Fw) && (!!Kw(Uw.directions[2], Uw, Fw) && (!!Kw(Fw.directions[0], Uw, Fw) && (!!Kw(Fw.directions[1], Uw, Fw) && (!!Kw(Fw.directions[2], Uw, Fw) && (!!Kw(Dw.o.Cross(Uw.directions[0], Fw.directions[0]), Uw … [truncated]
```

#### 166. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1956)

```diff
-     xI._TmpVector3 = (0, pI.e)(2, rI.v.Zero)
+     tw._TmpVector3 = (0, Fw.e)(2, Dw.o.Zero)
```

#### 167. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1958)

```diff
-   43572: (II, JI, iI) => {
+   43051: (ww, Pw, Uw) => {
```

#### 168. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1960)

```diff
-       b: () => mI
+       c: () => uw
```

#### 169. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1962) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1962)

```diff
-     var pI = iI(43520);
+     var Fw = Uw(42981);
```

#### 170. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1966)

```diff
-       rI || (rI = !0, pI.d.prototype.getRenderPassNames = function() {
+       Dw || (Dw = !0, Fw.c.prototype.getRenderPassNames = function() {
```

#### 171. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1968)

```diff
-       }, pI.d.prototype.getCurrentRenderPassName = function() {
+       }, Fw.c.prototype.getCurrentRenderPassName = function() {
```

#### 172. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1970-L1971` → after: `L1970-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1970-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1970-L1971) · [Before (L1970-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1970-L1971)

```diff
-       }, pI.d.prototype.createRenderPassId = function(II) {
-         const JI = ++pI.d._RenderPassIdCounter;
+       }, Fw.c.prototype.createRenderPassId = function(ww) {
+         const Pw = ++Fw.c._RenderPassIdCounter;
```

#### 173. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1973)

```diff
-       }, pI.d.prototype.releaseRenderPassId = function(II) {
+       }, Fw.c.prototype.releaseRenderPassId = function(ww) {
```

#### 174. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1979-L1981)

```diff
-             if (pI._releaseRenderPassId(II), pI.gC)
-               for (let JI = 0; JI < pI.gC.length; ++JI) {
-                 pI.gC[JI]._removeDrawWrapper(II)
+             if (Fw._releaseRenderPassId(ww), Fw.ZY)
+               for (let Pw = 0; Pw < Fw.ZY.length; ++Pw) {
+                 Fw.ZY[Pw]._removeDrawWrapper(ww)
```

#### 175. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1989` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1989) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1989)

```diff
-   43574: (II, JI, iI) => {
+   43060: (ww, Pw, Uw) => {
```

#### 176. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1991` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1991) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1991)

```diff
-       c: () => mI
+       d: () => uw
```

#### 177. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L1993) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L1993)

```diff
-     var pI = iI(43450);
+     var Fw = Uw(42920);
```

#### 178. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2012) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2012)

```diff
-   43576: (II, JI, iI) => {
+   43066: (ww, Pw, Uw) => {
```

#### 179. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2014) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2014)

```diff
-       c: () => mI
+       b: () => uw
```

#### 180. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2016)

```diff
-     var pI = iI(43450);
+     var Fw = Uw(42920);
```

#### 181. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2022` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2022) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2022)

```diff
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(II), iI = II.is32Bits ? JI instanceof Uint32Array ? JI : new Uint32Array(JI) : JI instanceof Uint16Array ? JI : new Uint16Array(JI), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, iI, … [truncated]
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ww), Uw = ww.is32Bits ? Pw instanceof Uint32Array ? Pw : new Uint32Array(Pw) : Pw instanceof Uint16Array ? Pw : new Uint16Array(Pw), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Uw, … [truncated]
```

#### 182. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2030-L2034` → after: `L2030-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2030-L2034) · [Before (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2030-L2034)

```diff
-   43580: (II, JI, iI) => {
-     var pI = iI(43435),
-       rI = iI(43461),
-       mI = iI(43450),
-       EI = iI(43564);
+   43069: (ww, Pw, Uw) => {
+     var Fw = Uw(42905),
+       Dw = Uw(42929),
+       uw = Uw(42920),
+       jw = Uw(43039);
```

#### 183. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2040` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2040) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2040)

```diff
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = II, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, I … [truncated]
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ww, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, w … [truncated]
```

#### 184. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2089)

```diff
-         return JI.isCube ? 6 * iI + pI : JI.is3D ? 0 : iI
+         return Pw.isCube ? 6 * Uw + Fw : Pw.is3D ? 0 : Uw
```

#### 185. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2111` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2111) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2111)

```diff
-         Array.isArray(II) ? this._textures = II : this._textures = II ? [II] : null
+         Array.isArray(ww) ? this._textures = ww : this._textures = ww ? [ww] : null
```

#### 186. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2185) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2185)

```diff
-                 IrI: pI,
+                 cFw: Fw,
```

#### 187. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2254` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2254) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2254)

```diff
-           iI._bindUnboundFramebuffer(this._MSAAFramebuffer), pI.framebufferRenderbuffer(pI.FRAMEBUFFER, (0, EI.b)(II.format) ? pI.DEPTH_STENCIL_ATTACHMENT : pI.DEPTH_ATTACHMENT, pI.RENDERBUFFER, rI.getMSAARenderBuffer()), iI._bindUnboundFramebuffer(JI)
+           Uw._bindUnboundFramebuffer(this._MSAAFramebuffer), Fw.framebufferRenderbuffer(Fw.FRAMEBUFFER, (0, jw.d)(ww.format) ? Fw.DEPTH_STENCIL_ATTACHMENT : Fw.DEPTH_ATTACHMENT, Fw.RENDERBUFFER, Dw.getMSAARenderBuffer()), Uw._bindUnboundFramebuffer(Pw)
```

#### 188. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2302)

```diff
-         if (EI._bindUnboundFramebuffer(mI), EI.hC > 1) {
+         if (jw._bindUnboundFramebuffer(uw), jw.fY > 1) {
```

#### 189. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2308` → after: `L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2308) · [Before (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2308)

```diff
-           const mI = void 0 !== iI ? II.TEXTURE_CUBE_MAP_POSITIVE_X + iI : II.TEXTURE_2D;
+           const uw = void 0 !== Uw ? ww.TEXTURE_CUBE_MAP_POSITIVE_X + Uw : ww.TEXTURE_2D;
```

#### 190. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2379-L2380` → after: `L2379-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2379-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2379-L2380) · [Before (L2379-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2379-L2380)

```diff
-       const uI = new pI.d(this, 12);
-       if (uI.label = JI.label, !this._caps.depthTextureExtension) return rI.e.Error("Depth texture is not supported by your browser or hardware."), uI;
+       const Kw = new Fw.e(this, 12);
+       if (Kw.label = Pw.label, !this._caps.depthTextureExtension) return Dw.b.Error("Depth texture is not supported by your browser or hardware."), Kw;
```

#### 191. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2388` → after: `L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2388) · [Before (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2388)

```diff
-         if (15 !== xI.depthTextureFormat && 16 !== xI.depthTextureFormat && 17 !== xI.depthTextureFormat && 13 !== xI.depthTextureFormat && 14 !== xI.depthTextureFormat && 18 !== xI.depthTextureFormat) return rI.e.Error(`Depth texture ${xI.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== tw.depthTextureFormat && 16 !== tw.depthTextureFormat && 17 !== tw.depthTextureFormat && 13 !== tw.depthTextureFormat && 14 !== tw.depthTextureFormat && 18 !== tw.depthTextureFormat) return Dw.b.Error(`Depth texture ${tw.depthTextureFormat} format is not suppor … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2391` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2391) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2391)

```diff
-       const kI = (0, EI.b)(uI.format),
+       const ew = (0, jw.d)(Kw.format),
```

#### 193. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2397) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2397)

```diff
-       if (this.hC < 2 || !II) return 1;
+       if (this.fY < 2 || !ww) return 1;
```

#### 194. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2423` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2423) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2423)

```diff
-       MI.texParameteri(uI, MI.TEXTURE_MAG_FILTER, xI.mag), MI.texParameteri(uI, MI.TEXTURE_MIN_FILTER, xI.min), MI.texParameteri(uI, MI.TEXTURE_WRAP_S, MI.CLAMP_TO_EDGE), MI.texParameteri(uI, MI.TEXTURE_WRAP_T, MI.CLAMP_TO_EDGE), this.hC > 1 && (0 === pI ? (MI.texParameteri(uI, M … [truncated]
+       Lw.texParameteri(Kw, Lw.TEXTURE_MAG_FILTER, tw.mag), Lw.texParameteri(Kw, Lw.TEXTURE_MIN_FILTER, tw.min), Lw.texParameteri(Kw, Lw.TEXTURE_WRAP_S, Lw.CLAMP_TO_EDGE), Lw.texParameteri(Kw, Lw.TEXTURE_WRAP_T, Lw.CLAMP_TO_EDGE), this.fY > 1 && (0 === Fw ? (Lw.texParameteri(Kw, L … [truncated]
```

#### 195. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2426) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2426)

```diff
-   43507: (II, JI, iI) => {
+   42967: (ww, Pw, Uw) => {
```

#### 196. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2429-L2432` → after: `L2429-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2429-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2429-L2432) · [Before (L2429-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2429-L2432)

```diff
-       e: () => KI,
-       j: () => yI,
-       h: () => bI,
-       m: () => WI
+       g: () => Aw,
+       o: () => lw,
+       k: () => zw,
+       p: () => Yw
```

#### 197. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2528` → after: `L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2528) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2528)

```diff
-             JI.length -= 2, JI.push(`(${pI}${iI}${II})`)
+             Pw.length -= 2, Pw.push(`(${Fw}${Uw}${ww})`)
```

#### 198. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2631-L2632` → after: `L2631-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2631-L2632) · [Before (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2631-L2632)

```diff
-     var kI = iI(43498),
-       eI = iI(43495);
+     var ew = Uw(42965),
+       Qw = Uw(42958);
```

#### 199. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2652)

```diff
-             const iI = JI.shouldUseHighPrecisionShader; - 1 === II.indexOf("precision highp float") ? II = iI ? "precision highp float;\n" + II : "precision mediump float;\n" + II : iI || (II = II.replace("precision highp float", "precision mediump float"));
+             const Uw = Pw.shouldUseHighPrecisionShader; - 1 === ww.indexOf("precision highp float") ? ww = Uw ? "precision highp float;\n" + ww : "precision mediump float;\n" + ww : Uw || (ww = ww.replace("precision highp float", "precision mediump float"));
```

#### 200. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2706` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2706) · [Before (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2706)

```diff
-           const pI = "&&" == rI ? new uI : new MI;
+           const Fw = "&&" == Dw ? new Kw : new Lw;
```

#### 201. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2742` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2742) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2742)

```diff
-                 pI.children.push(EI), FI(II, pI, EI, iI);
+                 Fw.children.push(jw), Mw(ww, Fw, jw, Uw);
```

#### 202. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2754` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2754) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2754)

```diff
-                 pI.children.push(EI), FI(II, pI, EI, iI);
+                 Fw.children.push(jw), Mw(ww, Fw, jw, Uw);
```

#### 203. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2760) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2760)

```diff
-                 JI.children.push(pI), pI.children.push(EI), FI(II, pI, EI, iI);
+                 Pw.children.push(Fw), Fw.children.push(jw), Mw(ww, Fw, jw, Uw);
```

#### 204. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2789` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2789) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2789)

```diff
-       return 0 === II.processor?.shaderLanguage && (pI.GL_ES = "true"), pI.__VERSION__ = II.version, pI[II.platformName] = "true", (0, eI.l)(pI, JI?.isNDCHalfZRange, JI?.KU, JI?.useExactSrgbConversions), pI
+       return 0 === ww.processor?.shaderLanguage && (Fw.GL_ES = "true"), Fw.__VERSION__ = ww.version, Fw[ww.platformName] = "true", (0, Qw.h)(Fw, Pw?.isNDCHalfZRange, Pw?.RV, Pw?.useExactSrgbConversions), Fw
```

#### 205. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2840` → after: `L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2840) · [Before (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2840)

```diff
-         throw (0, kI.j)("FileTools")
+         throw (0, ew.k)("FileTools")
```

#### 206. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2844` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2844) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2844)

```diff
-   43561: (II, JI, iI) => {
+   43032: (ww, Pw, Uw) => {
```

#### 207. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2883` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2883) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2883)

```diff
-   43495: (II, JI, iI) => {
+   42958: (ww, Pw, Uw) => {
```

#### 208. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2885-L2889` → after: `L2885-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2885-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2885-L2889) · [Before (L2885-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2885-L2889)

```diff
-       e: () => rI,
-       i: () => mI,
-       l: () => gI,
-       o: () => EI,
-       q: () => wI
+       d: () => Dw,
+       g: () => uw,
+       h: () => pw,
+       j: () => jw,
+       k: () => ow
```

#### 209. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2891` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2891) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2891)

```diff
-     var pI = iI(43498);
+     var Fw = Uw(42965);
```

#### 210. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2900) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2900)

```diff
-       if (!MI) throw (0, pI.j)("FileTools");
+       if (!Lw) throw (0, Fw.k)("FileTools");
```

#### 211. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2918` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2918) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2918)

```diff
-           return pI && II.set(new Int8Array(pI)), II
+           return Fw && ww.set(new Int8Array(Fw)), ww
```

#### 212. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2922` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2922) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2922)

```diff
-           return pI && II.set(new Uint8Array(pI)), II
+           return Fw && ww.set(new Uint8Array(Fw)), ww
```

#### 213. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2926` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2926) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2926)

```diff
-           return pI && II.set(new Int16Array(pI)), II
+           return Fw && ww.set(new Int16Array(Fw)), ww
```

#### 214. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2934` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2934) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2934)

```diff
-           return pI && II.set(new Uint16Array(pI)), II
+           return Fw && ww.set(new Uint16Array(Fw)), ww
```

#### 215. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2938) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2938)

```diff
-           return pI && II.set(new Int32Array(pI)), II
+           return Fw && ww.set(new Int32Array(Fw)), ww
```

#### 216. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2947)

```diff
-           return pI && II.set(new Uint32Array(pI)), II
+           return Fw && ww.set(new Uint32Array(Fw)), ww
```

#### 217. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2951) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2951)

```diff
-           return pI && II.set(new Float32Array(pI)), II
+           return Fw && ww.set(new Float32Array(Fw)), ww
```

#### 218. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2958` → after: `L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2958) · [Before (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2958)

```diff
-   43520: (II, JI, iI) => {
+   42981: (ww, Pw, Uw) => {
```

#### 219. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2960` → after: `L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2960) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2960)

```diff
-       d: () => HI
+       c: () => Ww
```

#### 220. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2962-L2967` → after: `L2962-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2962-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L2962-L2967) · [Before (L2962-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L2962-L2967)

```diff
-     var pI = iI(43440),
-       rI = iI(43454),
-       mI = iI(43446),
-       EI = iI(43461),
-       gI = iI(43523),
-       wI = iI(43532);
+     var Fw = Uw(42913),
+       Dw = Uw(42926),
+       uw = Uw(42917),
+       jw = Uw(42929),
+       pw = Uw(42989),
+       ow = Uw(42997);
```

#### 221. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3201-L3205` → after: `L3201-L3205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3201-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3201-L3205) · [Before (L3201-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3201-L3205)

```diff
-     var kI = iI(43538),
-       eI = iI(43498),
-       PI = iI(43435),
-       DI = iI(43480),
-       LI = iI(43495);
+     var ew = Uw(43001),
+       Qw = Uw(42965),
+       hw = Uw(42905),
+       Ew = Uw(42946),
+       Zw = Uw(42958);
```

#### 222. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3214` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3214) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3214)

```diff
-       if ((0, DI.n)()) {
+       if ((0, Ew.k)()) {
```

#### 223. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3266` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3266) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3266)

```diff
-         if (II) return this.isNDCHalfZRange ? II.IS_NDC_HALF_ZRANGE = "" : delete II.IS_NDC_HALF_ZRANGE, this.KU ? II.USE_REVERSE_DEPTHBUFFER = "" : delete II.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? II.USE_EXACT_SRGB_CONVERSIONS = "" : delete II.USE_EXACT_SRG … [truncated]
+         if (ww) return this.isNDCHalfZRange ? ww.IS_NDC_HALF_ZRANGE = "" : delete ww.IS_NDC_HALF_ZRANGE, this.RV ? ww.USE_REVERSE_DEPTHBUFFER = "" : delete ww.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ww.USE_EXACT_SRGB_CONVERSIONS = "" : delete ww.USE_EXACT_SRG … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3269` → after: `L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3269) · [Before (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3269)

```diff
-           return this.isNDCHalfZRange && (II += "#define IS_NDC_HALF_ZRANGE"), this.KU && (II && (II += "\n"), II += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (II && (II += "\n"), II += "#define USE_EXACT_SRGB_CONVERSIONS"), II
+           return this.isNDCHalfZRange && (ww += "#define IS_NDC_HALF_ZRANGE"), this.RV && (ww && (ww += "\n"), ww += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ww && (ww += "\n"), ww += "#define USE_EXACT_SRGB_CONVERSIONS"), ww
```

#### 225. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3285` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3285) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3285)

```diff
-         rI.b.ResetCache()
+         Dw.d.ResetCache()
```

#### 226. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3291` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3291) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3291)

```diff
-         EI.e.Warn(this.name + " context successfully restored."), this.siI.notifyObservers(this), this._contextWasLost = !1
+         jw.b.Warn(this.name + " context successfully restored."), this.fUw.notifyObservers(this), this._contextWasLost = !1
```

#### 227. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3352` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3352) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3352)

```diff
-             II && II(this.customAnimationFrameRequester.liI), delete this.customAnimationFrameRequester.liI
+             ww && ww(this.customAnimationFrameRequester.yUw), delete this.customAnimationFrameRequester.yUw
```

#### 228. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3356` → after: `L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3356) · [Before (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3356)

```diff
-           if (this._frameHandler = 0, (0, DI.n)()) {
+           if (this._frameHandler = 0, (0, Ew.k)()) {
```

#### 229. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3385) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3385)

```diff
-           (this.pB || !this.renderEvenInBackground && this._windowIsBackground) && (II = !1), II && (this.YC(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.Wx())
+           (this.xI || !this.renderEvenInBackground && this._windowIsBackground) && (ww = !1), ww && (this.VY(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.kt())
```

#### 230. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3403` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3403) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3403)

```diff
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.liI = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.yUw = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
```

#### 231. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3415` → after: `L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3415) · [Before (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3415)

```diff
-         this._depthCullingState.zOffset = this.KU ? -II : II
+         this._depthCullingState.zOffset = this.RV ? -ww : ww
```

#### 232. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3419` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3419) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3419)

```diff
-         return this.KU ? -II : II
+         return this.RV ? -ww : ww
```

#### 233. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3422` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3422) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3422)

```diff
-         this._depthCullingState.zOffsetUnits = this.KU ? -II : II
+         this._depthCullingState.zOffsetUnits = this.RV ? -ww : ww
```

#### 234. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3426` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3426) · [Before (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3426)

```diff
-         return this.KU ? -II : II
+         return this.RV ? -ww : ww
```

#### 235. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3429` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3429) · [Before (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3429)

```diff
-         return (0, DI.n)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
+         return (0, Ew.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
```

#### 236. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3480` → after: `L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3480) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3480)

```diff
-           yI = kI || new PI.d(this, 1);
+           lw = ew || new hw.e(this, 1);
```

#### 237. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3492` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3492) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3492)

```diff
-           pI && pI.removePendingData(yI), II === cI ? (NI && yI.onLoadedObservable.remove(NI), mI.c.UseFallbackTexture && II !== mI.c.FallbackTexture && this._createTextureBase(mI.c.FallbackTexture, JI, yI.invertY, pI, rI, null, wI, MI, uI, xI, yI), iI = (iI || "Unknown error") + … [truncated]
+           Fw && Fw.removePendingData(lw), ww === dw ? (mw && lw.onLoadedObservable.remove(mw), uw.d.UseFallbackTexture && ww !== uw.d.FallbackTexture && this._createTextureBase(uw.d.FallbackTexture, Pw, lw.invertY, Fw, Dw, null, ow, Lw, Kw, tw, lw), Uw = (Uw || "Unknown error") + … [truncated]
```

#### 238. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3495` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3495) · [Before (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3495)

```diff
-           }), wI && wI(iI, kI)) : (EI.e.Warn(`Failed to load ${II}, falling back to ${cI}`), this._createTextureBase(cI, JI, yI.invertY, pI, rI, gI, wI, MI, uI, xI, yI, eI, DI, LI, XI, qI))
+           }), ow && ow(Uw, ew)) : (jw.b.Warn(`Failed to load ${ww}, falling back to ${dw}`), this._createTextureBase(dw, Pw, lw.invertY, Fw, Dw, pw, ow, Lw, Kw, tw, lw, Qw, Ew, Zw, gw, nw))
```

#### 239. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3543) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3543)

```diff
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, DI.g)() ? document : null
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Ew.f)() ? document : null
```

#### 240. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3598` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3598) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3598)

```diff
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new MI, this._stencilStateComposer = new uI, this._stencilState = new xI, this._alphaState = new kI.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
+         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Lw, this._stencilStateComposer = new Kw, this._stencilState = new tw, this._alphaState = new ew.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
```

#### 241. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3605-L3606` → after: `L3605-L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3605-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3605-L3606) · [Before (L3605-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3605-L3606)

```diff
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const rI = (0, DI.n)() && window.devicePixelRatio || 1,
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const Dw = (0, Ew.k)() && window.devicePixelRatio || 1,
```

#### 242. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3613` → after: `L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3613) · [Before (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3613)

```diff
-           const II = (0, DI.n)() && window.devicePixelRatio || 1,
+           const ww = (0, Ew.k)() && window.devicePixelRatio || 1,
```

#### 243. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3617)

```diff
-         if ((0, DI.n)() && (0, DI.g)())
+         if ((0, Ew.k)() && (0, Ew.f)())
```

#### 244. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3641` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3641) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3641)

```diff
-         throw (0, eI.j)("engine.rawTexture")
+         throw (0, Qw.k)("engine.rawTexture")
```

#### 245. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3644` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3644) · [Before (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3644)

```diff
-         throw (0, eI.j)("engine.rawTexture")
+         throw (0, Qw.k)("engine.rawTexture")
```

#### 246. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3647) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3647)

```diff
-         throw (0, eI.j)("engine.rawTexture")
+         throw (0, Qw.k)("engine.rawTexture")
```

#### 247. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3650` → after: `L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3650) · [Before (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3650)

```diff
-         throw (0, eI.j)("engine.rawTexture")
+         throw (0, Qw.k)("engine.rawTexture")
```

#### 248. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3658-L3659` → after: `L3658-L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3658-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3658-L3659) · [Before (L3658-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3658-L3659)

```diff
-           this.hostInformation.isMobile = -1 !== II.indexOf("Mobile") || -1 !== II.indexOf("Mac") && (0, DI.g)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, DI.n)() && window.addEventListener("resize", this._checkForMobile))
+           this.hostInformation.isMobile = -1 !== ww.indexOf("Mobile") || -1 !== ww.indexOf("Mac") && (0, Ew.f)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, Ew.k)() && window.addEventListener("resize", this._checkForMobile))
```

#### 249. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3704-L3705` → after: `L3704-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3704-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3704-L3705) · [Before (L3704-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3704-L3705)

```diff
-         if (!LI.e.loadImage) throw (0, eI.j)("FileTools");
-         return LI.e.loadImage(II, JI, iI, pI, rI, mI, EI)
+         if (!Zw.d.loadImage) throw (0, Qw.k)("FileTools");
+         return Zw.d.loadImage(ww, Pw, Uw, Fw, Dw, uw, jw)
```

#### 250. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3708` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3708) · [Before (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3708)

```diff
-         const EI = (0, LI.o)(II, JI, iI, pI, rI, mI);
+         const jw = (0, Zw.j)(ww, Pw, Uw, Fw, Dw, uw);
```

#### 251. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3714-L3715` → after: `L3714-L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3714-L3715) · [Before (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3714-L3715)

```diff
-         if (LI.e.loadFile) return LI.e.loadFile(II, JI, iI, pI, rI, mI);
-         throw (0, eI.j)("FileTools")
+         if (Zw.d.loadFile) return Zw.d.loadFile(ww, Pw, Uw, Fw, Dw, uw);
+         throw (0, Qw.k)("FileTools")
```

#### 252. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3721)

```diff
-         this.releaseComputeEffects?.(), rI.b.ResetCache();
+         this.releaseComputeEffects?.(), Dw.d.ResetCache();
```

#### 253. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3723-L3725` → after: `L3723-L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3723-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3723-L3725) · [Before (L3723-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3723-L3725)

```diff
-         this._boundRenderFunction = null, this.y_.notifyObservers(this), this.y_.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
-         const II = mI.c.Instances.indexOf(this);
-         II >= 0 && mI.c.Instances.splice(II, 1), mI.c.Instances.length || (mI.c.OnEnginesDisposedObservable.notifyObservers(this), mI.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
+         this._boundRenderFunction = null, this.u6.notifyObservers(this), this.u6.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), … [truncated]
+         const ww = uw.d.Instances.indexOf(this);
+         ww >= 0 && uw.d.Instances.splice(ww, 1), uw.d.Instances.length || (uw.d.OnEnginesDisposedObservable.notifyObservers(this), uw.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 254. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3728` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3728) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3728)

```diff
-         throw (0, eI.j)("LoadingScreen")
+         throw (0, Qw.k)("LoadingScreen")
```

#### 255. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3731-L3732` → after: `L3731-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3731-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3731-L3732) · [Before (L3731-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3731-L3732)

```diff
-         for (let iI = 0; iI < mI.c.Instances.length; iI++) {
-           const pI = mI.c.Instances[iI];
+         for (let Uw = 0; Uw < uw.d.Instances.length; Uw++) {
+           const Fw = uw.d.Instances[Uw];
```

#### 256. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3742)

```diff
-   43428: (II, JI, iI) => {
+   42901: (ww, Pw, Uw) => {
```

#### 257. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3744` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3744) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3744)

```diff
-       e: () => KI
+       d: () => Aw
```

#### 258. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3746-L3749` → after: `L3746-L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3746-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3746-L3749) · [Before (L3746-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3746-L3749)

```diff
-     var pI = iI(43435),
-       rI = iI(43446),
-       mI = iI(43450),
-       EI = iI(43532);
+     var Fw = Uw(42905),
+       Dw = Uw(42917),
+       uw = Uw(42920),
+       jw = Uw(42997);
```

#### 259. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3825-L3829` → after: `L3825-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3825-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3825-L3829) · [Before (L3825-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3825-L3829)

```diff
-     var MI = iI(43544),
-       uI = iI(43461),
-       xI = iI(43561),
-       kI = iI(43520),
-       eI = iI(43480);
+     var Lw = Uw(43016),
+       Kw = Uw(42929),
+       tw = Uw(43032),
+       ew = Uw(42981),
+       Qw = Uw(42946);
```

#### 260. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3833` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3833) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3833)

```diff
-         if (!(0, eI.g)() || !document.body) return null;
+         if (!(0, Qw.f)() || !document.body) return null;
```

#### 261. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3851` → after: `L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3851) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3851)

```diff
-         return DI(EI) ? EI : null
+         return Ew(jw) ? jw : null
```

#### 262. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3857` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3857) · [Before (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3857)

```diff
-           "undefined" !== typeof OffscreenCanvas ? JI = new OffscreenCanvas(64, 64) : (0, eI.g)() && "function" === typeof document.createElement && (JI = document.createElement("canvas"), JI.width = 64, JI.height = 64);
+           "undefined" !== typeof OffscreenCanvas ? Pw = new OffscreenCanvas(64, 64) : (0, Qw.f)() && "function" === typeof document.createElement && (Pw = document.createElement("canvas"), Pw.width = 64, Pw.height = 64);
```

#### 263. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3869` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3869) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3869)

```diff
-           return DI(EI) ? EI : null
+           return Ew(jw) ? jw : null
```

#### 264. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3904-L3905` → after: `L3904-L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3904-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3904-L3905) · [Before (L3904-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3904-L3905)

```diff
-     var XI = iI(43567),
-       HI = iI(43515);
+     var gw = Uw(43044),
+       Ww = Uw(42973);
```

#### 265. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3909` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3909) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3909)

```diff
-       qI || (qI = !0, kI.d.prototype.getInputElement = function() {
+       nw || (nw = !0, ew.c.prototype.getInputElement = function() {
```

#### 266. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3911` → after: `L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3911) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3911)

```diff
-       }, kI.d.prototype.getRenderingCanvasClientRect = function() {
+       }, ew.c.prototype.getRenderingCanvasClientRect = function() {
```

#### 267. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3913)

```diff
-       }, kI.d.prototype.getInputElementClientRect = function() {
+       }, ew.c.prototype.getInputElementClientRect = function() {
```

#### 268. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3915` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3915) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3915)

```diff
-       }, kI.d.prototype.getAspectRatio = function(II) {
+       }, ew.c.prototype.getAspectRatio = function(ww) {
```

#### 269. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3919` → after: `L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3919) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3919)

```diff
-       }, kI.d.prototype.getScreenAspectRatio = function() {
+       }, ew.c.prototype.getScreenAspectRatio = function() {
```

#### 270. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3921) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3921)

```diff
-       }, kI.d.prototype._verifyPointerLock = function() {
+       }, ew.c.prototype._verifyPointerLock = function() {
```

#### 271. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3925` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3925) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3925)

```diff
-     var ZI = iI(43572);
+     var aw = Uw(43051);
```

#### 272. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3928` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3928) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3928)

```diff
-         return kI.d.NpmPackage
+         return ew.c.NpmPackage
```

#### 273. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3931` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3931) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3931)

```diff
-         return kI.d.Version
+         return ew.c.Version
```

#### 274. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3934` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3934) · [Before (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3934)

```diff
-         return rI.c.Instances
+         return Dw.d.Instances
```

#### 275. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3937` → after: `L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3937) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3937)

```diff
-         return rI.c.LastCreatedEngine
+         return Dw.d.LastCreatedEngine
```

#### 276. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3940` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3940) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3940)

```diff
-         return rI.c.LastCreatedScene
+         return Dw.d.LastCreatedScene
```

#### 277. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3943` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3943) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3943)

```diff
-         return kI.d.DefaultLoadingScreenFactory(II)
+         return ew.c.DefaultLoadingScreenFactory(ww)
```

#### 278. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3956` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3956) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3956)

```diff
-         hI(), (0, ZI.b)(), super(II, JI, iI, pI), this._performanceMonitor = new gI, this._drawCalls = new XI.d, II && (this._features.supportRenderPasses = !0)
+         sw(), (0, aw.c)(), super(ww, Pw, Uw, Fw), this._performanceMonitor = new pw, this._drawCalls = new gw.c, ww && (this._features.supportRenderPasses = !0)
```

#### 279. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3980` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3980) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3980)

```diff
-             }(JI), !kI.d.audioEngine && iI.audioEngine && kI.d.AudioEngineFactory && (kI.d.audioEngine = kI.d.AudioEngineFactory(II.getRenderingCanvas(), II.getAudioContext(), II.getAudioDestination())), (0, eI.g)() && (II._onFullscreenChange = () => {
+             }(Pw), !ew.c.audioEngine && Uw.audioEngine && ew.c.AudioEngineFactory && (ew.c.audioEngine = ew.c.AudioEngineFactory(ww.getRenderingCanvas(), ww.getAudioContext(), ww.getAudioDestination())), (0, Qw.f)() && (ww._onFullscreenChange = () => {
```

#### 280. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L3984)

```diff
-             }, document.addEventListener("pointerlockchange", II._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", II._onPointerLockChange, !1)), II.enableOfflineSupport = void 0 !== kI.d.OfflineProviderFactory, II._deterministicLockstep = !!iI.deter … [truncated]
+             }, document.addEventListener("pointerlockchange", ww._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ww._onPointerLockChange, !1)), ww.enableOfflineSupport = void 0 !== ew.c.OfflineProviderFactory, ww._deterministicLockstep = !!Uw.deter … [truncated]
```

#### 281. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4005` → after: `L4005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4005) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4005)

```diff
-               rI(`Error loading image ${mI.src}`)
+               Dw(`Error loading image ${uw.src}`)
```

#### 282. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4064` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4064) · [Before (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4064)

```diff
-         this._measureFps(), super.YC()
+         this._measureFps(), super.VY()
```

#### 283. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4080) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4080)

```diff
-         if (pI.attachShader(mI, JI), pI.attachShader(mI, iI), this.hC > 1 && rI) {
+         if (Fw.attachShader(uw, Pw), Fw.attachShader(uw, Uw), this.fY > 1 && Dw) {
```

#### 284. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4084` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4084) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4084)

```diff
-         return pI.linkProgram(mI), this.hC > 1 && rI && this.bindTransformFeedback(null), II.context = pI, II.vertexShader = JI, II.fragmentShader = iI, II.isParallelCompiled || this._finalizePipelineContext(II), mI
+         return Fw.linkProgram(uw), this.fY > 1 && Dw && this.bindTransformFeedback(null), ww.context = Fw, ww.vertexShader = Pw, ww.fragmentShader = Uw, ww.isParallelCompiled || this._finalizePipelineContext(ww), uw
```

#### 285. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4130` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4130) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4130)

```diff
-           gI = new pI.d(this, 15, !0);
+           pw = new Fw.e(this, 15, !0);
```

#### 286. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4167` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4167) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4167)

```diff
-         if (1 === this.hC) return void uI.e.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.fY) return void Kw.b.Error("WebGL 1 does not support texture comparison.");
```

#### 287. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4174` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4174) · [Before (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4174)

```diff
-         const iI = new MI.b(JI);
+         const Uw = new Lw.d(Pw);
```

#### 288. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4185` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4185) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4185)

```diff
-           (0, HI.f)((() => {
+           (0, Ww.d)((() => {
```

#### 289. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4203` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4203) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4203)

```diff
-             1 === rI.c.Instances.length && kI.d.audioEngine && (kI.d.audioEngine.dispose(), kI.d.audioEngine = null);
+             1 === Dw.d.Instances.length && ew.c.audioEngine && (ew.c.audioEngine.dispose(), ew.c.audioEngine = null);
```

#### 290. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4205` → after: `L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4205) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4205)

```diff
-             iI && "function" === typeof iI.removeEventListener && (iI.removeEventListener("blur", II._onBlur), iI.removeEventListener("focus", II._onFocus)), JI && (JI.removeEventListener("focus", II._onCanvasFocus), JI.removeEventListener("blur", II._onCanvasBlur), JI.removeEven … [truncated]
+             Uw && "function" === typeof Uw.removeEventListener && (Uw.removeEventListener("blur", ww._onBlur), Uw.removeEventListener("focus", ww._onFocus)), Pw && (Pw.removeEventListener("focus", ww._onCanvasFocus), Pw.removeEventListener("blur", ww._onCanvasBlur), Pw.removeEven … [truncated]
```

#### 291. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4209` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4209) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4209)

```diff
-     KI.ALPHA_DISABLE = 0, KI.ALPHA_ADD = 1, KI.ALPHA_COMBINE = 2, KI.ALPHA_SUBTRACT = 3, KI.ALPHA_MULTIPLY = 4, KI.ALPHA_MAXIMIZED = 5, KI.ALPHA_ONEONE = 6, KI.ALPHA_PREMULTIPLIED = 7, KI.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, KI.ALPHA_INTERPOLATE = 9, KI.ALPHA_SCREENMODE = 10, KI.D … [truncated]
+     Aw.ALPHA_DISABLE = 0, Aw.ALPHA_ADD = 1, Aw.ALPHA_COMBINE = 2, Aw.ALPHA_SUBTRACT = 3, Aw.ALPHA_MULTIPLY = 4, Aw.ALPHA_MAXIMIZED = 5, Aw.ALPHA_ONEONE = 6, Aw.ALPHA_PREMULTIPLIED = 7, Aw.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Aw.ALPHA_INTERPOLATE = 9, Aw.ALPHA_SCREENMODE = 10, Aw.D … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4230` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4230) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4230)

```diff
-     var cI = iI(43554);
+     var dw = Uw(43028);
```

#### 293. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4251` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4251) · [Before (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4251)

```diff
-             PI = new pI.d(this, eI);
+             hw = new Fw.e(this, Qw);
```

#### 294. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4282)

```diff
-         const xI = new pI.d(this, 3);
+         const tw = new Fw.e(this, 3);
```

#### 295. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4289` → after: `L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4289) · [Before (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4289)

```diff
-           xI = new pI.d(this, 8);
+           tw = new Fw.e(this, 8);
```

#### 296. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4293` → after: `L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4293) · [Before (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4293)

```diff
-         eI === MI.RGB && (eI = MI.RGBA), kI !== MI.FLOAT || this._caps.textureFloatLinearFiltering ? kI !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? kI !== MI.FLOAT || this._caps.textureFloatRender ? kI !== MI.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
+         Qw === Lw.RGB && (Qw = Lw.RGBA), ew !== Lw.FLOAT || this._caps.textureFloatLinearFiltering ? ew !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? ew !== Lw.FLOAT || this._caps.textureFloatRender ? ew !== Lw.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4297` → after: `L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4297) · [Before (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4297)

```diff
-         if (!this.needPOTTextures || (0, cI.l)(xI.width) && (0, cI.l)(xI.height) || (mI = !1), II) this.updateRawCubeTexture(xI, II, iI, rI, EI, wI);
+         if (!this.needPOTTextures || (0, dw.f)(tw.width) && (0, dw.f)(tw.height) || (uw = !1), ww) this.updateRawCubeTexture(tw, ww, Uw, Dw, jw, ow);
```

#### 298. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4321` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4321) · [Before (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4321)

```diff
-         }(!this.needPOTTextures || (0, cI.l)(JI.width) && (0, cI.l)(JI.height)) && JI.generateMipMaps && 0 === gI && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), JI.isReady = !0
+         }(!this.needPOTTextures || (0, dw.f)(Pw.width) && (0, dw.f)(Pw.height)) && Pw.generateMipMaps && 0 === pw && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Pw.isReady = !0
```

#### 299. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4337)

```diff
-             const EI = pI instanceof Promise ? await pI : pI,
+             const jw = Fw instanceof Promise ? await Fw : Fw,
```

#### 300. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4364` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4364) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4364)

```diff
-     var CI = iI(43495);
+     var qw = Uw(42958);
```

#### 301. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4383` → after: `L4383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4383) · [Before (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4383)

```diff
-       return gI ? mI || (mI = (0, CI.q)(II.type, 4 * JI * iI)) : xI === uI.UNSIGNED_BYTE ? (mI || (mI = new Uint8Array(4 * JI * iI)), xI = uI.UNSIGNED_BYTE) : (mI || (mI = new Float32Array(4 * JI * iI)), xI = uI.FLOAT), EI && this.flushFramebuffer(), uI.readPixels(wI, MI, JI, iI, … [truncated]
+       return pw ? uw || (uw = (0, qw.k)(ww.type, 4 * Pw * Uw)) : tw === Kw.UNSIGNED_BYTE ? (uw || (uw = new Uint8Array(4 * Pw * Uw)), tw = Kw.UNSIGNED_BYTE) : (uw || (uw = new Float32Array(4 * Pw * Uw)), tw = Kw.FLOAT), jw && this.flushFramebuffer(), Kw.readPixels(ow, Lw, Pw, Uw, … [truncated]
```

#### 302. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4393` → after: `L4393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4393) · [Before (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4393)

```diff
-     }), (0, iI(43576).c)();
+     }), (0, Uw(43066).b)();
```

#### 303. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4396-L4397` → after: `L4396-L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4396-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4396-L4397) · [Before (L4396-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4396-L4397)

```diff
-       const iI = new pI.d(this, 12);
-       if (iI.isCube = !0, 1 === this.hC) return uI.e.Error("Depth cube texture is not supported by WebGL 1."), iI;
+       const Uw = new Fw.e(this, 12);
+       if (Uw.isCube = !0, 1 === this.fY) return Kw.b.Error("Depth cube texture is not supported by WebGL 1."), Uw;
```

#### 304. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4424` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4424) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4424)

```diff
-         const iI = this.needPOTTextures ? (0, cI.i)(JI[0].width, this._caps.maxCubemapTextureSize) : JI[0].width,
+         const Uw = this.needPOTTextures ? (0, dw.e)(Pw[0].width, this._caps.maxCubemapTextureSize) : Pw[0].width,
```

#### 305. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4430)

```diff
-         II._useSRGBBuffer && 1 === this.hC && (MI = wI);
+         ww._useSRGBBuffer && 1 === this.fY && (Lw = ow);
```

#### 306. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4433` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4433) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4433)

```diff
-             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void uI.e.Warn("Cannot create canvas to resize texture.");
+             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Kw.b.Warn("Cannot create canvas to resize texture.");
```

#### 307. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4445` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4445) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4445)

```diff
-     iI(43580);
+     Uw(43069);
```

#### 308. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4464` → after: `L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4464) · [Before (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4464)

```diff
-         EI = new pI.d(this, 5);
+         jw = new Fw.e(this, 5);
```

#### 309. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4467` → after: `L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4467) · [Before (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4467)

```diff
-       1 !== rI.type || this._caps.textureFloat || (rI.type = 0, uI.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), mI.texParameteri(mI.TEXTURE_CUBE_MAP, mI.TEXTURE_MAG_FILTER, gI.mag), mI.texParameteri(mI.TEXTURE_CUBE_MAP … [truncated]
+       1 !== Dw.type || this._caps.textureFloat || (Dw.type = 0, Kw.b.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), uw.texParameteri(uw.TEXTURE_CUBE_MAP, uw.TEXTURE_MAG_FILTER, pw.mag), uw.texParameteri(uw.TEXTURE_CUBE_MAP … [truncated]
```

#### 310. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4472-L4473` → after: `L4472-L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4472-L4473) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4472-L4473)

```diff
-     var bI = iI(43587),
-       WI = iI(43635);
+     var zw = Uw(43077),
+       Yw = Uw(43104);
```

#### 311. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4485` → after: `L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4485) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4485)

```diff
-         if (xI ? II.info.sphericalPolynomial && (gI._sphericalPolynomial = II.info.sphericalPolynomial) : gI._sphericalPolynomial = gI._sphericalPolynomial ?? new bI.d, gI._source = 9, this.getCaps().textureLOD) return void(EI && EI(gI));
+         if (tw ? ww.info.sphericalPolynomial && (pw._sphericalPolynomial = ww.info.sphericalPolynomial) : pw._sphericalPolynomial = pw._sphericalPolynomial ?? new zw.g, pw._source = 9, this.getCaps().textureLOD) return void(jw && jw(pw));
```

#### 312. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4491` → after: `L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4491) · [Before (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4491)

```diff
-         } = await iI.e(379).then((() => iI(56704))), eI = [];
+         } = await Uw.e(379).then((() => Uw(55943))), Qw = [];
```

#### 313. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4498` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4498) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4498)

```diff
-             XI = new pI.d(this, 2);
+             gw = new Fw.e(this, 2);
```

#### 314. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4503) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4503)

```diff
-           } else uI.e.Warn("DDS is the only prefiltered cube map supported so far.");
+           } else Kw.b.Warn("DDS is the only prefiltered cube map supported so far.");
```

#### 315. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4505) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4505)

```diff
-           const HI = new WI.c(JI);
+           const Ww = new Yw.d(Pw);
```

#### 316. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4515` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4515) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4515)

```diff
-       const pI = new MI.b(iI);
+       const Fw = new Lw.d(Uw);
```

#### 317. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4520` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4520) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4520)

```diff
-       const pI = new MI.b(iI);
+       const Fw = new Lw.d(Uw);
```

#### 318. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4534-L4535` → after: `L4534-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4534-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4534-L4535) · [Before (L4534-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4534-L4535)

```diff
-     oI || (oI = !0, kI.d.prototype.displayLoadingUI = function() {
-       if (!(0, eI.n)()) return;
+     kw || (kw = !0, ew.c.prototype.displayLoadingUI = function() {
+       if (!(0, Qw.k)()) return;
```

#### 319. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4538-L4539` → after: `L4538-L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4538-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4538-L4539) · [Before (L4538-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4538-L4539)

```diff
-     }, kI.d.prototype.hideLoadingUI = function() {
-       if (!(0, eI.n)()) return;
+     }, ew.c.prototype.hideLoadingUI = function() {
+       if (!(0, Qw.k)()) return;
```

#### 320. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4542` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4542) · [Before (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4542)

```diff
-     }, Object.defineProperty(kI.d.prototype, "loadingScreen", {
+     }, Object.defineProperty(ew.c.prototype, "loadingScreen", {
```

#### 321. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4544` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4544) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4544)

```diff
-         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = kI.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
+         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = ew.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
```

#### 322. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4551` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4551) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4551)

```diff
-     }), Object.defineProperty(kI.d.prototype, "loadingUIText", {
+     }), Object.defineProperty(ew.c.prototype, "loadingUIText", {
```

#### 323. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4557` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4557) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4557)

```diff
-     }), Object.defineProperty(kI.d.prototype, "loadingUIBackgroundColor", {
+     }), Object.defineProperty(ew.c.prototype, "loadingUIBackgroundColor", {
```

#### 324. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4565` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4565) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4565)

```diff
-     fI || (fI = !0, kI.d.prototype.getInputElement = function() {
+     xw || (xw = !0, ew.c.prototype.getInputElement = function() {
```

#### 325. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4567` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4567) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4567)

```diff
-     }, kI.d.prototype.getDepthFunction = function() {
+     }, ew.c.prototype.getDepthFunction = function() {
```

#### 326. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4569` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4569) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4569)

```diff
-     }, kI.d.prototype.setDepthFunction = function(II) {
+     }, ew.c.prototype.setDepthFunction = function(ww) {
```

#### 327. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4571` → after: `L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4571) · [Before (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4571)

```diff
-     }, kI.d.prototype.setDepthFunctionToGreater = function() {
+     }, ew.c.prototype.setDepthFunctionToGreater = function() {
```

#### 328. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4573)

```diff
-     }, kI.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
+     }, ew.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
```

#### 329. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4575` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4575) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4575)

```diff
-     }, kI.d.prototype.setDepthFunctionToLess = function() {
+     }, ew.c.prototype.setDepthFunctionToLess = function() {
```

#### 330. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4577` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/340.js#L4577) · [Before (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/340.js#L4577)

```diff
-     }, kI.d.prototype.setDepthFunctionToLessOrEqual = function() {
+     }, ew.c.prototype.setDepthFunctionToLessOrEqual = function() {
```
