# Changed — Bundle Modifications Report (Part 084 / 144)

- **Updated at**: `2026-12-15T07:40 JST`
- **Part**: `84 / 144` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 083](part-083.md) · [Part 085 →](part-085.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (wzxp2c.0107583b → v5qzeo.0542a4bb · continued)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (465 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 212. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1635-L1639` → after: `L1635-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1635-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1635-L1639) · [Before (L1635-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1635-L1639)

```diff
-           bp = zp.l.Gy[0],
-           jp = zp.l.Gy[1],
-           qp = zp.l.Gy[2],
-           Cp = zp.l.Gy[3];
-         zp.r.FromArrayToRef(this._positions, 3 * Bp, bp), zp.r.FromArrayToRef(this._positions, 3 * Ip, jp), zp.r.FromArrayToRef(this._positions, 3 * lp, qp), Cp.x = Op * bp.x + Dp * jp.x + ap * qp.x, Cp.y = Op * bp.y + Dp * jp.y + ap * qp.y, Cp.z = Op * bp.z + Dp * jp.z + ap * qp … [truncated]
+           fY = vY.h.Rm[0],
+           CY = vY.h.Rm[1],
+           oY = vY.h.Rm[2],
+           FY = vY.h.Rm[3];
+         vY.l.FromArrayToRef(this._positions, 3 * yY, fY), vY.l.FromArrayToRef(this._positions, 3 * pY, CY), vY.l.FromArrayToRef(this._positions, 3 * ZY, oY), FY.x = qY * fY.x + BY * CY.x + VY * oY.x, FY.y = qY * fY.y + BY * CY.y + VY * oY.y, FY.z = qY * fY.z + BY * CY.z + VY * oY … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1643)

```diff
-         return bp.b.DeepCopy(this, pp), pp
+         return fY.e.DeepCopy(this, YY), YY
```

#### 214. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1659` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1659) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1659)

```diff
-         return pp.type = this.getClassName(), pp.direction1 = this.direction1.Dgp(), pp.direction2 = this.direction2.Dgp(), pp.meshId = this.mesh?.id, pp.useMeshNormalsForDirection = this.useMeshNormalsForDirection, pp
+         return YY.type = this.getClassName(), YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY.meshId = this.mesh?.id, YY.useMeshNormalsForDirection = this.useMeshNormalsForDirection, YY
```

#### 215. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1662)

```diff
-         zp.r.FromArrayToRef(pp.direction1, 0, this.direction1), zp.r.FromArrayToRef(pp.direction2, 0, this.direction2), pp.meshId && op && (this.mesh = op.getLastMeshById(pp.meshId)), this.useMeshNormalsForDirection = pp.useMeshNormalsForDirection
+         vY.l.FromArrayToRef(YY.direction1, 0, this.direction1), vY.l.FromArrayToRef(YY.direction2, 0, this.direction2), YY.meshId && QY && (this.mesh = QY.getLastMeshById(YY.meshId)), this.useMeshNormalsForDirection = YY.useMeshNormalsForDirection
```

#### 216. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1706` → after: `L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1706) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1706)

```diff
-         this._useLogarithmicDepth = pp && this.rK().kU().getCaps().fragmentDepthSupported
+         this._useLogarithmicDepth = YY && this.F_().GK().getCaps().fragmentDepthSupported
```

#### 217. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1775` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1775) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1775)

```diff
-         return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : zp.r.Zero()
+         return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : vY.l.Zero()
```

#### 218. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1781)

```diff
-         return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : zp.r.Zero()
+         return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : vY.l.Zero()
```

#### 219. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1787` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1787) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1787)

```diff
-         return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : zp.r.Zero()
+         return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : vY.l.Zero()
```

#### 220. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1793` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1793) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1793)

```diff
-         return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : zp.r.Zero()
+         return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : vY.l.Zero()
```

#### 221. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1821` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1821) · [Before (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1821)

```diff
-         const zp = new Zp.e(op, gp, Tp);
+         const vY = new lY.i(QY, bY, HY);
```

#### 222. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1848` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1848) · [Before (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1848)

```diff
-         this.animations = [], this.renderingGroupId = 0, this.emitter = zp.r.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
+         this.animations = [], this.renderingGroupId = 0, this.emitter = vY.l.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
```

#### 223. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1872-L1873` → after: `L1872-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1872-L1873) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1872-L1873)

```diff
-             op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zp.r(0, 1, 0),
-             gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0);
+             QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vY.l(0, 1, 0),
+             bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0);
```

#### 224. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1875` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1875) · [Before (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1875)

```diff
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zp.r(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0));
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vY.l(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0));
```

#### 225. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1889-L1890` → after: `L1889-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1889-L1890) · [Before (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1889-L1890)

```diff
-             Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0),
-             Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zp.r(0, 1, 0);
+             lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0),
+             HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vY.l(0, 1, 0);
```

#### 226. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1892)

```diff
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n … [truncated]
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1907-L1908` → after: `L1907-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1907-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1907-L1908) · [Before (L1907-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1907-L1908)

```diff
-             gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0),
-             Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zp.r(0, 1, 0);
+             bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0),
+             lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0);
```

#### 228. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1910` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1910) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1910)

```diff
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zp.r(0, 1, 0), arguments.length > 3 && void 0 !== argum … [truncated]
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0), arguments.length > 3 && void 0 !== argum … [truncated]
```

#### 229. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1927` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1927) · [Before (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1927)

```diff
-         this.attachedSubEmitters = null, this.currentColor1 = new Ip.c(0, 0, 0, 0), this.currentColor2 = new Ip.c(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVeloci … [truncated]
+         this.attachedSubEmitters = null, this.currentColor1 = new pY.f(0, 0, 0, 0), this.currentColor2 = new pY.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVeloci … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1935` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1935) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1935)

```diff
-         this.particleSystem = pp, this.position = zp.r.Zero(), this.direction = zp.r.Zero(), this.color = new Ip.c(0, 0, 0, 0), this.colorStep = new Ip.c(0, 0, 0, 0), this.initialColor = new Ip.c(0, 0, 0, 0), this.colorDead = new Ip.c(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
+         this.particleSystem = YY, this.position = vY.l.Zero(), this.direction = vY.l.Zero(), this.color = new pY.f(0, 0, 0, 0), this.colorStep = new pY.f(0, 0, 0, 0), this.initialColor = new pY.f(0, 0, 0, 0), this.colorDead = new pY.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
```

#### 231. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1946` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1946) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1946)

```diff
-         Zp = this._properties.initialSpriteCellLoop ? (0, jp.d)(pp * op % this.lifeTime / this.lifeTime) : (0, jp.d)(pp * op / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Zp * gp | 0
+         lY = this._properties.initialSpriteCellLoop ? (0, CY.e)(YY * QY % this.lifeTime / this.lifeTime) : (0, CY.e)(YY * QY / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + lY * bY | 0
```

#### 232. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1951-L1952` → after: `L1951-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1951-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1951-L1952) · [Before (L1951-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1951-L1952)

```diff
-           if (op.position.Ix(this.position), pp.inheritDirection) {
-             const pp = zp.l.Gy[0];
+           if (QY.position.K3(this.position), YY.inheritDirection) {
+             const YY = vY.h.Rm[0];
```

#### 233. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1956)

```diff
-           pp.particleSystem.emitter.Ix(this.position)
+           YY.particleSystem.emitter.K3(this.position)
```

#### 234. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1958)

```diff
-         this.direction.scaleToRef(pp.inheritedVelocityAmount / 2, zp.l.Gy[0]), pp.particleSystem._inheritedVelocityOffset.Ix(zp.l.Gy[0])
+         this.direction.scaleToRef(YY.inheritedVelocityAmount / 2, vY.h.Rm[0]), YY.particleSystem._inheritedVelocityOffset.K3(vY.h.Rm[0])
```

#### 235. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1968)

```diff
-         pp.position.Ix(this.position), this._properties.initialDirection ? pp._properties.initialDirection ? pp._properties.initialDirection.Ix(this._properties.initialDirection) : pp._properties.initialDirection = this._properties.initialDirection.clone() : pp._properties.initia … [truncated]
+         YY.position.K3(this.position), this._properties.initialDirection ? YY._properties.initialDirection ? YY._properties.initialDirection.K3(this._properties.initialDirection) : YY._properties.initialDirection = this._properties.initialDirection.clone() : YY._properties.initia … [truncated]
```

#### 236. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L1972` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L1972) · [Before (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L1972)

```diff
-     var yp = gp(43557);
+     var jY = bY(43816);
```

#### 237. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2008)

```diff
-         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
+         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
```

#### 238. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2011-L2012` → after: `L2011-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2011-L2012) · [Before (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2011-L2012)

```diff
-             fz: this._getCorrectLoopMode()
-           }, this._animation.dataType === yp.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = zp.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
+             tv: this._getCorrectLoopMode()
+           }, this._animation.dataType === jY.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = vY.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
```

#### 239. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2019)

```diff
-         if (this.kl instanceof Array) {
+         if (this.LZ instanceof Array) {
```

#### 240. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2021)

```diff
-           for (const op of this.kl) this._preparePath(op, pp), this._getOriginalValues(pp), pp++;
+           for (const QY of this.LZ) this._preparePath(QY, YY), this._getOriginalValues(YY), YY++;
```

#### 241. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2023) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2023)

```diff
-         } else this._preparePath(this.kl), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
+         } else this._preparePath(this.LZ), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
```

#### 242. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2036` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2036) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2036)

```diff
-             if (Zp = Zp[op], void 0 === Zp) throw new Error(`Invalid property (${op}) in property path (${gp.join(".")})`)
+             if (lY = lY[QY], void 0 === lY) throw new Error(`Invalid property (${QY}) in property path (${bY.join(".")})`)
```

#### 243. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2040` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2040) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2040)

```diff
-         if (void 0 === this._activeTargets[op][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${gp.join(".")})`)
+         if (void 0 === this._activeTargets[QY][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${bY.join(".")})`)
```

#### 244. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2047` → after: `L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2047) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2047)

```diff
-           if (this.kl instanceof Array) {
+           if (this.LZ instanceof Array) {
```

#### 245. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2049-L2050` → after: `L2049-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2049-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2049-L2050) · [Before (L2049-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2049-L2050)

```diff
-             for (const op of this.kl) void 0 !== this._originalValue[pp] && this._setValue(op, this._activeTargets[pp], this._originalValue[pp], -1, pp), pp++
-           } else void 0 !== this._originalValue[0] && this._setValue(this.kl, this._directTarget, this._originalValue[0], -1, 0);
+             for (const QY of this.LZ) void 0 !== this._originalValue[YY] && this._setValue(QY, this._activeTargets[YY], this._originalValue[YY], -1, YY), YY++
+           } else void 0 !== this._originalValue[0] && this._setValue(this.LZ, this._directTarget, this._originalValue[0], -1, 0);
```

#### 246. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2063-L2064` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2063-L2064) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2063-L2064)

```diff
-           for (let gp = 0; gp < this.kl.length; gp++) {
-             const Zp = this.kl[gp];
+           for (let bY = 0; bY < this.LZ.length; bY++) {
+             const lY = this.LZ[bY];
```

#### 247. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2066)

```diff
-           } else this._setValue(this.kl, this._directTarget, pp, op, 0)
+           } else this._setValue(this.LZ, this._directTarget, YY, QY, 0)
```

#### 248. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2105-L2106` → after: `L2105-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2105-L2106) · [Before (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2105-L2106)

```diff
-             wb: !1
-           }), ap.runtimeAnimation = this, ap.target = pp, ap.weight = Zp, ap.additive = this.isAdditive, ap.wb = !1, this._currentActiveTarget = op, this._weight = Zp, this._enableBlending && this._blendingFactor <= 1) {
+             sf: !1
+           }), VY.runtimeAnimation = this, VY.target = YY, VY.weight = lY, VY.additive = this.isAdditive, VY.sf = !1, this._currentActiveTarget = QY, this._weight = lY, this._enableBlending && this._blendingFactor <= 1) {
```

#### 249. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2111` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2111) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2111)

```diff
-           this._originalBlendValue.m ? yp.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? zp.c.DecomposeLerpToRef(this._originalBlendValue, gp, this._blendingFactor, this._currentValue) : this._currentValue = zp.c.DecomposeLerp(this._originalBlendValue, gp, this._bl … [truncated]
+           this._originalBlendValue.m ? jY.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? vY.d.DecomposeLerpToRef(this._originalBlendValue, bY, this._blendingFactor, this._currentValue) : this._currentValue = vY.d.DecomposeLerp(this._originalBlendValue, bY, this._bl … [truncated]
```

#### 250. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2114` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2114) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2114)

```diff
-         } else ap.blendingFactor = 1, this._currentValue ? this._currentValue.Ix ? this._currentValue.Ix(gp) : this._currentValue = gp : this._currentValue = gp?.clone ? gp.clone() : gp; - 1 !== Zp ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Tp]) : thi … [truncated]
+         } else VY.blendingFactor = 1, this._currentValue ? this._currentValue.K3 ? this._currentValue.K3(bY) : this._currentValue = bY : this._currentValue = bY?.clone ? bY.clone() : bY; - 1 !== lY ? this._registerTargetForLateAnimationBinding(this, this._originalValue[HY]) : thi … [truncated]
```

#### 251. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2117-L2118` → after: `L2117-L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2117-L2118) · [Before (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2117-L2118)

```diff
-         if (this.kl && this.kl.animationPropertiesOverride) {
-           return "MorphTarget" === this.kl.getClassName?.() && null == this.kl._animationPropertiesOverride ? this._animation.fz : this.kl.animationPropertiesOverride.fz
+         if (this.LZ && this.LZ.animationPropertiesOverride) {
+           return "MorphTarget" === this.LZ.getClassName?.() && null == this.LZ._animationPropertiesOverride ? this._animation.tv : this.LZ.animationPropertiesOverride.tv
```

#### 252. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2120` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2120) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2120)

```diff
-         return this._animation.fz
+         return this._animation.tv
```

#### 253. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2152` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2152) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2152)

```diff
-           const qp = Zp && this._animationState.fz === yp.c.ANIMATIONLOOPMODE_YOYO;
+           const oY = lY && this._animationState.tv === jY.c.ANIMATIONLOOPMODE_YOYO;
```

#### 254. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2162` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2162) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2162)

```diff
-           else if (this._animationState.fz !== yp.c.ANIMATIONLOOPMODE_CYCLE) {
+           else if (this._animationState.tv !== jY.c.ANIMATIONLOOPMODE_CYCLE) {
```

#### 255. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2165)

```diff
-               this._animationState.repeatCount = 0, this._animationState.fz = yp.c.ANIMATIONLOOPMODE_CYCLE;
+               this._animationState.repeatCount = 0, this._animationState.tv = jY.c.ANIMATIONLOOPMODE_CYCLE;
```

#### 256. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2168` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2168) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2168)

```diff
-               switch (this._animationState.fz = this._getCorrectLoopMode(), Op.dataType) {
+               switch (this._animationState.tv = this._getCorrectLoopMode(), qY.dataType) {
```

#### 257. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2189` → after: `L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2189) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2189)

```diff
-               zp = yp.n;
+               vY = jY.j;
```

#### 258. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2192) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2192)

```diff
-               zp = yp.v;
+               vY = jY.q;
```

#### 259. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2195` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2195) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2195)

```diff
-               zp = yp.s;
+               vY = jY.p;
```

#### 260. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2198` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2198) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2198)

```diff
-               zp = yp.o;
+               vY = jY.m;
```

#### 261. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2204` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2204) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2204)

```diff
-               zp = yp.j
+               vY = jY.h
```

#### 262. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2223` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2223) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2223)

```diff
-           } else ap = Dp > 0 && op > gp || Dp < 0 && op < gp ? Bp && 0 !== lp ? gp + Dp % lp : op : Bp && 0 !== lp ? op + Dp % lp : gp;
+           } else VY = BY > 0 && QY > bY || BY < 0 && QY < bY ? yY && 0 !== ZY ? bY + BY % ZY : QY : yY && 0 !== ZY ? QY + BY % ZY : bY;
```

#### 263. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2230) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2230)

```diff
-           else if (Bp) ip = qp ? ap === op && Dp === gp ? lp : ap - op : Dp;
+           else if (yY) xY = oY ? VY === QY && BY === bY ? ZY : VY - QY : BY;
```

#### 264. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2235` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2235) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2235)

```diff
-           this._playbackFrames = ip, this._playbackProgress = this._animationState.fz === yp.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? lp : ip
+           this._playbackFrames = xY, this._playbackProgress = this._animationState.tv === jY.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? ZY : xY
```

#### 265. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2246` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2246) · [Before (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2246)

```diff
-     var Jp = gp(42213);
+     var hY = bY(42502);
```

#### 266. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2282` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2282) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2282)

```diff
-         this.target = op, this.fromFrame = gp, this.toFrame = Zp, this.loopAnimation = zp, this.onAnimationEnd = Dp, this.onAnimationLoop = Bp, this.isAdditive = Ip, this.playOrder = lp, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
+         this.target = QY, this.fromFrame = bY, this.toFrame = lY, this.loopAnimation = vY, this.onAnimationEnd = BY, this.onAnimationLoop = yY, this.isAdditive = pY, this.playOrder = ZY, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
```

#### 267. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2341` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2341) · [Before (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2341)

```diff
-         return this.Jl
+         return this.GZ
```

#### 268. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2344` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2344) · [Before (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2344)

```diff
-         this.Jl || (this.Jl = !0)
+         this.GZ || (this.GZ = !0)
```

#### 269. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2347)

```diff
-         this.Jl = !1
+         this.GZ = !1
```

#### 270. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2383)

```diff
-         if (this.Jl) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = pp), !0;
+         if (this.GZ) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = YY), !0;
```

#### 271. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2405-L2407` → after: `L2405-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2405-L2407) · [Before (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2405-L2407)

```diff
-       const gp = zp.l.Gy[0],
-         Zp = zp.l.Gy[1],
-         Tp = zp.l.Quaternion[0];
+       const bY = vY.h.Rm[0],
+         lY = vY.h.Rm[1],
+         HY = vY.h.Quaternion[0];
```

#### 272. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2426-L2429` → after: `L2426-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2426-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2426-L2429) · [Before (L2426-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2426-L2429)

```diff
-           const ap = zp.l.Gy[2],
-             Ip = zp.l.Gy[3],
-             lp = zp.l.Quaternion[1];
-           Op.currentValue.decompose(Ip, lp, ap), Ip.scaleAndAddToRef(Bp, Zp), lp.scaleAndAddToRef(zp.d.Dot(Tp, lp) > 0 ? Bp : -Bp, Tp), ap.scaleAndAddToRef(Bp, gp)
+           const VY = vY.h.Rm[2],
+             pY = vY.h.Rm[3],
+             ZY = vY.h.Quaternion[1];
+           qY.currentValue.decompose(pY, ZY, VY), pY.scaleAndAddToRef(yY, lY), ZY.scaleAndAddToRef(vY.f.Dot(HY, ZY) > 0 ? yY : -yY, HY), VY.scaleAndAddToRef(yY, bY)
```

#### 273. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2436-L2439` → after: `L2436-L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2436-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2436-L2439) · [Before (L2436-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2436-L2439)

```diff
-         const Op = zp.l.Gy[2],
-           Dp = zp.l.Gy[3],
-           ap = zp.l.Quaternion[1];
-         op.currentValue.decompose(Dp, ap, Op), Dp.multiplyToRef(Zp, Dp), zp.r.LerpToRef(Zp, Dp, op.weight, Zp), Tp.multiplyToRef(ap, ap), zp.d.SlerpToRef(Tp, ap, op.weight, Tp), Op.scaleAndAddToRef(op.weight, gp)
+         const qY = vY.h.Rm[2],
+           BY = vY.h.Rm[3],
+           VY = vY.h.Quaternion[1];
+         QY.currentValue.decompose(BY, VY, qY), BY.multiplyToRef(lY, BY), vY.l.LerpToRef(lY, BY, QY.weight, lY), HY.multiplyToRef(VY, VY), vY.f.SlerpToRef(HY, VY, QY.weight, HY), qY.scaleAndAddToRef(QY.weight, bY)
```

#### 274. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2441-L2442` → after: `L2441-L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2441-L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2441-L2442) · [Before (L2441-L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2441-L2442)

```diff
-       const lp = Dp ? Dp._animationState.workValue : zp.l.Matrix[0].clone();
-       return zp.c.ComposeToRef(Zp, Tp, gp, lp), lp
+       const ZY = BY ? BY._animationState.workValue : vY.h.Matrix[0].clone();
+       return vY.d.ComposeToRef(lY, HY, bY, ZY), ZY
```

#### 275. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2450)

```diff
-       if (0 === pp.totalWeight && pp.totalAdditiveWeight > 0) Tp.Ix(Zp);
+       if (0 === YY.totalWeight && YY.totalAdditiveWeight > 0) HY.K3(lY);
```

#### 276. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2452` → after: `L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2452) · [Before (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2452)

```diff
-         if (zp.d.SlerpToRef(Zp, gp.currentValue, Math.min(1, pp.totalWeight), Tp), 0 === pp.totalAdditiveWeight) return Tp
+         if (vY.f.SlerpToRef(lY, bY.currentValue, Math.min(1, YY.totalWeight), HY), 0 === YY.totalAdditiveWeight) return HY
```

#### 277. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2459` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2459) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2459)

```diff
-           if (2 === pp.animations.length && (zp.d.SlerpToRef(pp.animations[0].currentValue, pp.animations[1].currentValue, pp.animations[1].weight / pp.totalWeight, op), 0 === pp.totalAdditiveWeight)) return op;
+           if (2 === YY.animations.length && (vY.f.SlerpToRef(YY.animations[0].currentValue, YY.animations[1].currentValue, YY.animations[1].weight / YY.totalWeight, QY), 0 === YY.totalAdditiveWeight)) return QY;
```

#### 278. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2467` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2467) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2467)

```diff
-         for (let pp = 0; pp < gp.length;) pp ? (ap += Op[pp], zp.d.SlerpToRef(Tp, gp[pp], Op[pp] / ap, Tp), pp++) : (zp.d.SlerpToRef(gp[pp], gp[pp + 1], Op[pp + 1] / (Op[pp] + Op[pp + 1]), op), Tp = op, ap = Op[pp] + Op[pp + 1], pp += 2)
+         for (let YY = 0; YY < bY.length;) YY ? (VY += qY[YY], vY.f.SlerpToRef(HY, bY[YY], qY[YY] / VY, HY), YY++) : (vY.f.SlerpToRef(bY[YY], bY[YY + 1], qY[YY + 1] / (qY[YY] + qY[YY + 1]), QY), HY = QY, VY = qY[YY] + qY[YY + 1], YY += 2)
```

#### 279. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2471` → after: `L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2471) · [Before (L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2471)

```diff
-         0 !== op.weight && (Tp.multiplyToRef(op.currentValue, zp.l.Quaternion[0]), zp.d.SlerpToRef(Tp, zp.l.Quaternion[0], op.weight, Tp))
+         0 !== QY.weight && (HY.multiplyToRef(QY.currentValue, vY.h.Quaternion[0]), vY.f.SlerpToRef(HY, vY.h.Quaternion[0], QY.weight, HY))
```

#### 280. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2505` → after: `L2505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2505) · [Before (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2505)

```diff
-           pp.wb && -1 === pp.weight || (pp.wb = !0, op[zp] = op[Zp], op[Zp] = pp, Zp++)
+           YY.sf && -1 === YY.weight || (YY.sf = !0, QY[vY] = QY[lY], QY[lY] = YY, lY++)
```

#### 281. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2512` → after: `L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2512) · [Before (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2512)

```diff
-         const Tp = Jp.c.Now;
+         const HY = hY.e.Now;
```

#### 282. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2517` → after: `L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2517) · [Before (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2517)

```diff
-         this.deltaTime = void 0 !== pp ? pp : this.useConstantAnimationDeltaTime ? 16 : (Tp - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Tp;
+         this.deltaTime = void 0 !== YY ? YY : this.useConstantAnimationDeltaTime ? 16 : (HY - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = HY;
```

#### 283. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2538` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2538) · [Before (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2538)

```diff
-                 else if (void 0 !== Tp.w) Dp = Mp(op, Dp || zp.d.Identity());
+                 else if (void 0 !== HY.w) BY = gY(QY, BY || vY.f.Identity());
```

#### 284. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2542-L2543` → after: `L2542-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2542-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2542-L2543) · [Before (L2542-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2542-L2543)

```diff
-                   const zp = Zp && Zp._animationState.fz === yp.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
-                   if (op.totalWeight < 1) Dp = zp ? Tp.clone ? Tp.clone() : Tp : Zp && Tp.scale ? Tp.scale(1 - op.totalWeight) : Zp ? Tp * (1 - op.totalWeight) : Tp.clone ? Tp.clone() : Tp;
+                   const vY = lY && lY._animationState.tv === jY.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
+                   if (QY.totalWeight < 1) BY = vY ? HY.clone ? HY.clone() : HY : lY && HY.scale ? HY.scale(1 - QY.totalWeight) : lY ? HY * (1 - QY.totalWeight) : HY.clone ? HY.clone() : HY;
```

#### 285. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2547) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2547)

```diff
-                     Dp = 1 !== Op ? Zp.currentValue.scale ? Zp.currentValue.scale(Op) : Zp.currentValue * Op : (op.animations.length > 1 || op.additiveAnimations.length > 0) && Zp.currentValue.clone ? Zp.currentValue.clone() : Zp.currentValue, zp && (Dp.addToRef ? Dp.addToRef(Tp, … [truncated]
+                     BY = 1 !== qY ? lY.currentValue.scale ? lY.currentValue.scale(qY) : lY.currentValue * qY : (QY.animations.length > 1 || QY.additiveAnimations.length > 0) && lY.currentValue.clone ? lY.currentValue.clone() : lY.currentValue, vY && (BY.addToRef ? BY.addToRef(HY, … [truncated]
```

#### 286. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2646-L2648` → after: `L2646-L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2646-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2646-L2648) · [Before (L2646-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2646-L2648)

```diff
-     var Xp, mp = gp(42328),
-       Wp = gp(42581),
-       cp = gp(42190);
+     var iY, uY = bY(42592),
+       OY = bY(42849),
+       WY = bY(42479);
```

#### 287. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2654` → after: `L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2654) · [Before (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2654)

```diff
-         (pp.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Ix(pp), this._markAsDirtyAndDecompose())
+         (YY.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.K3(YY), this._markAsDirtyAndDecompose())
```

#### 288. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2662` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2662) · [Before (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2662)

```diff
-         super(pp, op.rK(), !1), this.name = pp, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTr … [truncated]
+         super(YY, QY.F_(), !1), this.name = YY, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTr … [truncated]
```

#### 289. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2691)

```diff
-           this._parentNode = pp, this.parent && this.parent.children.push(this), op && this._updateAbsoluteBindMatrices(), this.LZp()
+           this._parentNode = YY, this.parent && this.parent.children.push(this), QY && this._updateAbsoluteBindMatrices(), this.pHY()
```

#### 290. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2710` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2710) · [Before (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2710)

```diff
-         this._restMatrix.Ix(pp)
+         this._restMatrix.K3(YY)
```

#### 291. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2719` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2719) · [Before (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2719)

```diff
-         this.cZp(pp)
+         this.KHY(YY)
```

#### 292. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2732-L2735` → after: `L2732-L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2732-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2732-L2735) · [Before (L2732-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2732-L2735)

```diff
-           const pp = zp.l.Gy[0],
-             op = zp.l.Quaternion[0],
-             gp = zp.l.Gy[1];
-           this.getRestMatrix().decompose(pp, op, gp), this._linkedTransformNode.position.Ix(gp), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? zp.d.Identity(), this._linkedTransformNode.rotationQuaternion.Ix(op), this._linkedTransf … [truncated]
+           const YY = vY.h.Rm[0],
+             QY = vY.h.Quaternion[0],
+             bY = vY.h.Rm[1];
+           this.getRestMatrix().decompose(YY, QY, bY), this._linkedTransformNode.position.K3(bY), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? vY.f.Identity(), this._linkedTransformNode.rotationQuaternion.K3(QY), this._linkedTransf … [truncated]
```

#### 293. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2757` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2757) · [Before (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2757)

```diff
-         return this._decompose(), this.BTp
+         return this._decompose(), this.IHY
```

#### 294. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2760) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2760)

```diff
-         this._decompose(), this.BTp.Ix(pp), this._markAsDirtyAndCompose()
+         this._decompose(), this.IHY.K3(YY), this._markAsDirtyAndCompose()
```

#### 295. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2784` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2784) · [Before (L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2784)

```diff
-         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = zp.r.Zero(), this._localRotation = zp.d.Zero(), this.BTp = zp.r.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.BTp))
+         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = vY.l.Zero(), this._localRotation = vY.f.Zero(), this.IHY = vY.l.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.IHY))
```

#### 296. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2787` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2787) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2787)

```diff
-         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, zp.c.ComposeToRef(this._localScaling, this._localRotation, this.BTp, this._localMatrix)) : this._needToCompose = !1)
+         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, vY.d.ComposeToRef(this._localScaling, this._localRotation, this.IHY, this._localMatrix)) : this._needToCompose = !1)
```

#### 297. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2789` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2789) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2789)

```diff
-       cZp(pp) {
+       KHY(YY) {
```

#### 298. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2792` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2792) · [Before (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2792)

```diff
-         this._bindMatrix.Ix(pp), op && this._updateAbsoluteBindMatrices(), gp ? this._matrix = pp : this.LZp()
+         this._bindMatrix.K3(YY), QY && this._updateAbsoluteBindMatrices(), bY ? this._matrix = YY : this.pHY()
```

#### 299. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2796` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2796) · [Before (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2796)

```diff
-         if (pp || (pp = this._bindMatrix), this.parent ? pp.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Ix(pp), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), op)
+         if (YY || (YY = this._bindMatrix), this.parent ? YY.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.K3(YY), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), QY)
```

#### 300. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2800` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2800) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2800)

```diff
-       LZp() {
+       pHY() {
```

#### 301. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2804` → after: `L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2804) · [Before (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2804)

```diff
-         this.LZp(), this._needToCompose = !0
+         this.pHY(), this._needToCompose = !0
```

#### 302. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2807` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2807) · [Before (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2807)

```diff
-         this.LZp(), this._needToDecompose = !0
+         this.pHY(), this._needToDecompose = !0
```

#### 303. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2818` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2818) · [Before (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2818)

```diff
-           this.parent ? (op.Ix(this.parent.getAbsoluteMatrix()), gp && op.multiplyToRef(gp.getWorldMatrix(), op)) : zp.c.IdentityToRef(op), Zp && op.setTranslationFromFloats(0, 0, 0), op.invert(), zp.r.TransformCoordinatesToRef(pp, op, Op), Zp ? (Tp.addAtIndex(12, Op.x), Tp.addAt … [truncated]
+           this.parent ? (QY.K3(this.parent.getAbsoluteMatrix()), bY && QY.multiplyToRef(bY.getWorldMatrix(), QY)) : vY.d.IdentityToRef(QY), lY && QY.setTranslationFromFloats(0, 0, 0), QY.invert(), vY.l.TransformCoordinatesToRef(YY, QY, qY), lY ? (HY.addAtIndex(12, qY.x), HY.addAt … [truncated]
```

#### 304. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2839) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2839)

```diff
-         zp.c.ScalingToRef(pp, op, gp, Op), Op.multiplyToRef(Tp, Tp), Op.invert();
+         vY.d.ScalingToRef(YY, QY, bY, qY), qY.multiplyToRef(HY, HY), qY.invert();
```

#### 305. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2848` → after: `L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2848) · [Before (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2848)

```diff
-         this._decompose(), this._localScaling.Ix(pp), this._markAsDirtyAndCompose()
+         this._decompose(), this._localScaling.K3(YY), this._markAsDirtyAndCompose()
```

#### 306. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2854` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2854) · [Before (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2854)

```diff
-         this._decompose(), pp.Ix(this._localScaling)
+         this._decompose(), YY.K3(this._localScaling)
```

#### 307. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2861` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2861) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2861)

```diff
-           return zp.d.RotationYawPitchRollToRef(pp, op, gp, Op), void this.setRotationQuaternion(Op, Zp, Tp)
+           return vY.f.RotationYawPitchRollToRef(YY, QY, bY, qY), void this.setRotationQuaternion(qY, lY, HY)
```

#### 308. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2866` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2866) · [Before (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2866)

```diff
-         zp.c.RotationYawPitchRollToRef(pp, op, gp, Dp), Op.multiplyToRef(Dp, Dp), this._rotateWithMatrix(Dp, Zp, Tp)
+         vY.d.RotationYawPitchRollToRef(YY, QY, bY, BY), qY.multiplyToRef(BY, BY), this._rotateWithMatrix(BY, lY, HY)
```

#### 309. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2872` → after: `L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2872) · [Before (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2872)

```diff
-         Tp.setTranslationFromFloats(0, 0, 0), zp.c.RotationAxisToRef(pp, op, Tp), this._rotateWithMatrix(Tp, gp, Zp)
+         HY.setTranslationFromFloats(0, 0, 0), vY.d.RotationAxisToRef(YY, QY, HY), this._rotateWithMatrix(HY, bY, lY)
```

#### 310. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2879` → after: `L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2879) · [Before (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2879)

```diff
-           return zp.d.RotationAxisToRef(pp, op, Tp), void this.setRotationQuaternion(Tp, gp, Zp)
+           return vY.f.RotationAxisToRef(YY, QY, HY), void this.setRotationQuaternion(HY, bY, lY)
```

#### 311. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2884` → after: `L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2884) · [Before (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2884)

```diff
-         zp.c.RotationAxisToRef(pp, op, Op), Tp.multiplyToRef(Op, Op), this._rotateWithMatrix(Op, gp, Zp)
+         vY.d.RotationAxisToRef(YY, QY, qY), HY.multiplyToRef(qY, qY), this._rotateWithMatrix(qY, bY, lY)
```

#### 312. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2894` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2894) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2894)

```diff
-         if (0 === op) return this._decompose(), this._localRotation.Ix(pp), void this._markAsDirtyAndCompose();
+         if (0 === QY) return this._decompose(), this._localRotation.K3(YY), void this._markAsDirtyAndCompose();
```

#### 313. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2898` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2898) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2898)

```diff
-         zp.c.FromQuaternionToRef(pp, Tp), Zp.multiplyToRef(Tp, Tp), this._rotateWithMatrix(Tp, op, gp)
+         vY.d.FromQuaternionToRef(YY, HY), lY.multiplyToRef(HY, HY), this._rotateWithMatrix(HY, QY, bY)
```

#### 314. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2905` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2905) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2905)

```diff
-           return zp.d.FromRotationMatrixToRef(pp, Zp), void this.setRotationQuaternion(Zp, op, gp)
+           return vY.f.FromRotationMatrixToRef(YY, lY), void this.setRotationQuaternion(lY, QY, bY)
```

#### 315. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2910` → after: `L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2910) · [Before (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2910)

```diff
-         Tp.Ix(pp), Zp.multiplyToRef(pp, Tp), this._rotateWithMatrix(Tp, op, gp)
+         HY.K3(YY), lY.multiplyToRef(YY, HY), this._rotateWithMatrix(HY, QY, bY)
```

#### 316. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2922` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2922) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2922)

```diff
-         Dp && 1 == op ? (gp ? (ap.Ix(gp.getWorldMatrix()), Dp.getAbsoluteMatrix().multiplyToRef(ap, ap)) : ap.Ix(Dp.getAbsoluteMatrix()), Bp.Ix(ap), Bp.invert(), Zp.multiplyToRef(ap, Zp), Zp.multiplyToRef(pp, Zp), Zp.multiplyToRef(Bp, Zp)) : 1 == op && gp ? (ap.Ix(gp.getWorldMatr … [truncated]
+         BY && 1 == QY ? (bY ? (VY.K3(bY.getWorldMatrix()), BY.getAbsoluteMatrix().multiplyToRef(VY, VY)) : VY.K3(BY.getAbsoluteMatrix()), yY.K3(VY), yY.invert(), lY.multiplyToRef(VY, lY), lY.multiplyToRef(YY, lY), lY.multiplyToRef(yY, lY)) : 1 == QY && bY ? (VY.K3(bY.getWorldMatr … [truncated]
```

#### 317. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2926` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2926) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2926)

```diff
-         return pp.Ix(this.getAbsoluteMatrix()), op ? (pp.multiplyToRef(op.getWorldMatrix(), pp), zp.c.ScalingToRef(op.Al.x, op.Al.y, op.Al.z, gp)) : zp.c.IdentityToRef(gp), pp.invert(), !isNaN(pp.m[0]) && (gp.multiplyAtIndex(0, this._scalingDeterminant), pp.multiplyToRef(gp, pp), … [truncated]
+         return YY.K3(this.getAbsoluteMatrix()), QY ? (YY.multiplyToRef(QY.getWorldMatrix(), YY), vY.d.ScalingToRef(QY.KZ.x, QY.KZ.y, QY.KZ.z, bY)) : vY.d.IdentityToRef(bY), YY.invert(), !isNaN(YY.m[0]) && (bY.multiplyAtIndex(0, this._scalingDeterminant), YY.multiplyToRef(bY, YY), … [truncated]
```

#### 318. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2931` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2931) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2931)

```diff
-         const gp = zp.r.Zero();
+         const bY = vY.l.Zero();
```

#### 319. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2941` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2941) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2941)

```diff
-           const gp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
+           const bY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
```

#### 320. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2947)

```diff
-         const op = zp.r.Zero();
+         const QY = vY.l.Zero();
```

#### 321. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2956) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2956)

```diff
-           this._absoluteMatrix.Ix(this._localMatrix);
+           this._absoluteMatrix.K3(this._localMatrix);
```

#### 322. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2967` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2967) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2967)

```diff
-       nZp(pp) {
+       CHY(YY) {
```

#### 323. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2969` → after: `L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2969) · [Before (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2969)

```diff
-         const gp = zp.r.Zero();
+         const bY = vY.l.Zero();
```

#### 324. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2975-L2976` → after: `L2975-L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2975-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2975-L2976) · [Before (L2975-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2975-L2976)

```diff
-         const Zp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
-         op && Zp.multiplyToRef(op.getWorldMatrix(), Zp), zp.r.TransformNormalToRef(pp, Zp, gp), gp.normalize()
+         const lY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
+         QY && lY.multiplyToRef(QY.getWorldMatrix(), lY), vY.l.TransformNormalToRef(YY, lY, bY), bY.normalize()
```

#### 325. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2981` → after: `L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2981) · [Before (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2981)

```diff
-         const gp = zp.r.Zero();
+         const bY = vY.l.Zero();
```

#### 326. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L2994` → after: `L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L2994) · [Before (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L2994)

```diff
-         const gp = zp.d.Identity();
+         const bY = vY.f.Identity();
```

#### 327. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3000` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3000) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3000)

```diff
-         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), op.Ix(this._localRotation);
+         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), QY.K3(this._localRotation);
```

#### 328. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3004` → after: `L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3004) · [Before (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3004)

```diff
-           pp ? Zp.multiplyToRef(pp.getWorldMatrix(), gp) : gp.Ix(Zp), gp.multiplyAtIndex(0, this._scalingDeterminant), gp.multiplyAtIndex(1, this._scalingDeterminant), gp.multiplyAtIndex(2, this._scalingDeterminant), gp.decompose(void 0, op, void 0)
+           YY ? lY.multiplyToRef(YY.getWorldMatrix(), bY) : bY.K3(lY), bY.multiplyAtIndex(0, this._scalingDeterminant), bY.multiplyAtIndex(1, this._scalingDeterminant), bY.multiplyAtIndex(2, this._scalingDeterminant), bY.decompose(void 0, QY, void 0)
```

#### 329. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3010` → after: `L3010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3010) · [Before (L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3010)

```diff
-         const gp = zp.c.Identity();
+         const bY = vY.d.Identity();
```

#### 330. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3020` → after: `L3020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3020) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3020)

```diff
-           pp ? Zp.multiplyToRef(pp.getWorldMatrix(), gp) : gp.Ix(Zp), gp.multiplyAtIndex(0, this._scalingDeterminant), gp.multiplyAtIndex(1, this._scalingDeterminant), gp.multiplyAtIndex(2, this._scalingDeterminant), gp.getRotationMatrixToRef(op)
+           YY ? lY.multiplyToRef(YY.getWorldMatrix(), bY) : bY.K3(lY), bY.multiplyAtIndex(0, this._scalingDeterminant), bY.multiplyAtIndex(1, this._scalingDeterminant), bY.multiplyAtIndex(2, this._scalingDeterminant), bY.getRotationMatrixToRef(QY)
```

#### 331. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3025` → after: `L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3025) · [Before (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3025)

```diff
-         const gp = zp.r.Zero();
+         const bY = vY.l.Zero();
```

#### 332. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3031-L3032` → after: `L3031-L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3031-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3031-L3032) · [Before (L3031-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3031-L3032)

```diff
-         const Zp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
-         op && Zp.multiplyToRef(op.getWorldMatrix(), Zp), zp.r.TransformCoordinatesToRef(pp, Zp, gp)
+         const lY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
+         QY && lY.multiplyToRef(QY.getWorldMatrix(), lY), vY.l.TransformCoordinatesToRef(YY, lY, bY)
```

#### 333. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3036` → after: `L3036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3036) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3036)

```diff
-         const gp = zp.r.Zero();
+         const bY = vY.l.Zero();
```

#### 334. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3042-L3043` → after: `L3042-L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3042-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3042-L3043) · [Before (L3042-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3042-L3043)

```diff
-         const Zp = Gp._TmpMats[0].Ix(this.getAbsoluteMatrix());
-         op && Zp.multiplyToRef(op.getWorldMatrix(), Zp), Zp.invert(), zp.r.TransformCoordinatesToRef(pp, Zp, gp)
+         const lY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
+         QY && lY.multiplyToRef(QY.getWorldMatrix(), lY), lY.invert(), vY.l.TransformCoordinatesToRef(YY, lY, bY)
```

#### 335. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3058-L3059` → after: `L3058-L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3058-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3058-L3059) · [Before (L3058-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3058-L3059)

```diff
-     Gp._TmpVecs = (0, mp.c)(2, zp.r.Zero), Gp._TmpQuat = zp.d.Identity(), Gp._TmpMats = (0, mp.c)(5, zp.c.Identity), (Xp = Gp.prototype).copyAnimationRange ?? (Xp.copyAnimationRange = (0, cp.f)("Bone", "copyAnimationRange"));
-     var wp = gp(42432);
+     tY._TmpVecs = (0, uY.d)(2, vY.l.Zero), tY._TmpQuat = vY.f.Identity(), tY._TmpMats = (0, uY.d)(5, vY.d.Identity), (iY = tY.prototype).copyAnimationRange ?? (iY.copyAnimationRange = (0, WY.e)("Bone", "copyAnimationRange"));
+     var EY = bY(42699);
```

#### 336. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3061-L3065` → after: `L3061-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3061-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3061-L3065) · [Before (L3061-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3061-L3065)

```diff
-     var Hp = gp(42281),
-       Yp = gp(42693),
-       xp = gp(42701),
-       Qp = gp(42697),
-       Ep = gp(42464);
+     var NY = bY(42557),
+       IY = bY(42941),
+       sY = bY(42952),
+       nY = bY(42948),
+       MY = bY(42733);
```

#### 337. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3068-L3069` → after: `L3068-L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3068-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3068-L3069) · [Before (L3068-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3068-L3069)

```diff
-       const gp = (0, jp.p)(0, 1);
-       Ip.c.LerpToRef(op.color1, op.color2, gp, pp.color)
+       const bY = (0, CY.r)(0, 1);
+       pY.f.LerpToRef(QY.color1, QY.color2, bY, YY.color)
```

#### 338. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3077` → after: `L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3077) · [Before (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3077)

```diff
-       pp._properties.currentColorGradient = op._colorGradients[0], pp._properties.currentColorGradient.getColorToRef(pp.color), pp._properties.currentColor1.Ix(pp.color), op._colorGradients.length > 1 ? op._colorGradients[1].getColorToRef(pp._properties.currentColor2) : pp._prope … [truncated]
+       YY._properties.currentColorGradient = QY._colorGradients[0], YY._properties.currentColorGradient.getColorToRef(YY.color), YY._properties.currentColor1.K3(YY.color), QY._colorGradients.length > 1 ? QY._colorGradients[1].getColorToRef(YY._properties.currentColor2) : YY._prope … [truncated]
```

#### 339. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3082-L3083` → after: `L3082-L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3082-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3082-L3083) · [Before (L3082-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3082-L3083)

```diff
-       Zp.g.GetCurrentGradient(op._ratio, gp, ((op, gp, Zp) => {
-         op !== pp._properties.currentColorGradient && (pp._properties.currentColor1.Ix(pp._properties.currentColor2), gp.getColorToRef(pp._properties.currentColor2), pp._properties.currentColorGradient = op), Ip.c.LerpToRef(pp._properties.currentColor1, pp._properties.currentColo … [truncated]
+       lY.k.GetCurrentGradient(QY._ratio, bY, ((QY, bY, lY) => {
+         QY !== YY._properties.currentColorGradient && (YY._properties.currentColor1.K3(YY._properties.currentColor2), bY.getColorToRef(YY._properties.currentColor2), YY._properties.currentColorGradient = QY), pY.f.LerpToRef(YY._properties.currentColor1, YY._properties.currentColo … [truncated]
```

#### 340. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3092-L3093` → after: `L3092-L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3092-L3093) · [Before (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3092-L3093)

```diff
-       Zp.g.GetCurrentGradient(op._ratio, op._angularSpeedGradients, ((op, gp, Zp) => {
-         op !== pp._properties.currentAngularSpeedGradient && (pp._properties.currentAngularSpeed1 = pp._properties.currentAngularSpeed2, pp._properties.currentAngularSpeed2 = gp.getFactor(), pp._properties.currentAngularSpeedGradient = op), pp.angularSpeed = (0, jp.k)(pp._propert … [truncated]
+       lY.k.GetCurrentGradient(QY._ratio, QY._angularSpeedGradients, ((QY, bY, lY) => {
+         QY !== YY._properties.currentAngularSpeedGradient && (YY._properties.currentAngularSpeed1 = YY._properties.currentAngularSpeed2, YY._properties.currentAngularSpeed2 = bY.getFactor(), YY._properties.currentAngularSpeedGradient = QY), YY.angularSpeed = (0, CY.n)(YY._propert … [truncated]
```

#### 341. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3118-L3119` → after: `L3118-L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3118-L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3118-L3119) · [Before (L3118-L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3118-L3119)

```diff
-       Zp.g.GetCurrentGradient(op._ratio, op._velocityGradients, ((op, gp, Zp) => {
-         op !== pp._properties.currentVelocityGradient && (pp._properties.currentVelocity1 = pp._properties.currentVelocity2, pp._properties.currentVelocity2 = gp.getFactor(), pp._properties.currentVelocityGradient = op), pp._properties.directionScale *= (0, jp.k)(pp._properties.c … [truncated]
+       lY.k.GetCurrentGradient(QY._ratio, QY._velocityGradients, ((QY, bY, lY) => {
+         QY !== YY._properties.currentVelocityGradient && (YY._properties.currentVelocity1 = YY._properties.currentVelocity2, YY._properties.currentVelocity2 = bY.getFactor(), YY._properties.currentVelocityGradient = QY), YY._properties.directionScale *= (0, CY.n)(YY._properties.c … [truncated]
```

#### 342. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3124` → after: `L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3124) · [Before (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3124)

```diff
-       Zp.g.GetCurrentGradient(op._ratio, op._limitVelocityGradients, ((gp, Zp, Tp) => {
+       lY.k.GetCurrentGradient(QY._ratio, QY._limitVelocityGradients, ((bY, lY, HY) => {
```

#### 343. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3126` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3126) · [Before (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3126)

```diff
-         const zp = (0, jp.k)(pp._properties.currentLimitVelocity1, pp._properties.currentLimitVelocity2, Tp);
+         const vY = (0, CY.n)(YY._properties.currentLimitVelocity1, YY._properties.currentLimitVelocity2, HY);
```

#### 344. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3144` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3144) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3144)

```diff
-       pp._properties.localPosition ? pp._properties.localPosition.Ix(pp.position) : pp._properties.localPosition = pp.position.clone(), zp.r.TransformCoordinatesToRef(pp._properties.localPosition, op._emitterWorldMatrix, pp.position)
+       YY._properties.localPosition ? YY._properties.localPosition.K3(YY.position) : YY._properties.localPosition = YY.position.clone(), vY.l.TransformCoordinatesToRef(YY._properties.localPosition, QY._emitterWorldMatrix, YY.position)
```

#### 345. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3148` → after: `L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3148) · [Before (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3148)

```diff
-       op.isLocal && pp._properties.localPosition ? (pp._properties.localPosition.addInPlace(pp._properties.scaledDirection), zp.r.TransformCoordinatesToRef(pp._properties.localPosition, op._emitterWorldMatrix, pp.position)) : pp.position.addInPlace(pp._properties.scaledDirection)
+       QY.isLocal && YY._properties.localPosition ? (YY._properties.localPosition.addInPlace(YY._properties.scaledDirection), vY.l.TransformCoordinatesToRef(YY._properties.localPosition, QY._emitterWorldMatrix, YY.position)) : YY.position.addInPlace(YY._properties.scaledDirection)
```

#### 346. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3156` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3156) · [Before (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3156)

```diff
-       Zp.g.GetCurrentGradient(op._ratio, op._dragGradients, ((op, gp, Zp) => {
+       lY.k.GetCurrentGradient(QY._ratio, QY._dragGradients, ((QY, bY, lY) => {
```

#### 347. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3158` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3158) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3158)

```diff
-         const Tp = (0, jp.k)(pp._properties.currentDrag1, pp._properties.currentDrag2, Zp);
+         const HY = (0, CY.n)(YY._properties.currentDrag1, YY._properties.currentDrag2, lY);
```

#### 348. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3164` → after: `L3164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3164) · [Before (L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3164)

```diff
-       pp._properties.randomNoiseCoordinates1 && pp._properties.randomNoiseCoordinates2 ? (pp._properties.randomNoiseCoordinates1.lgp(Math.random(), Math.random(), Math.random()), pp._properties.randomNoiseCoordinates2.lgp(Math.random(), Math.random(), Math.random())) : (pp._prope … [truncated]
+       YY._properties.randomNoiseCoordinates1 && YY._properties.randomNoiseCoordinates2 ? (YY._properties.randomNoiseCoordinates1.TbY(Math.random(), Math.random(), Math.random()), YY._properties.randomNoiseCoordinates2.TbY(Math.random(), Math.random(), Math.random())) : (YY._prope … [truncated]
```

#### 349. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3174-L3176` → after: `L3174-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3174-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3174-L3176) · [Before (L3174-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3174-L3176)

```diff
-           ap = zp.l.Gy[0],
-           Bp = zp.l.Gy[1];
-         ap.lgp((2 * Tp - 1) * op.noiseStrength.x, (2 * Op - 1) * op.noiseStrength.y, (2 * Dp - 1) * op.noiseStrength.z), ap.scaleToRef(op._tempScaledUpdateSpeed, Bp), pp.direction.addInPlace(Bp)
+           VY = vY.h.Rm[0],
+           yY = vY.h.Rm[1];
+         VY.TbY((2 * HY - 1) * QY.noiseStrength.x, (2 * qY - 1) * QY.noiseStrength.y, (2 * BY - 1) * QY.noiseStrength.z), VY.scaleToRef(QY._tempScaledUpdateSpeed, yY), YY.direction.addInPlace(yY)
```

#### 350. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3185` → after: `L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3185) · [Before (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3185)

```diff
-       pp.size = (0, jp.p)(op.minSize, op.maxSize), pp.scale.lgp((0, jp.p)(op.minScaleX, op.maxScaleX), (0, jp.p)(op.minScaleY, op.maxScaleY))
+       YY.size = (0, CY.r)(QY.minSize, QY.maxSize), YY.scale.TbY((0, CY.r)(QY.minScaleX, QY.maxScaleX), (0, CY.r)(QY.minScaleY, QY.maxScaleY))
```

#### 351. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3189` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3189) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3189)

```diff
-       pp._properties.currentSizeGradient = op._sizeGradients[0], pp._properties.currentSize1 = pp._properties.currentSizeGradient.getFactor(), pp.size = pp._properties.currentSize1, op._sizeGradients.length > 1 ? pp._properties.currentSize2 = op._sizeGradients[1].getFactor() : pp … [truncated]
+       YY._properties.currentSizeGradient = QY._sizeGradients[0], YY._properties.currentSize1 = YY._properties.currentSizeGradient.getFactor(), YY.size = YY._properties.currentSize1, QY._sizeGradients.length > 1 ? YY._properties.currentSize2 = QY._sizeGradients[1].getFactor() : YY … [truncated]
```

#### 352. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3194` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3194) · [Before (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3194)

```diff
-       Zp.g.GetCurrentGradient(gp, op._startSizeGradients, ((gp, Zp, Tp) => {
+       lY.k.GetCurrentGradient(bY, QY._startSizeGradients, ((bY, lY, HY) => {
```

#### 353. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3196` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3196) · [Before (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3196)

```diff
-         const zp = (0, jp.k)(op._currentStartSize1, op._currentStartSize2, Tp);
+         const vY = (0, CY.n)(QY._currentStartSize1, QY._currentStartSize2, HY);
```

#### 354. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3202-L3203` → after: `L3202-L3203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3202-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3202-L3203) · [Before (L3202-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3202-L3203)

```diff
-       Zp.g.GetCurrentGradient(op._ratio, op._sizeGradients, ((op, gp, Zp) => {
-         op !== pp._properties.currentSizeGradient && (pp._properties.currentSize1 = pp._properties.currentSize2, pp._properties.currentSize2 = gp.getFactor(), pp._properties.currentSizeGradient = op), pp.size = (0, jp.k)(pp._properties.currentSize1, pp._properties.currentSize2, Z … [truncated]
+       lY.k.GetCurrentGradient(QY._ratio, QY._sizeGradients, ((QY, bY, lY) => {
+         QY !== YY._properties.currentSizeGradient && (YY._properties.currentSize1 = YY._properties.currentSize2, YY._properties.currentSize2 = bY.getFactor(), YY._properties.currentSizeGradient = QY), YY.size = (0, CY.n)(YY._properties.currentSize1, YY._properties.currentSize2, l … [truncated]
```

#### 355. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3208` → after: `L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3208) · [Before (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3208)

```diff
-       pp.remapData = new zp.s(0, 1, 0, 1)
+       YY.remapData = new vY.o(0, 1, 0, 1)
```

#### 356. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3212-L3214` → after: `L3212-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3212-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3212-L3214) · [Before (L3212-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3212-L3214)

```diff
-       op._colorRemapGradients && op._colorRemapGradients.length > 0 && Zp.g.GetCurrentGradient(op._ratio, op._colorRemapGradients, ((op, gp, Zp) => {
-         const Tp = (0, jp.k)(op.factor1, gp.factor1, Zp),
-           zp = (0, jp.k)(op.factor2, gp.factor2, Zp);
+       QY._colorRemapGradients && QY._colorRemapGradients.length > 0 && lY.k.GetCurrentGradient(QY._ratio, QY._colorRemapGradients, ((QY, bY, lY) => {
+         const HY = (0, CY.n)(QY.factor1, bY.factor1, lY),
+           vY = (0, CY.n)(QY.factor2, bY.factor2, lY);
```

#### 357. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3216-L3218` → after: `L3216-L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3216-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3216-L3218) · [Before (L3216-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3216-L3218)

```diff
-       })), op._alphaRemapGradients && op._alphaRemapGradients.length > 0 && Zp.g.GetCurrentGradient(op._ratio, op._alphaRemapGradients, ((op, gp, Zp) => {
-         const Tp = (0, jp.k)(op.factor1, gp.factor1, Zp),
-           zp = (0, jp.k)(op.factor2, gp.factor2, Zp);
+       })), QY._alphaRemapGradients && QY._alphaRemapGradients.length > 0 && lY.k.GetCurrentGradient(QY._ratio, QY._alphaRemapGradients, ((QY, bY, lY) => {
+         const HY = (0, CY.n)(QY.factor1, bY.factor1, lY),
+           vY = (0, CY.n)(QY.factor2, bY.factor2, lY);
```

#### 358. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3224-L3225` → after: `L3224-L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3224-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3224-L3225) · [Before (L3224-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3224-L3225)

```diff
-       const gp = (0, jp.d)(op._actualFrame / op.targetStopDuration);
-       Zp.g.GetCurrentGradient(gp, op._lifeTimeGradients, ((op, Zp) => {
+       const bY = (0, CY.e)(QY._actualFrame / QY.targetStopDuration);
+       lY.k.GetCurrentGradient(bY, QY._lifeTimeGradients, ((QY, lY) => {
```

#### 359. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3231-L3232` → after: `L3231-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3231-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3231-L3232) · [Before (L3231-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3231-L3232)

```diff
-         pp.lifeTime = (0, jp.k)(Op, Dp, ap)
-       })), op._emitPower = (0, jp.p)(op.minEmitPower, op.maxEmitPower)
+         YY.lifeTime = (0, CY.n)(qY, BY, VY)
+       })), QY._emitPower = (0, CY.r)(QY.minEmitPower, QY.maxEmitPower)
```

#### 360. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3236` → after: `L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3236) · [Before (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3236)

```diff
-       pp.lifeTime = (0, jp.p)(op.minLifeTime, op.maxLifeTime), op._emitPower = (0, jp.p)(op.minEmitPower, op.maxEmitPower)
+       YY.lifeTime = (0, CY.r)(QY.minLifeTime, QY.maxLifeTime), QY._emitPower = (0, CY.r)(QY.minEmitPower, QY.maxEmitPower)
```

#### 361. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3240` → after: `L3240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3240) · [Before (L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3240)

```diff
-       0 === op._emitPower ? (pp._properties.initialDirection ? pp._properties.initialDirection.Ix(pp.direction) : pp._properties.initialDirection = pp.direction.clone(), pp.direction.set(0, 0, 0)) : (pp._properties.initialDirection = null, pp.direction.scaleInPlace(op._emitPower) … [truncated]
+       0 === QY._emitPower ? (YY._properties.initialDirection ? YY._properties.initialDirection.K3(YY.direction) : YY._properties.initialDirection = YY.direction.clone(), YY.direction.set(0, 0, 0)) : (YY._properties.initialDirection = null, YY.direction.scaleInPlace(QY._emitPower) … [truncated]
```

#### 362. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3244` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3244) · [Before (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3244)

```diff
-       pp.angularSpeed = (0, jp.p)(op.minAngularSpeed, op.maxAngularSpeed), pp.angle = (0, jp.p)(op.minInitialRotation, op.maxInitialRotation)
+       YY.angularSpeed = (0, CY.r)(QY.minAngularSpeed, QY.maxAngularSpeed), YY.angle = (0, CY.r)(QY.minInitialRotation, QY.maxInitialRotation)
```

#### 363. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3248` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3248) · [Before (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3248)

```diff
-       pp._properties.currentAngularSpeedGradient = op._angularSpeedGradients[0], pp.angularSpeed = pp._properties.currentAngularSpeedGradient.getFactor(), pp._properties.currentAngularSpeed1 = pp.angularSpeed, op._angularSpeedGradients.length > 1 ? pp._properties.currentAngularSp … [truncated]
+       YY._properties.currentAngularSpeedGradient = QY._angularSpeedGradients[0], YY.angularSpeed = YY._properties.currentAngularSpeedGradient.getFactor(), YY._properties.currentAngularSpeed1 = YY.angularSpeed, QY._angularSpeedGradients.length > 1 ? YY._properties.currentAngularSp … [truncated]
```

#### 364. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3266` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3266) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3266)

```diff
-     var mo = gp(42734);
+     var gQ = bY(42984);
```

#### 365. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3272` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3272) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3272)

```diff
-         this._startDirectionFunction !== pp && (this._startDirectionFunction = pp, this._directionCreation.process = pp ? go : oo)
+         this._startDirectionFunction !== YY && (this._startDirectionFunction = YY, this._directionCreation.process = YY ? QQ : YQ)
```

#### 366. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3278) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3278)

```diff
-         this._startPositionFunction !== pp && (this._startPositionFunction = pp, this._positionCreation.process = pp ? Bo : ao)
+         this._startPositionFunction !== YY && (this._startPositionFunction = YY, this._positionCreation.process = YY ? VQ : BQ)
```

#### 367. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3281` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3281) · [Before (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3281)

```diff
-         this._onDisposeObserver && this.NK.remove(this._onDisposeObserver), this._onDisposeObserver = this.NK.add(pp)
+         this._onDisposeObserver && this.h_.remove(this._onDisposeObserver), this._onDisposeObserver = this.h_.add(YY)
```

#### 368. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3381` → after: `L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3381) · [Before (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3381)

```diff
-         Pp || (Pp = !0, np(wp.f, Gp)), (0, Hp.c)(), super(pp), this._emitterInverseWorldMatrix = zp.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new zp.r, this.NK = new Tp.d, this.onStoppedObservable = new  … [truncated]
+         UY || (UY = !0, zY(EY.i, tY)), (0, NY.d)(), super(YY), this._emitterInverseWorldMatrix = vY.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new vY.l, this.h_ = new HY.d, this.onStoppedObservable = new  … [truncated]
```

#### 369. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3387` → after: `L3387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3387) · [Before (L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3387)

```diff
-         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = op, this._epsilon = Dp, gp && "Scene" !== gp.getClassName() ? (this._engine = gp, this.defaultProjectionMatrix = zp.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = gp || ap. … [truncated]
+         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = QY, this._epsilon = BY, bY && "Scene" !== bY.getClassName() ? (this._engine = bY, this.defaultProjectionMatrix = vY.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = bY || VY. … [truncated]
```

#### 370. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3475` → after: `L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3475) · [Before (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3475)

```diff
-         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Ao : this._lifeTimeCreation.process = yo
+         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = LQ : this._lifeTimeCreation.process = mQ
```

#### 371. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3579` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3579) · [Before (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3579)

```diff
-           op = Ip.h.Color3[0];
+           QY = pY.m.Color3[0];
```

#### 372. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3582-L3583` → after: `L3582-L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3582-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3582-L3583) · [Before (L3582-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3582-L3583)

```diff
-           Zp.g.GetCurrentGradient(Tp, this._rampGradients, ((Zp, Tp, zp) => {
-             Ip.b.LerpToRef(Zp.color, Tp.color, zp, op), pp[4 * gp] = 255 * op.r, pp[4 * gp + 1] = 255 * op.g, pp[4 * gp + 2] = 255 * op.b, pp[4 * gp + 3] = 255
+           lY.k.GetCurrentGradient(HY, this._rampGradients, ((lY, HY, vY) => {
+             pY.d.LerpToRef(lY.color, HY.color, vY, QY), YY[4 * bY] = 255 * QY.r, YY[4 * bY + 1] = 255 * QY.g, YY[4 * bY + 2] = 255 * QY.b, YY[4 * bY + 3] = 255
```

#### 373. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3586` → after: `L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3586) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3586)

```diff
-         this._rampGradientsTexture = Dp.c.CreateRGBATexture(pp, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
+         this._rampGradientsTexture = BY.e.CreateRGBATexture(YY, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
```

#### 374. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3599` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3599) · [Before (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3599)

```diff
-         const gp = new Zp.d(pp, op);
+         const bY = new lY.e(YY, QY);
```

#### 375. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3643` → after: `L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3643) · [Before (L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3643)

```diff
-         this._vertexData = new Float32Array(this._capacity * op), this._vertexBuffer = new Op.d(pp, this._vertexData, !0, op);
+         this._vertexData = new Float32Array(this._capacity * QY), this._vertexBuffer = new qY.c(YY, this._vertexData, !0, QY);
```

#### 376. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3645-L3648` → after: `L3645-L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3645-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3645-L3648) · [Before (L3645-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3645-L3648)

```diff
-         const Zp = this._vertexBuffer.createVertexBuffer(Op.i.PositionKind, gp, 3, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[Op.i.PositionKind] = Zp, gp += 3;
-         const Tp = this._vertexBuffer.createVertexBuffer(Op.i.ColorKind, gp, 4, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[Op.i.ColorKind] = Tp, gp += 4;
+         const lY = this._vertexBuffer.createVertexBuffer(qY.l.PositionKind, bY, 3, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[qY.l.PositionKind] = lY, bY += 3;
+         const HY = this._vertexBuffer.createVertexBuffer(qY.l.ColorKind, bY, 4, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[qY.l.ColorKind] = HY, bY += 4;
```

#### 377. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3667` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3667) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3667)

```diff
-           this._spriteBuffer = new Op.d(pp, op, !1, 2), ap = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
+           this._spriteBuffer = new qY.c(YY, QY, !1, 2), VY = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
```

#### 378. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3718` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3718) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3718)

```diff
-         const Op = zp.l.Gy[0].Ix(this._scene?.floatingOriginOffset || zp.r.ZeroReadOnly);
+         const qY = vY.h.Rm[0].K3(this._scene?.floatingOriginOffset || vY.l.ZeroReadOnly);
```

#### 379. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3722` → after: `L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3722) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3722)

```diff
-           this.isLocal && (zp.r.TransformNormalToRef(pp, this._emitterWorldMatrix, zp.l.Gy[0]), pp = zp.l.Gy[0]), 0 === pp.x && 0 === pp.z && (pp.x = .001), this._vertexData[Tp++] = pp.x, this._vertexData[Tp++] = pp.y, this._vertexData[Tp++] = pp.z
+           this.isLocal && (vY.l.TransformNormalToRef(YY, this._emitterWorldMatrix, vY.h.Rm[0]), YY = vY.h.Rm[0]), 0 === YY.x && 0 === YY.z && (YY.x = .001), this._vertexData[HY++] = YY.x, this._vertexData[HY++] = YY.y, this._vertexData[HY++] = YY.z
```

#### 380. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3725` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3725) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3725)

```diff
-           this.isLocal && (zp.r.TransformNormalToRef(pp, this._emitterWorldMatrix, zp.l.Gy[0]), pp = zp.l.Gy[0]), 0 === pp.x && 0 === pp.z && (pp.x = .001), this._vertexData[Tp++] = pp.x, this._vertexData[Tp++] = pp.y, this._vertexData[Tp++] = pp.z
+           this.isLocal && (vY.l.TransformNormalToRef(YY, this._emitterWorldMatrix, vY.h.Rm[0]), YY = vY.h.Rm[0]), 0 === YY.x && 0 === YY.z && (YY.x = .001), this._vertexData[HY++] = YY.x, this._vertexData[HY++] = YY.y, this._vertexData[HY++] = YY.z
```

#### 381. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3745` → after: `L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3745) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3745)

```diff
-           this._emitterWorldMatrix = zp.c.Translation(pp.x, pp.y, pp.z)
+           this._emitterWorldMatrix = vY.d.Translation(YY.x, YY.y, YY.z)
```

#### 382. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3753` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3753) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3753)

```diff
-         const Zp = [Op.i.PositionKind, Op.i.ColorKind, "angle", "offset", "size"];
+         const lY = [qY.l.PositionKind, qY.l.ColorKind, "angle", "offset", "size"];
```

#### 383. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3761` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3761) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3761)

```diff
-         return (0, xp.c)(Zp), pp && Zp.push("particlesInfos"), op && Zp.push("logarithmicDepthConstant"), gp && (Zp.push("vFogInfos"), Zp.push("vFogColor")), Zp
+         return (0, sY.e)(lY), YY && lY.push("particlesInfos"), QY && lY.push("logarithmicDepthConstant"), bY && (lY.push("vFogInfos"), lY.push("vFogColor")), lY
```

#### 384. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3765)

```diff
-         if (this._scene && ((0, xp.l)(this, this._scene, pp), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && pp.push("#define FOG")), this._isAnimationSheetEnabled && pp.push("#define ANIMATESHEET"), this.useLogarithmicDepth && pp.push("#define LOGARITHMI … [truncated]
+         if (this._scene && ((0, sY.j)(this, this._scene, YY), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && YY.push("#define FOG")), this._isAnimationSheetEnabled && YY.push("#define ANIMATESHEET"), this.useLogarithmicDepth && YY.push("#define LOGARITHMI … [truncated]
```

#### 385. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3779) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3779)

```diff
-         op.push(...Wo._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), pp.push(...Wo._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
+         QY.push(...zQ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), YY.push(...zQ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
```

#### 386. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3788-L3789` → after: `L3788-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3788-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3788-L3789) · [Before (L3788-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3788-L3789)

```diff
-           Op = mo.d._PrepareStringDefines(zp, Zp),
-           Dp = Op ? mo.d.GetConfiguration(zp) : void 0;
+           qY = gQ.e._PrepareStringDefines(vY, lY),
+           BY = qY ? gQ.e.GetConfiguration(vY) : void 0;
```

#### 387. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3821` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3821) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3821)

```diff
-           gp = mo.d.GetConfiguration(op);
+           bY = gQ.e.GetConfiguration(QY);
```

#### 388. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3827)

```diff
-           const op = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || zp.r.ZeroReadOnly, zp.l.Gy[0]);
+           const QY = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || vY.l.ZeroReadOnly, vY.h.Rm[0]);
```

#### 389. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3872-L3873` → after: `L3872-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3872-L3873) · [Before (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3872-L3873)

```diff
-           Zp.g.GetCurrentGradient(op, this._emitRateGradients, ((op, gp, Zp) => {
-             op !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = gp.getFactor(), this._currentEmitRateGradient = op), pp = (0, jp.k)(this._currentEmitRate1, this._currentEmitRate2, Zp)
+           lY.k.GetCurrentGradient(QY, this._emitRateGradients, ((QY, bY, lY) => {
+             QY !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = bY.getFactor(), this._currentEmitRateGradient = QY), YY = (0, CY.n)(this._currentEmitRate1, this._currentEmitRate2, lY)
```

#### 390. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3885` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3885) · [Before (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3885)

```diff
-         this._engine.isWebGPU && !Wo.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([gp.e(386).then((() => gp(67788))), gp.e(381).then((() => gp(67790)))])) : await Promise.all([gp.e(376).then((() => gp(67796))), Promise.all([gp.e(371), gp.e(708)]).then((() => gp(67800) … [truncated]
+         this._engine.isWebGPU && !zQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([bY.e(386).then((() => bY(68216))), bY.e(381).then((() => bY(68220)))])) : await Promise.all([bY.e(376).then((() => bY(68228))), Promise.all([bY.e(371), bY.e(708)]).then((() => bY(68231) … [truncated]
```

#### 391. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3916` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3916) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3916)

```diff
-         this._scene && ((0, xp.f)(gp, this, this._scene), this.applyFog && (0, Qp.l)(this._scene, void 0, gp)), Dp.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Tp.invertToRef(zp.l.Matrix[0]), gp.setMatrix("invView", zp.l.Matrix[0])), gp._multiTarget && this._bindGeometryRenderin … [truncated]
+         this._scene && ((0, sY.f)(bY, this, this._scene), this.applyFog && (0, nY.h)(this._scene, void 0, bY)), BY.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (HY.invertToRef(vY.h.Matrix[0]), bY.setMatrix("invView", vY.h.Matrix[0])), bY._multiTarget && this._bindGeometryRenderin … [truncated]
```

#### 392. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3919` → after: `L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3919) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3919)

```diff
-           mo.d._BindAttachmentsForEffect(Zp, gp) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(gp), this._useInstancing ? this._scene?.forceWireframe ? Zp.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._cap … [truncated]
+           gQ.e._BindAttachmentsForEffect(lY, bY) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(bY), this._useInstancing ? this._scene?.forceWireframe ? lY.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._cap … [truncated]
```

#### 393. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3921) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3921)

```diff
-           mo.d._RestoreAttachments(Zp)
+           gQ.e._RestoreAttachments(lY)
```

#### 394. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3937-L3938` → after: `L3937-L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3937-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3937-L3938) · [Before (L3937-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3937-L3938)

```diff
-           const pp = this._scene.gJ.indexOf(this);
-           pp > -1 && this._scene.gJ.splice(pp, 1), this._scene._activeParticleSystems.dispose()
+           const YY = this._scene.mw.indexOf(this);
+           YY > -1 && this._scene.mw.splice(YY, 1), this._scene._activeParticleSystems.dispose()
```

#### 395. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3940` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3940) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3940)

```diff
-         this.NK.notifyObservers(this), this.NK.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         this.h_.notifyObservers(this), this.h_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
```

#### 396. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3944` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3944) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3944)

```diff
-     var co, Go = gp(42347);
+     var iQ, uQ = bY(42601);
```

#### 397. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3951-L3952` → after: `L3951-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3951-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3951-L3952) · [Before (L3951-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3951-L3952)

```diff
-           const op = (0, Go.e)("BABYLON.AbstractMesh");
-           pp.emitter = new op("SubemitterSystemEmitter", pp.rK()), pp._disposeEmitterOnDispose = !0
+           const QY = (0, uQ.d)("BABYLON.AbstractMesh");
+           YY.emitter = new QY("SubemitterSystemEmitter", YY.F_()), YY._disposeEmitterOnDispose = !0
```

#### 398. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3958` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3958) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3958)

```diff
-           if (pp instanceof zp.r) pp = pp.clone();
+           if (YY instanceof vY.l) YY = YY.clone();
```

#### 399. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3960` → after: `L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3960) · [Before (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3960)

```diff
-             pp = new((0, Go.e)("BABYLON.Mesh"))("", pp.rK()), pp.isVisible = !1
+             YY = new((0, uQ.d)("BABYLON.Mesh"))("", YY.F_()), YY.isVisible = !1
```

#### 400. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3962` → after: `L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3962) · [Before (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3962)

```diff
-         } else pp = new zp.r;
+         } else YY = new vY.l;
```

#### 401. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3972` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3972) · [Before (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3972)

```diff
-         throw (0, cp.h)("ParseParticle")
+         throw (0, WY.g)("ParseParticle")
```

#### 402. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3983-L3984` → after: `L3983-L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3983-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3983-L3984) · [Before (L3983-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3983-L3984)

```diff
-     var Po = gp(42199),
-       Ho = gp(42378);
+     var WQ = bY(42493),
+       tQ = bY(42642);
```

#### 403. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3991` → after: `L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3991) · [Before (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3991)

```diff
-         const Tp = zp.l.Gy[0];
+         const HY = vY.h.Rm[0];
```

#### 404. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3995` → after: `L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3995) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3995)

```diff
-           const pp = zp.l.Gy[1];
+           const YY = vY.h.Rm[1];
```

#### 405. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L3998` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L3998) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L3998)

```diff
-         Zp ? op.Ix(Tp) : zp.r.TransformNormalToRef(Tp, pp, op)
+         lY ? QY.K3(HY) : vY.l.TransformNormalToRef(HY, YY, QY)
```

#### 406. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4001-L4002` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4001-L4002) · [Before (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4001-L4002)

```diff
-         const Tp = zp.l.Gy[0];
-         this.particlePositionGenerator && this.particlePositionGenerator !== uo ? this.particlePositionGenerator(-1, gp, Tp) : Tp.set(0, 0, 0), Zp ? op.Ix(Tp) : zp.r.TransformCoordinatesToRef(Tp, pp, op)
+         const HY = vY.h.Rm[0];
+         this.particlePositionGenerator && this.particlePositionGenerator !== EQ ? this.particlePositionGenerator(-1, bY, HY) : HY.set(0, 0, 0), lY ? QY.K3(HY) : vY.l.TransformCoordinatesToRef(HY, YY, QY)
```

#### 407. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4006` → after: `L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4006) · [Before (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4006)

```diff
-         return bp.b.DeepCopy(this, pp), pp
+         return fY.e.DeepCopy(this, YY), YY
```

#### 408. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4024-L4026` → after: `L4024-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4024-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4024-L4026) · [Before (L4024-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4024-L4026)

```diff
-     const xo = zp.r.Zero(),
-       Qo = zp.r.Zero(),
-       Eo = zp.r.Zero();
+     const NQ = vY.l.Zero(),
+       IQ = vY.l.Zero(),
+       sQ = vY.l.Zero();
```

#### 409. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4029` → after: `L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4029) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4029)

```diff
-         this.strength = 0, this.position = zp.r.Zero()
+         this.strength = 0, this.position = vY.l.Zero()
```

#### 410. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4038` → after: `L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4038) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4038)

```diff
-           position: this.position.Dgp(),
+           position: this.position.nbY(),
```

#### 411. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4068` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4068) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4068)

```diff
-             const op = this.rK()?.getTransformMatrix();
+             const QY = this.F_()?.getTransformMatrix();
```

#### 412. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4140-L4141` → after: `L4140-L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4140-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4140-L4141) · [Before (L4140-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4140-L4141)

```diff
-         Tp = gp instanceof Po.d ? null : gp;
-         const Op = (0, Go.e)("BABYLON.Texture");
+         HY = bY instanceof WQ.e ? null : bY;
+         const qY = (0, uQ.d)("BABYLON.Texture");
```

#### 413. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4151` → after: `L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4151) · [Before (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4151)

```diff
-         if (pp.emitterId || 0 === pp.emitterId || void 0 !== pp.emitter ? (pp.emitterId || 0 === pp.emitterId) && Tp ? (op.emitter = Tp.getLastMeshById(pp.emitterId), op.emitter || (op.emitter = zp.r.Zero())) : op.emitter = zp.r.FromArray(pp.emitter) : op.emitter = zp.r.Zero(), o … [truncated]
+         if (YY.emitterId || 0 === YY.emitterId || void 0 !== YY.emitter ? (YY.emitterId || 0 === YY.emitterId) && HY ? (QY.emitter = HY.getLastMeshById(YY.emitterId), QY.emitter || (QY.emitter = vY.l.Zero())) : QY.emitter = vY.l.FromArray(YY.emitter) : QY.emitter = vY.l.Zero(), Q … [truncated]
```

#### 414. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4154` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4154) · [Before (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4154)

```diff
-               Tp = (0, Go.e)("BABYLON.Animation");
+               HY = (0, uQ.d)("BABYLON.Animation");
```

#### 415. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4159-L4160` → after: `L4159-L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4159-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4159-L4160) · [Before (L4159-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4159-L4160)

```diff
-         if (pp.autoAnimate && Tp && Tp.beginAnimation(op, pp.autoAnimateFrom, pp.autoAnimateTo, pp.autoAnimateLoop, pp.autoAnimateSpeed || 1), op.startDelay = 0 | pp.startDelay, op.minAngularSpeed = pp.minAngularSpeed, op.maxAngularSpeed = pp.maxAngularSpeed, op.minSize = pp.minS … [truncated]
-           for (const zp of pp.colorGradients) op.addColorGradient(zp.gradient, Ip.c.FromArray(zp.color1), zp.color2 ? Ip.c.FromArray(zp.color2) : void 0);
+         if (YY.autoAnimate && HY && HY.beginAnimation(QY, YY.autoAnimateFrom, YY.autoAnimateTo, YY.autoAnimateLoop, YY.autoAnimateSpeed || 1), QY.startDelay = 0 | YY.startDelay, QY.minAngularSpeed = YY.minAngularSpeed, QY.maxAngularSpeed = YY.maxAngularSpeed, QY.minSize = YY.minS … [truncated]
+           for (const vY of YY.colorGradients) QY.addColorGradient(vY.gradient, pY.f.FromArray(vY.color1), vY.color2 ? pY.f.FromArray(vY.color2) : void 0);
```

#### 416. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4162` → after: `L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4162) · [Before (L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4162)

```diff
-           for (const gp of pp.rampGradients) op.addRampGradient(gp.gradient, Ip.b.FromArray(gp.color));
+           for (const bY of YY.rampGradients) QY.addRampGradient(bY.gradient, pY.d.FromArray(bY.color));
```

#### 417. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4188) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4188)

```diff
-           const gp = (0, Go.e)("BABYLON.ProceduralTexture");
+           const bY = (0, uQ.d)("BABYLON.ProceduralTexture");
```

#### 418. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4238` → after: `L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4238) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4238)

```diff
-         if (op instanceof Po.d ? Dp = op : (ap = op, Dp = ap.kU()), pp.customShader && (0, cp.c)(Dp.createEffectForParticles)) {
+         if (QY instanceof WQ.e ? BY = QY : (VY = QY, BY = VY.GK()), YY.customShader && (0, WY.c)(BY.createEffectForParticles)) {
```

#### 419. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4255` → after: `L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4255) · [Before (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4255)

```diff
-             pp.position = zp.r.FromArray(Ip.position), pp.strength = Ip.strength, bp.addAttractor(pp)
+             YY.position = vY.l.FromArray(pY.position), YY.strength = pY.strength, fY.addAttractor(YY)
```

#### 420. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4257` → after: `L4257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4257) · [Before (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4257)

```diff
-         return eo._Parse(pp, bp, op, gp), pp.textureMask && (bp.textureMask = Ip.c.FromArray(pp.textureMask)), pp.worldOffset && (bp.worldOffset = zp.r.FromArray(pp.worldOffset)), pp.preventAutoStart && (bp.preventAutoStart = pp.preventAutoStart), pp.metadata && (bp.metadata = pp … [truncated]
+         return aQ._Parse(YY, fY, QY, bY), YY.textureMask && (fY.textureMask = pY.f.FromArray(YY.textureMask)), YY.worldOffset && (fY.worldOffset = vY.l.FromArray(YY.worldOffset)), YY.preventAutoStart && (fY.preventAutoStart = YY.preventAutoStart), YY.metadata && (fY.metadata = YY … [truncated]
```

#### 421. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4262` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4262) · [Before (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4262)

```diff
-         if (eo._Serialize(op, this, pp), op.textureMask = this.textureMask.Dgp(), op.customShader = this.customShader, op.preventAutoStart = this.preventAutoStart, op.worldOffset = this.worldOffset.Dgp(), this.metadata && (op.metadata = this.metadata), this.subEmitters) {
+         if (aQ._Serialize(QY, this, YY), QY.textureMask = this.textureMask.nbY(), QY.customShader = this.customShader, QY.preventAutoStart = this.preventAutoStart, QY.worldOffset = this.worldOffset.nbY(), this.metadata && (QY.metadata = this.metadata), this.subEmitters) {
```

#### 422. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4282)

```diff
-           pp.emitter = gp.Dgp()
+           YY.emitter = bY.nbY()
```

#### 423. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4292` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4292) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4292)

```diff
-           } pp.isLocal = op.isLocal, Ho.d.AppendSerializedAnimations(op, pp), pp.beginAnimationOnStart = op.beginAnimationOnStart, pp.beginAnimationFrom = op.beginAnimationFrom, pp.beginAnimationTo = op.beginAnimationTo, pp.beginAnimationLoop = op.beginAnimationLoop, pp.startDela … [truncated]
+           } YY.isLocal = QY.isLocal, tQ.e.AppendSerializedAnimations(QY, YY), YY.beginAnimationOnStart = QY.beginAnimationOnStart, YY.beginAnimationFrom = QY.beginAnimationFrom, YY.beginAnimationTo = QY.beginAnimationTo, YY.beginAnimationLoop = QY.beginAnimationLoop, YY.startDela … [truncated]
```

#### 424. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4299` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4299) · [Before (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4299)

```diff
-               color1: op.color1.Dgp()
+               color1: QY.color1.nbY()
```

#### 425. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4301` → after: `L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4301) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4301)

```diff
-             op.color2 ? gp.color2 = op.color2.Dgp() : gp.color2 = op.color1.Dgp(), pp.colorGradients.push(gp)
+             QY.color2 ? bY.color2 = QY.color2.nbY() : bY.color2 = QY.color1.nbY(), YY.colorGradients.push(bY)
```

#### 426. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4310` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4310) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4310)

```diff
-               color: op.color.Dgp()
+               color: QY.color.nbY()
```

#### 427. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4440` → after: `L4440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4440) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4440)

```diff
-           Zp[0] ? Zp[0].effect = op : this.setCustomEffect(op, 0)
+           lY[0] ? lY[0].effect = QY : this.setCustomEffect(QY, 0)
```

#### 428. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4453` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4453) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4453)

```diff
-   65267: (pp, op, gp) => {
+   65565: (YY, QY, bY) => {
```

#### 429. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4458-L4461` → after: `L4458-L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4458-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4458-L4459) · [Before (L4458-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4458-L4461)

```diff
-     var Zp = gp(42356),
-       Tp = gp(42358),
-       zp = gp(42378),
-       Op = gp(42747),
+     var lY = bY(42610),
+       HY = bY(42618),
```

#### 430. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4463-L4472` → after: `L4461-L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4461-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4461-L4472) · [Before (L4463-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4463-L4472)

```diff
-       ap = gp(42711),
-       Bp = gp(65239),
-       Ip = gp(44516),
-       lp = gp(42425),
-       bp = gp(42347),
-       jp = gp(42725),
-       qp = gp(42714),
-       Cp = gp(42701),
-       ip = gp(42697);
-     class Up extends Dp.b {
+       qY = bY(42996),
+       BY = bY(42898),
+       VY = bY(42961),
+       yY = bY(65536),
+       pY = bY(44764),
+       ZY = bY(42690),
+       fY = bY(42601),
+       CY = bY(42981),
+       oY = bY(42963),
+       FY = bY(42952),
+       xY = bY(42948);
+     class KY extends BY.c {
```

#### 431. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4480` → after: `L4480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4480) · [Before (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4480)

```diff
-         case Bp.d.TEXTURETYPE_HALF_FLOAT:
+         case yY.e.TEXTURETYPE_HALF_FLOAT:
```

#### 432. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4482)

```diff
-         case Bp.d.TEXTURETYPE_FLOAT:
+         case yY.e.TEXTURETYPE_FLOAT:
```

#### 433. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4490` → after: `L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4490) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4490)

```diff
-       let op, Dp, Bp, bp, dp, Vp, vp, Sp, Rp, Fp, Ap, yp, sp, Jp, Lp, kp = ap.d,
+       let QY, BY, yY, fY, DY, GY, AY, LY, mY, PY, rY, jY, cY, hY, wY, dY = VY.b,
```

#### 434. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4523` → after: `L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4523) · [Before (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4523)

```diff
-           super(pp, op, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Zp.n)(this, Mp, 1), this.turbidity = ((0, Zp.n)(this, np), (0, Zp.n)(this, Xp, 10)), this.rayleigh = ((0, Zp.n)(this, mp), (0, Zp.n)(this, Wp, 2)), this.mieCoeff … [truncated]
+           super(YY, QY, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, lY.l)(this, gY, 1), this.turbidity = ((0, lY.l)(this, zY), (0, lY.l)(this, iY, 10)), this.rayleigh = ((0, lY.l)(this, uY), (0, lY.l)(this, OY, 2)), this.mieCoeff … [truncated]
```

#### 435. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4539` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4539) · [Before (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4539)

```diff
-             zp = this.rK();
+             vY = this.F_();
```

#### 436. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4541` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4541) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4541)

```diff
-           if ((0, ip.Z)(op, zp, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Tp, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, ip.N)(op, Tp, !0, !1), Tp.IMAGEPROCESSINGPOSTPROCESS !== zp.imageProcessingConfiguration.applyByPostProcess && Tp.mark … [truncated]
+           if ((0, xY.$)(QY, vY, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, HY, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, xY.P)(QY, HY, !0, !1), HY.IMAGEPROCESSINGPOSTPROCESS !== vY.imageProcessingConfiguration.applyByPostProcess && HY.mark … [truncated]
```

#### 437. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4543` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4543) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4543)

```diff
-             const op = new qp.b;
+             const QY = new oY.e;
```

#### 438. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4545-L4546` → after: `L4545-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4545-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4545-L4546) · [Before (L4545-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4545-L4546)

```diff
-             const Zp = [Ip.f.PositionKind];
-             Tp.VERTEXCOLOR && Zp.push(Ip.f.ColorKind);
+             const lY = [pY.g.PositionKind];
+             HY.VERTEXCOLOR && lY.push(pY.g.ColorKind);
```

#### 439. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4549) · [Before (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4549)

```diff
-             (0, Cp.c)(Dp);
+             (0, FY.e)(BY);
```

#### 440. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4551` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4551) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4551)

```diff
-             gp.setEffect(zp.kU().createEffect(Op, {
+             bY.setEffect(vY.GK().createEffect(qY, {
```

#### 441. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4562)

```diff
-             }, zp.kU()), Tp, this._materialContext)
+             }, vY.GK()), HY, this._materialContext)
```

#### 442. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4567` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4567) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4567)

```diff
-           const Zp = this.rK(),
+           const lY = this.F_(),
```

#### 443. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4572` → after: `L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4572) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4572)

```diff
-           this._activeEffect = zp, this.bindOnlyWorldMatrix(pp), this._activeEffect.setMatrix("viewProjection", Zp.getTransformMatrix()), this._mustRebind(Zp, zp, gp) && ((0, Cp.f)(zp, this, Zp), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
+           this._activeEffect = vY, this.bindOnlyWorldMatrix(YY), this._activeEffect.setMatrix("viewProjection", lY.getTransformMatrix()), this._mustRebind(lY, vY, bY) && ((0, FY.f)(vY, this, lY), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
```

#### 444. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4576` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4576) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4576)

```diff
-             this._cameraPosition.x = pp.m[12], this._cameraPosition.y = pp.m[13], this._cameraPosition.z = pp.m[14], this._activeEffect.setVector3("cameraPosition", Op.h.Gy[0].Ix(this._cameraPosition).Ngp(Zp.floatingOriginOffset))
+             this._cameraPosition.x = YY.m[12], this._cameraPosition.y = YY.m[13], this._cameraPosition.z = YY.m[14], this._activeEffect.setVector3("cameraPosition", qY.k.Rm[0].K3(this._cameraPosition).ilY(lY.floatingOriginOffset))
```

#### 445. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4579` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4579) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4579)

```diff
-             const pp = Zp.kU()._currentRenderTarget;
+             const YY = lY.GK()._currentRenderTarget;
```

#### 446. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4585` → after: `L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4585) · [Before (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4585)

```diff
-             this.sunPosition.x = this.distance * Math.cos(op) * Math.cos(pp), this.sunPosition.y = this.distance * Math.sin(-pp), this.sunPosition.z = this.distance * Math.sin(op) * Math.cos(pp), Op.d.FromUnitVectorsToRef(Op.j.UpReadOnly, this.up, this._skyOrientation), this.sunP … [truncated]
+             this.sunPosition.x = this.distance * Math.cos(QY) * Math.cos(YY), this.sunPosition.y = this.distance * Math.sin(-YY), this.sunPosition.z = this.distance * Math.sin(QY) * Math.cos(YY), qY.i.FromUnitVectorsToRef(qY.l.UpReadOnly, this.up, this._skyOrientation), this.sunP … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4596` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4596) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4596)

```diff
-           return zp.d.Clone((() => new pp(op, this.rK())), this)
+           return vY.e.Clone((() => new YY(QY, this.F_())), this)
```

#### 448. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4606` → after: `L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4606) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4606)

```diff
-           return zp.d.Parse((() => new pp(op.name, gp)), op, gp, Zp)
+           return vY.e.Parse((() => new YY(QY.name, bY)), QY, bY, lY)
```

#### 449. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4610` → after: `L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4610) · [Before (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4610)

```diff
-         op = [(0, Tp.J)()], Dp = [(0, Tp.J)()], Bp = [(0, Tp.J)()], bp = [(0, Tp.J)()], dp = [(0, Tp.J)()], Vp = [(0, Tp.J)()], vp = [(0, Tp.J)()], Sp = [(0, Tp.J)()], Rp = [(0, Tp.I)()], Fp = [(0, Tp.J)()], Ap = [(0, Tp.I)()], yp = [(0, Tp.I)()], sp = [(0, Tp.J)()], Jp = [(0, Tp … [truncated]
+         QY = [(0, HY.F)()], BY = [(0, HY.F)()], yY = [(0, HY.F)()], fY = [(0, HY.F)()], DY = [(0, HY.F)()], GY = [(0, HY.F)()], AY = [(0, HY.F)()], LY = [(0, HY.F)()], mY = [(0, HY.C)()], PY = [(0, HY.F)()], rY = [(0, HY.C)()], jY = [(0, HY.C)()], cY = [(0, HY.F)()], hY = [(0, HY … [truncated]
```

#### 450. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4623` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4623) · [Before (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4623)

```diff
-         }, Mp, np), (0, Zp.j)(null, null, Dp, {
+         }, gY, zY), (0, lY.k)(null, null, BY, {
```

#### 451. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4636` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4636) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4636)

```diff
-         }, Xp, mp), (0, Zp.j)(null, null, Bp, {
+         }, iY, uY), (0, lY.k)(null, null, yY, {
```

#### 452. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4649` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4649) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4649)

```diff
-         }, Wp, cp), (0, Zp.j)(null, null, bp, {
+         }, OY, WY), (0, lY.k)(null, null, fY, {
```

#### 453. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4662` → after: `L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4662) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4662)

```diff
-         }, Gp, wp), (0, Zp.j)(null, null, dp, {
+         }, tY, EY), (0, lY.k)(null, null, DY, {
```

#### 454. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4675` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4675) · [Before (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4675)

```diff
-         }, Pp, Hp), (0, Zp.j)(null, null, Vp, {
+         }, UY, NY), (0, lY.k)(null, null, GY, {
```

#### 455. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4688` → after: `L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4688) · [Before (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4688)

```diff
-         }, Yp, xp), (0, Zp.j)(null, null, vp, {
+         }, IY, sY), (0, lY.k)(null, null, AY, {
```

#### 456. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4701` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4701) · [Before (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4701)

```diff
-         }, Qp, Ep), (0, Zp.j)(null, null, Sp, {
+         }, nY, MY), (0, lY.k)(null, null, LY, {
```

#### 457. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4714` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4714) · [Before (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4714)

```diff
-         }, hp, tp), (0, Zp.j)(null, null, Rp, {
+         }, aY, XY), (0, lY.k)(null, null, mY, {
```

#### 458. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4727` → after: `L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4727) · [Before (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4727)

```diff
-         }, ep, fp), (0, Zp.j)(null, null, Fp, {
+         }, TY, RY), (0, lY.k)(null, null, PY, {
```

#### 459. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4740` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4740) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4740)

```diff
-         }, Kp, Np), (0, Zp.j)(null, null, Ap, {
+         }, SY, JY), (0, lY.k)(null, null, rY, {
```

#### 460. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4753` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4753) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4753)

```diff
-         }, po, oo), (0, Zp.j)(null, null, yp, {
+         }, kY, YQ), (0, lY.k)(null, null, jY, {
```

#### 461. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4766` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4766) · [Before (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4766)

```diff
-         }, go, Zo), (0, Zp.j)(null, null, sp, {
+         }, QQ, bQ), (0, lY.k)(null, null, cY, {
```

#### 462. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4779` → after: `L4779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4779) · [Before (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4779)

```diff
-         }, To, zo), (0, Zp.j)(null, null, Jp, {
+         }, lQ, HQ), (0, lY.k)(null, null, hY, {
```

#### 463. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4792)

```diff
-         }, Oo, Do), (0, Zp.j)(null, null, Lp, {
+         }, vQ, qQ), (0, lY.k)(null, null, wY, {
```

#### 464. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4811` → after: `L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4811) · [Before (L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4811)

```diff
-       })(), pp._ShaderLoader = new jp.c((() => [gp.e(377).then((() => gp(67808))), gp.e(372).then((() => gp(67812)))]), (() => [gp.e(387).then((() => gp(67817))), gp.e(382).then((() => gp(67821)))])), pp
+       })(), YY._ShaderLoader = new CY.e((() => [bY.e(377).then((() => bY(68239))), bY.e(372).then((() => bY(68247)))]), (() => [bY.e(387).then((() => bY(68255))), bY.e(382).then((() => bY(68257)))])), YY
```

#### 465. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4813` → after: `L4813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/390.js#L4813) · [Before (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/390.js#L4813)

```diff
-     (0, bp.g)("BABYLON.SkyMaterial", dp)
+     (0, fY.h)("BABYLON.SkyMaterial", DY)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/391.js#L4)

```diff
-   65259: (pp, op, gp) => {
+   65560: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/391.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/391.js#L8-L11)

```diff
-     var Zp = gp(42187),
-       Tp = gp(42398);
-     (0, Tp.q)();
-     var zp = gp(5979);
+     var lY = bY(42470),
+       HY = bY(42665);
+     (0, HY.n)();
+     var vY = bY(5849);
```

#### 3. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/391.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/391.js#L15-L16)

```diff
-         const gp = (0, zp.f)(pp);
-         return gp ? new Blob([(0, zp.b)(gp.base64)], {
+         const bY = (0, vY.m)(YY);
+         return bY ? new Blob([(0, vY.c)(bY.base64)], {
```

#### 4. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/391.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/391.js#L20)

```diff
-       return pp instanceof Blob ? pp : new Blob([pp], {
+       return YY instanceof Blob ? YY : new Blob([YY], {
```

#### 5. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/391.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/391.js#L40-L41)

```diff
-         (0, Tp.l)(pp, op, gp, Zp, Dp, ap, Bp)
-       })), null) : (0, Tp.l)(pp, op, gp, Zp, Dp, ap, Bp)
+         (0, HY.i)(YY, QY, bY, lY, BY, VY, yY)
+       })), null) : (0, HY.i)(YY, QY, bY, lY, BY, VY, yY)
```

#### 6. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/391.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/391.js#L63)

```diff
-         "pending" === ap && (ap = "concluded"), pp && (Zp.e.loadImage = Dp)
+         "pending" === VY && (VY = "concluded"), YY && (lY.b.loadImage = BY)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L4)

```diff
-   66038: (pp, op, gp) => {
+   66334: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L9)

```diff
-       Tp = gp(1396),
+       HY = bY(1391),
```

#### 3. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L11-L21)

```diff
-       Op = gp(1521),
-       Dp = gp(1954),
-       ap = gp(2784),
-       Bp = gp(1655),
-       Ip = gp(1432),
-       lp = gp(1875),
-       bp = gp(54890),
-       jp = gp(54884),
-       qp = gp(2011),
-       Cp = gp(1446),
-       ip = gp(4544);
+       qY = bY(1517),
+       BY = bY(1900),
+       VY = bY(2693),
+       yY = bY(1621),
+       pY = bY(1436),
+       ZY = bY(1813),
+       fY = bY(55089),
+       CY = bY(55080),
+       oY = bY(1956),
+       FY = bY(1447),
+       xY = bY(4492);
```

#### 4. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L29)

```diff
-           Tp = (null === Zp || void 0 === Zp ? void 0 : Zp.gems) === pp && Zp.usagePointsPerGem === op ? Zp : {
+           HY = (null === lY || void 0 === lY ? void 0 : lY.gems) === YY && lY.usagePointsPerGem === QY ? lY : {
```

#### 5. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L37)

```diff
-           zp = await qp.d.makeSocialApiRequest("/social/super-bot-xd/top-up", gp, Tp, {
+           vY = await oY.c.makeSocialApiRequest("/social/super-bot-xd/top-up", bY, HY, {
```

#### 6. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L48)

```diff
-             const pp = await bp.X.refresh({
+             const YY = await fY.R.refresh({
```

#### 7. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L53)

```diff
-               usageLeft: null === pp ? null : (0, bp.T)(pp)
+               usageLeft: null === YY ? null : (0, fY.O)(YY)
```

#### 8. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L60)

```diff
-             await bp.X.refresh({
+             await fY.R.refresh({
```

#### 9. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L66)

```diff
-             ip.premiumCurrencyWalletStore.refresh(), bp.X.refresh()
+             xY.premiumCurrencyWalletStore.refresh(), fY.R.refresh()
```

#### 10. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L71-L74` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L71-L74) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L71-L74)

```diff
-     var rp = gp(54930),
-       dp = gp(2279),
-       Vp = gp(4208),
-       vp = gp(1620);
+     var eY = bY(55118),
+       DY = bY(2213),
+       GY = bY(4120),
+       AY = bY(1418);
```

#### 11. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L93-L94` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L93-L94) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L93-L94)

```diff
-       } = (0, Op.D)(), qp = (0, ip.usePremiumCurrencyBalance)(), Cp = (0, Zp.useRef)(null), [Up, rp] = (0, Zp.useState)(null === gp ? null : String(gp)), Rp = null !== Up && void 0 !== Up ? Up : String(function(pp) {
-         return Math.max(jp.k, Math.min(100, null !== pp && void 0 !== pp ? pp : 100))
+       } = (0, qY.B)(), oY = (0, xY.usePremiumCurrencyBalance)(), FY = (0, lY.useRef)(null), [KY, eY] = (0, lY.useState)(null === bY ? null : String(bY)), mY = null !== KY && void 0 !== KY ? KY : String(function(YY) {
+         return Math.max(CY.j, Math.min(100, null !== YY && void 0 !== YY ? YY : 100))
```

#### 12. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L101)

```diff
-       }(Rp), Lp = Jp < jp.k, kp = async () => {
+       }(mY), wY = hY < CY.j, dY = async () => {
```

#### 13. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L123)

```diff
-             children: [bp("superBotXdTopUp:youHave"), " ", (0, vp.jsx)(Vp.b, {
+             children: [fY("superBotXdTopUp:youHave"), " ", (0, AY.jsx)(GY.c, {
```

#### 14. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L130)

```diff
-           children: [(0, vp.jsx)(Vp.e, {
+           children: [(0, AY.jsx)(GY.g, {
```

#### 15. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L154)

```diff
-             min: jp.k
+             min: CY.j
```

#### 16. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L164)

```diff
-           children: [Bp, (0, vp.jsx)(Dp.m, {
+           children: [yY, (0, AY.jsx)(BY.n, {
```

#### 17. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L179)

```diff
-               }), (0, vp.jsx)(Vp.b, {
+               }), (0, AY.jsx)(GY.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L188-L189) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L188-L189)

```diff
-     var Fp = gp(54959);
-     gp(66045);
+     var PY = bY(55145);
+     bY(66337);
```

#### 19. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L204)

```diff
-       } = (0, Op.D)(), Ap = (0, bp.Y)(), {
+       } = (0, qY.B)(), rY = (0, fY.T)(), {
```

#### 20. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L207)

```diff
-       } = Ap, Jp = null !== (op = null === (gp = (0, rp.r)()) || void 0 === gp ? void 0 : gp.availability) && void 0 !== op ? op : "unavailable", Lp = "ok" === Jp, kp = null !== dp && Fp.i[Jp], Mp = (0, Ip.i)(), [np, Xp] = (0, Zp.useState)(null);
+       } = rY, hY = null !== (QY = null === (bY = (0, eY.u)()) || void 0 === bY ? void 0 : bY.availability) && void 0 !== QY ? QY : "unavailable", wY = "ok" === hY, dY = null !== DY && PY.h[hY], gY = (0, pY.t)(), [zY, iY] = (0, lY.useState)(null);
```

#### 21. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L210)

```diff
-         children: [(0, vp.jsx)(Bp.b, {
+         children: [(0, AY.jsx)(yY.e, {
```

#### 22. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L222)

```diff
-         }), (0, vp.jsx)(Dp.m, {
+         }), (0, AY.jsx)(BY.n, {
```

#### 23. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L229)

```diff
-       const mp = (0, bp.P)(yp, Ap),
+       const uY = (0, fY.M)(jY, rY),
```

#### 24. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L244)

```diff
-           children: [Lp && (0, vp.jsx)(Dp.f, {
+           children: [wY && (0, AY.jsx)(BY.g, {
```

#### 25. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L250)

```diff
-           }), kp && (0, vp.jsx)(Dp.f, {
+           }), dY && (0, AY.jsx)(BY.g, {
```

#### 26. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L258)

```diff
-         Gp = (0, vp.jsxs)(Dp.w, {
+         tY = (0, AY.jsxs)(BY.v, {
```

#### 27. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L264)

```diff
-           children: [(0, vp.jsx)(ap.b, {}), " ", Sp("homePage:getHyperRank")]
+           children: [(0, AY.jsx)(VY.d, {}), " ", LY("homePage:getHyperRank")]
```

#### 28. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L271)

```diff
-         children: [(0, vp.jsx)(Bp.b, {
+         children: [(0, AY.jsx)(yY.e, {
```

#### 29. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L295)

```diff
-               children: [(0, vp.jsx)(ap.b, {}), " ", Sp("homePage:hyperRank")]
+               children: [(0, AY.jsx)(VY.d, {}), " ", LY("homePage:hyperRank")]
```

#### 30. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/392.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/392.js#L333)

```diff
-   66045: () => {}
+   66337: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L4)

```diff
-   66054: (pp, op, gp) => {
+   66344: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L8)

```diff
-     var Zp = gp(1396),
+     var lY = bY(1391),
```

#### 3. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L10-L15` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L10-L15) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L10-L15)

```diff
-       zp = gp(1521),
-       Op = gp(4544),
-       Dp = gp(1954),
-       ap = gp(1844),
-       Bp = gp(4208),
-       Ip = (gp(66045), gp(1620));
+       vY = bY(1517),
+       qY = bY(4492),
+       BY = bY(1900),
+       VY = bY(1785),
+       yY = bY(4120),
+       pY = (bY(66337), bY(1418));
```

#### 4. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L26-L28` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L26-L28) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L26-L28)

```diff
-       } = (0, zp.D)(), jp = (0, Op.usePremiumCurrencyBalance)(), qp = bp("superBotXdTopUp:notEnoughCost", {
-         cost: `${lp}cost${lp}`,
-         balance: `${lp}balance${lp}`
+       } = (0, vY.B)(), CY = (0, qY.usePremiumCurrencyBalance)(), oY = fY("superBotXdTopUp:notEnoughCost", {
+         cost: `${ZY}cost${ZY}`,
+         balance: `${ZY}balance${ZY}`
```

#### 5. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L30)

```diff
-       return (0, Ip.jsx)(ap.i, {
+       return (0, pY.jsx)(VY.h, {
```

#### 6. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L34)

```diff
-           children: qp.split(lp).map(((pp, gp) => gp % 2 === 0 ? pp : (0, Ip.jsx)(Bp.b, {
+           children: oY.split(ZY).map(((YY, bY) => bY % 2 === 0 ? YY : (0, pY.jsx)(yY.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L36)

```diff
-             amount: "cost" === pp ? op : jp
+             amount: "cost" === YY ? QY : CY
```

#### 8. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L41)

```diff
-           children: [null === Zp && (0, Ip.jsx)(Dp.d, {
+           children: [null === lY && (0, pY.jsx)(BY.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L47)

```diff
-             children: [(0, Ip.jsx)(Dp.T, {
+             children: [(0, pY.jsx)(BY.R, {
```

#### 10. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L51)

```diff
-             }), (0, Ip.jsx)(Dp.m, {
+             }), (0, pY.jsx)(BY.n, {
```

#### 11. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L59)

```diff
-                 children: [(0, Ip.jsx)(Bp.e, {}), " ", bp("homePage:getPremiumCurrency")]
+                 children: [(0, pY.jsx)(yY.g, {}), " ", fY("homePage:getPremiumCurrency")]
```

#### 12. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/393.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/393.js#L67)

```diff
-   66045: () => {}
+   66337: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/394.js#L4)

```diff
-   66079: (pp, op, gp) => {
+   66371: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/394.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/394.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/394.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/394.js#L11)

```diff
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/395.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/395.js#L4)

```diff
-   66083: (pp, op, gp) => {
+   66380: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/395.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/395.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/395.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/395.js#L11)

```diff
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/396.js#L4)

```diff
-   66095: (pp, op, gp) => {
+   66400: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/396.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/396.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/396.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/396.js#L11)

```diff
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/397.js#L4)

```diff
-   66098: (pp, op, gp) => {
+   66404: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/397.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/397.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/397.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/397.js#L11)

```diff
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/398.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/398.js#L4)

```diff
-   66102: (pp, op, gp) => {
+   66410: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/398.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/398.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/398.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/398.js#L11)

```diff
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/399.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/399.js#L4)

```diff
-   66110: (pp, op, gp) => {
+   66417: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/399.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/399.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/399.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/399.js#L11)

```diff
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/400.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/400.js#L4)

```diff
-   66119: (pp, op, gp) => {
+   66420: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/400.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/400.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/400.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/400.js#L11)

```diff
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/401.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/401.js#L4)

```diff
-   66121: (pp, op, gp) => {
+   66425: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/401.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/401.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/401.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/401.js#L11)

```diff
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/402.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/402.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af)

#### 1. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/402.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/402.js#L4)

```diff
-   66126: (pp, op, gp) => {
+   66430: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/402.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/402.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/402.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/402.js#L11)

```diff
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/403.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/403.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af)

#### 1. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/403.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/403.js#L4)

```diff
-   66128: (pp, op, gp) => {
+   66438: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/403.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/403.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/403.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/403.js#L11)

```diff
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/404.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/404.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960)

#### 1. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/404.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/404.js#L4)

```diff
-   66136: (pp, op, gp) => {
+   66442: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/404.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/404.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/404.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/404.js#L11)

```diff
-     Zp.d.ShadersStoreWGSL[Tp] || (Zp.d.ShadersStoreWGSL[Tp] = zp);
+     lY.c.ShadersStoreWGSL[HY] || (lY.c.ShadersStoreWGSL[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/405.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/405.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9)

#### 1. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/405.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/405.js#L4)

```diff
-   66143: (pp, op, gp) => {
+   66446: (YY, QY, bY) => {
```

#### 2. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/405.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/405.js#L8)

```diff
-     var Zp = gp(42170);
+     var lY = bY(42448);
```

#### 3. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/405.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/405.js#L11)

```diff
-     Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
+     lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/406.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e)

#### 1. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/406.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/406.js#L4)

```diff
-   66151: pp => {
+   66469: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/407.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06)

#### 1. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/407.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/407.js#L4)

```diff
-   66156: pp => {
+   66477: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/408.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679)

#### 1. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/408.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/408.js#L4)

```diff
-   66158: pp => {
+   66484: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/409.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50)

#### 1. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/409.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/409.js#L4)

```diff
-   66161: pp => {
+   66493: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/410.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5)

#### 1. `bundles/bloxd.io/chunks/js/410.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/410.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/410.js#L4)

```diff
-   66166: pp => {
+   66502: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/411.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1)

#### 1. `bundles/bloxd.io/chunks/js/411.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/411.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/411.js#L4)

```diff
-   66175: pp => {
+   66506: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/412.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc)

#### 1. `bundles/bloxd.io/chunks/js/412.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/412.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/412.js#L4)

```diff
-   66179: pp => {
+   66512: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/413.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b)

#### 1. `bundles/bloxd.io/chunks/js/413.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/413.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/413.js#L4)

```diff
-   66182: pp => {
+   66519: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/414.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd)

#### 1. `bundles/bloxd.io/chunks/js/414.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/414.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/414.js#L4)

```diff
-   66184: pp => {
+   66523: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/415.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21)

#### 1. `bundles/bloxd.io/chunks/js/415.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/415.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/415.js#L4)

```diff
-   66188: pp => {
+   66532: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/416.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b)

#### 1. `bundles/bloxd.io/chunks/js/416.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/416.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/416.js#L4)

```diff
-   66195: pp => {
+   66538: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/417.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88)

#### 1. `bundles/bloxd.io/chunks/js/417.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/417.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/417.js#L4)

```diff
-   66204: pp => {
+   66543: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/418.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4)

#### 1. `bundles/bloxd.io/chunks/js/418.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/418.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/418.js#L4)

```diff
-   66208: pp => {
+   66549: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/419.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e)

#### 1. `bundles/bloxd.io/chunks/js/419.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/419.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/419.js#L4)

```diff
-   66210: pp => {
+   66558: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/420.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35)

#### 1. `bundles/bloxd.io/chunks/js/420.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/420.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/420.js#L4)

```diff
-   66218: pp => {
+   66561: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/421.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76)

#### 1. `bundles/bloxd.io/chunks/js/421.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/421.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/421.js#L4)

```diff
-   66226: pp => {
+   66566: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/422.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6)

#### 1. `bundles/bloxd.io/chunks/js/422.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/422.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/422.js#L4)

```diff
-   66231: pp => {
+   66573: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/423.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01)

#### 1. `bundles/bloxd.io/chunks/js/423.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/423.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/423.js#L4)

```diff
-   66235: pp => {
+   66581: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/424.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44)

#### 1. `bundles/bloxd.io/chunks/js/424.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/424.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/424.js#L4)

```diff
-   66237: pp => {
+   66590: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/425.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c)

#### 1. `bundles/bloxd.io/chunks/js/425.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/425.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/425.js#L4)

```diff
-   66242: pp => {
+   66599: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/426.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b)

#### 1. `bundles/bloxd.io/chunks/js/426.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/426.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/426.js#L4)

```diff
-   66244: pp => {
+   66606: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/427.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb)

#### 1. `bundles/bloxd.io/chunks/js/427.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/427.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/427.js#L4)

```diff
-   66252: pp => {
+   66615: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/428.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e)

#### 1. `bundles/bloxd.io/chunks/js/428.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/428.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/428.js#L4)

```diff
-   66260: pp => {
+   66617: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/429.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab)

#### 1. `bundles/bloxd.io/chunks/js/429.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/429.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/429.js#L4)

```diff
-   66267: pp => {
+   66622: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/430.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1)

#### 1. `bundles/bloxd.io/chunks/js/430.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/430.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/430.js#L4)

```diff
-   66272: pp => {
+   66630: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/431.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2)

#### 1. `bundles/bloxd.io/chunks/js/431.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/431.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/431.js#L4)

```diff
-   66277: pp => {
+   66636: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/432.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28)

#### 1. `bundles/bloxd.io/chunks/js/432.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/432.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/432.js#L4)

```diff
-   66284: pp => {
+   66640: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/433.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5)

#### 1. `bundles/bloxd.io/chunks/js/433.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/433.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/433.js#L4)

```diff
-   66287: pp => {
+   66645: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/434.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09)

#### 1. `bundles/bloxd.io/chunks/js/434.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/434.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/434.js#L4)

```diff
-   66294: pp => {
+   66649: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/435.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad)

#### 1. `bundles/bloxd.io/chunks/js/435.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/435.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/435.js#L4)

```diff
-   66302: pp => {
+   66651: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/436.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a)

#### 1. `bundles/bloxd.io/chunks/js/436.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/436.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/436.js#L4)

```diff
-   66308: pp => {
+   66658: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/437.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f)

#### 1. `bundles/bloxd.io/chunks/js/437.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/437.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/437.js#L4)

```diff
-   66312: pp => {
+   66667: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/438.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/438.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67)

#### 1. `bundles/bloxd.io/chunks/js/438.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/438.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/438.js#L4)

```diff
-   66319: pp => {
+   66669: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/439.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/439.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fd)

#### 1. `bundles/bloxd.io/chunks/js/439.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/439.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/439.js#L4)

```diff
-   66327: pp => {
+   66672: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/440.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/440.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15)

#### 1. `bundles/bloxd.io/chunks/js/440.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/440.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/440.js#L4)

```diff
-   66332: pp => {
+   66681: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/441.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/441.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414e)

#### 1. `bundles/bloxd.io/chunks/js/441.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/441.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/441.js#L4)

```diff
-   66336: pp => {
+   66688: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/442.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/442.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557)

#### 1. `bundles/bloxd.io/chunks/js/442.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/442.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/442.js#L4)

```diff
-   66340: pp => {
+   66692: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/443.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/443.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4)

#### 1. `bundles/bloxd.io/chunks/js/443.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/443.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/443.js#L4)

```diff
-   66349: pp => {
+   66698: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/444.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/444.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822cc)

#### 1. `bundles/bloxd.io/chunks/js/444.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/444.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/444.js#L4)

```diff
-   66356: pp => {
+   66702: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/445.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/445.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257)

#### 1. `bundles/bloxd.io/chunks/js/445.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/445.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/445.js#L4)

```diff
-   66363: pp => {
+   66704: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/446.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/446.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2)

#### 1. `bundles/bloxd.io/chunks/js/446.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/446.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/446.js#L4)

```diff
-   66366: pp => {
+   66708: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/447.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/447.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477a)

#### 1. `bundles/bloxd.io/chunks/js/447.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/447.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/447.js#L4)

```diff
-   66368: pp => {
+   66712: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/448.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/448.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811)

#### 1. `bundles/bloxd.io/chunks/js/448.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/448.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/448.js#L4)

```diff
-   66375: pp => {
+   66717: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/449.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/449.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3)

#### 1. `bundles/bloxd.io/chunks/js/449.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/449.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/449.js#L4)

```diff
-   66380: pp => {
+   66726: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/450.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/450.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64)

#### 1. `bundles/bloxd.io/chunks/js/450.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/450.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/450.js#L4)

```diff
-   66382: pp => {
+   66733: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/451.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/451.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636)

#### 1. `bundles/bloxd.io/chunks/js/451.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/451.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/451.js#L4)

```diff
-   66387: pp => {
+   66741: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/452.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/452.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823b)

#### 1. `bundles/bloxd.io/chunks/js/452.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/452.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/452.js#L4)

```diff
-   66396: pp => {
+   66743: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/453.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/453.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036d)

#### 1. `bundles/bloxd.io/chunks/js/453.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/453.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/453.js#L4)

```diff
-   66398: pp => {
+   66749: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/454.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/454.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32a)

#### 1. `bundles/bloxd.io/chunks/js/454.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/454.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/454.js#L4)

```diff
-   66403: pp => {
+   66754: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/455.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/455.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f275b68823fa49dc177211dd6bf1c8acc6d4c751f1f6c71f537be6c65aa72f30)

#### 1. `bundles/bloxd.io/chunks/js/455.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f275b68823fa49dc177211dd6bf1c8acc6d4c751f1f6c71f537be6c65aa72f30R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-f275b68823fa49dc177211dd6bf1c8acc6d4c751f1f6c71f537be6c65aa72f30) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/455.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/455.js#L4)

```diff
-   66408: pp => {
+   66761: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/456.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/456.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-da13241633b5a3b46793fa576b5136fa98280641b0d83464d166c7bd0afb74c7)

#### 1. `bundles/bloxd.io/chunks/js/456.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-da13241633b5a3b46793fa576b5136fa98280641b0d83464d166c7bd0afb74c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-da13241633b5a3b46793fa576b5136fa98280641b0d83464d166c7bd0afb74c7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/456.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/456.js#L4)

```diff
-   66410: pp => {
+   66770: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/457.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/457.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-32af998a738d5186da7018e78dd219ad1c591156902ddf1b4b2f8ca2fd38d0fa)

#### 1. `bundles/bloxd.io/chunks/js/457.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-32af998a738d5186da7018e78dd219ad1c591156902ddf1b4b2f8ca2fd38d0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-32af998a738d5186da7018e78dd219ad1c591156902ddf1b4b2f8ca2fd38d0fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/457.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/457.js#L4)

```diff
-   66418: pp => {
+   66772: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/458.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/458.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d572be22cd0625211d9376cb85f147e454470c42159be35ae1071d626ca8eb6e)

#### 1. `bundles/bloxd.io/chunks/js/458.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d572be22cd0625211d9376cb85f147e454470c42159be35ae1071d626ca8eb6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-d572be22cd0625211d9376cb85f147e454470c42159be35ae1071d626ca8eb6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/458.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/458.js#L4)

```diff
-   66426: pp => {
+   66779: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/459.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/459.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-fd7e7f0210c9cf232986d5086cfc45d2c2e369aae6e6f2f504187ae58a3fd61e)

#### 1. `bundles/bloxd.io/chunks/js/459.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-fd7e7f0210c9cf232986d5086cfc45d2c2e369aae6e6f2f504187ae58a3fd61eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-fd7e7f0210c9cf232986d5086cfc45d2c2e369aae6e6f2f504187ae58a3fd61e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/459.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/459.js#L4)

```diff
-   66435: pp => {
+   66784: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/460.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/460.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-842b47ef8ddf75174894fcd001a52c4da52e528f2713ac4a93758e6a30b4e0b6)

#### 1. `bundles/bloxd.io/chunks/js/460.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-842b47ef8ddf75174894fcd001a52c4da52e528f2713ac4a93758e6a30b4e0b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-842b47ef8ddf75174894fcd001a52c4da52e528f2713ac4a93758e6a30b4e0b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/460.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/460.js#L4)

```diff
-   66444: pp => {
+   66786: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/461.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/461.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-72197c965f956cecdb81542ee394f475c98ba4ccdff2cb934b432f730322359a)

#### 1. `bundles/bloxd.io/chunks/js/461.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-72197c965f956cecdb81542ee394f475c98ba4ccdff2cb934b432f730322359aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-72197c965f956cecdb81542ee394f475c98ba4ccdff2cb934b432f730322359a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/461.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/461.js#L4)

```diff
-   66449: pp => {
+   66793: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/462.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/462.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-6f7d7a36249acd85917af86f015497553f5d65d5a45bcc3f97d52654ed0c8013)

#### 1. `bundles/bloxd.io/chunks/js/462.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-6f7d7a36249acd85917af86f015497553f5d65d5a45bcc3f97d52654ed0c8013R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-6f7d7a36249acd85917af86f015497553f5d65d5a45bcc3f97d52654ed0c8013) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/462.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/462.js#L4)

```diff
-   66453: pp => {
+   66797: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/463.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/463.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-58f15574a2aae33bb7c7168451b22140ad77dc7d9677c74cfada044316ec0abf)

#### 1. `bundles/bloxd.io/chunks/js/463.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-58f15574a2aae33bb7c7168451b22140ad77dc7d9677c74cfada044316ec0abfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-58f15574a2aae33bb7c7168451b22140ad77dc7d9677c74cfada044316ec0abf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/463.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/463.js#L4)

```diff
-   66455: pp => {
+   66799: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/464.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/464.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c6888d872fdf7a7053487b02f39acb0c04a3fc976af596f054729e657d259bd)

#### 1. `bundles/bloxd.io/chunks/js/464.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c6888d872fdf7a7053487b02f39acb0c04a3fc976af596f054729e657d259bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-4c6888d872fdf7a7053487b02f39acb0c04a3fc976af596f054729e657d259bd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/464.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/464.js#L4)

```diff
-   66458: pp => {
+   66803: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/465.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/465.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1fb3427ebb56d7b76a1e82dc69b342571d7f1bf34919cb951b15e05867e3144b)

#### 1. `bundles/bloxd.io/chunks/js/465.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1fb3427ebb56d7b76a1e82dc69b342571d7f1bf34919cb951b15e05867e3144bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-1fb3427ebb56d7b76a1e82dc69b342571d7f1bf34919cb951b15e05867e3144b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/465.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/465.js#L4)

```diff
-   66460: pp => {
+   66808: YY => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/466.js` (wzxp2c.0107583b → v5qzeo.0542a4bb)

- **File**: `bundles/bloxd.io/chunks/js/466.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-87ffadfcfee0c910b01ec7ee92d8d691dcea6a5d5e8e4091c691da3a83eeb581)

#### 1. `bundles/bloxd.io/chunks/js/466.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-87ffadfcfee0c910b01ec7ee92d8d691dcea6a5d5e8e4091c691da3a83eeb581R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-87ffadfcfee0c910b01ec7ee92d8d691dcea6a5d5e8e4091c691da3a83eeb581) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/466.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/466.js#L4)

```diff
-   66462: pp => {
+   66817: YY => {
```
