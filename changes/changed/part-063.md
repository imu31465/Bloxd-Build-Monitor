# Changed — Bundle Modifications Report (Part 063 / 144)

- **Updated at**: `2026-12-15T07:40 JST`
- **Part**: `63 / 144` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 062](part-062.md) · [Part 064 →](part-064.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (wzxp2c.0107583b → v5qzeo.0542a4bb · continued)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (2356 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1602. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21546-L21547` → after: `L21546-L21547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21546-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21546-L21547) · [Before (L21546-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21546-L21547)

```diff
-             this._scene.needsPreviousWorldMatrices && (Bp.masterMeshPreviousWorldMatrix ? (Bp.masterMeshPreviousWorldMatrix.copyToArray(ap.instancesPreviousData, qp), Bp.masterMeshPreviousWorldMatrix.Ix(op)) : (Bp.masterMeshPreviousWorldMatrix = op.clone(), Bp.masterMeshPreviousW … [truncated]
-             const pp = op.Dgp();
+             this._scene.needsPreviousWorldMatrices && (yY.masterMeshPreviousWorldMatrix ? (yY.masterMeshPreviousWorldMatrix.copyToArray(VY.instancesPreviousData, oY), yY.masterMeshPreviousWorldMatrix.K3(QY)) : (yY.masterMeshPreviousWorldMatrix = QY.clone(), yY.masterMeshPreviousW … [truncated]
+             const YY = QY.nbY();
```

#### 1603. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21551` → after: `L21551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21551) · [Before (L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21551)

```diff
-             if (Kp.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && pp.Mgp()?.needAlphaBlendingForMesh(pp.getRenderingMesh())) {
+             if (SY.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && YY.olY()?.needAlphaBlendingForMesh(YY.getRenderingMesh())) {
```

#### 1604. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21555` → after: `L21555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21555) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21555)

```diff
-                 gp._distanceToCamera = Ip.r.Distance(gp.sK().zZp.centerWorld, pp)
+                 bY._distanceToCamera = pY.l.Distance(bY.x_().UlY.centerWorld, YY)
```

#### 1605. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21562-L21563` → after: `L21562-L21563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21562-L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21562-L21563) · [Before (L21562-L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21562-L21563)

```diff
-               gp.copyToArray(ap.instancesData, qp), this._scene.needsPreviousWorldMatrices && (op._previousWorldMatrix ? (op._previousWorldMatrix.copyToArray(ap.instancesPreviousData, qp), op._previousWorldMatrix.Ix(gp)) : (op._previousWorldMatrix = gp.clone(), op._previousWorldM … [truncated]
-               const Zp = gp.Dgp();
+               bY.copyToArray(VY.instancesData, oY), this._scene.needsPreviousWorldMatrices && (QY._previousWorldMatrix ? (QY._previousWorldMatrix.copyToArray(VY.instancesPreviousData, oY), QY._previousWorldMatrix.K3(bY)) : (QY._previousWorldMatrix = bY.clone(), QY._previousWorldM … [truncated]
+               const lY = bY.nbY();
```

#### 1606. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21570` → after: `L21570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21570) · [Before (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21570)

```diff
-           if (lp && lp.dispose(), bp && bp.dispose(), lp = new jp.d(Zp, ap.instancesData, !0, 16, !1, !0), ap.instancesBuffer = lp, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (ZY && ZY.dispose(), fY && fY.dispose(), ZY = new CY.c(lY, VY.instancesData, !0, 16, !1, !0), VY.instancesBuffer = ZY, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 1607. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21575` → after: `L21575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21575) · [Before (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21575)

```diff
-               vertexArrayObjects: this.kU().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.GK().getCaps().vertexArrayObject ? {} : void 0
```

#### 1608. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21582` → after: `L21582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21582) · [Before (L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21582)

```diff
-           pp.world0 = lp.createVertexBuffer("world0", 0, 4), pp.world1 = lp.createVertexBuffer("world1", 4, 4), pp.world2 = lp.createVertexBuffer("world2", 8, 4), pp.world3 = lp.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (bp = new jp.d(Zp, ap.i … [truncated]
+           YY.world0 = ZY.createVertexBuffer("world0", 0, 4), YY.world1 = ZY.createVertexBuffer("world1", 4, 4), YY.world2 = ZY.createVertexBuffer("world2", 8, 4), YY.world3 = ZY.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (fY = new CY.c(lY, VY.i … [truncated]
```

#### 1609. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21584` → after: `L21584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21584) · [Before (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21584)

```diff
-         this._processInstancedBuffers(Op, ip), zp && void 0 !== Tp && (this.rK()._activeIndices.addCount(pp.indexCount * Cp, !1), Zp._currentDrawContext && (Zp._currentDrawContext.useInstancing = !0), this._bind(pp, zp, Tp), this._draw(pp, Tp, Cp)), !this._scene.needsPreviousWorl … [truncated]
+         this._processInstancedBuffers(qY, xY), vY && void 0 !== HY && (this.F_()._activeIndices.addCount(YY.indexCount * FY, !1), lY._currentDrawContext && (lY._currentDrawContext.useInstancing = !0), this._bind(YY, vY, HY), this._draw(YY, HY, FY)), !this._scene.needsPreviousWorl … [truncated]
```

#### 1610. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21597` → after: `L21597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21597) · [Before (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21597)

```diff
-         this.rK()._activeIndices.addCount(pp.indexCount * Tp, !1), Zp._currentDrawContext && (Zp._currentDrawContext.useInstancing = !0), this._bind(pp, gp, op), this._draw(pp, op, Tp), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         this.F_()._activeIndices.addCount(YY.indexCount * HY, !1), lY._currentDrawContext && (lY._currentDrawContext.useInstancing = !0), this._bind(YY, bY, QY), this._draw(YY, QY, HY), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 1611. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21601-L21602` → after: `L21601-L21602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21601-L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21601-L21602) · [Before (L21601-L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21601-L21602)

```diff
-         const ap = this.rK(),
-           Bp = ap.kU();
+         const VY = this.F_(),
+           yY = VY.GK();
```

#### 1612. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21653-L21654` → after: `L21653-L21654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21653-L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21653-L21654) · [Before (L21653-L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21653-L21654)

```diff
-         if (this.Ey) {
-           for (let pp = 0; pp < this.Ey.length; pp++) this._getInstancesRenderList(pp);
+         if (this.Gw) {
+           for (let YY = 0; YY < this.Gw.length; YY++) this._getInstancesRenderList(YY);
```

#### 1613. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21667` → after: `L21667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21667) · [Before (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21667)

```diff
-         const zp = this._scene.kU(),
+         const vY = this._scene.GK(),
```

#### 1614. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21671-L21672` → after: `L21671-L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21671-L21672) · [Before (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21671-L21672)

```diff
-           for (let Dp = 0; Dp < this.Ey.length; Dp++) {
-             const pp = this.Ey[Dp];
+           for (let BY = 0; BY < this.Gw.length; BY++) {
+             const YY = this.Gw[BY];
```

#### 1615. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21678-L21679` → after: `L21678-L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21678-L21679) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21678-L21679)

```diff
-         if (!this.Ey) return this;
-         for (const pp of this.Ey) this.render(pp, !1);
+         if (!this.Gw) return this;
+         for (const YY of this.Gw) this.render(YY, !1);
```

#### 1616. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21683-L21684` → after: `L21683-L21684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21683-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21683-L21684) · [Before (L21683-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21683-L21684)

```diff
-         const Zp = this.rK(),
-           Tp = Zp.kU();
+         const lY = this.F_(),
+           HY = lY.GK();
```

#### 1617. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21699` → after: `L21699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21699) · [Before (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21699)

```diff
-           qp = pp.Mgp();
+           oY = YY.olY();
```

#### 1618. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21715` → after: `L21715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21715) · [Before (L21715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21715)

```diff
-               Tp.setAlphaMode(void 0 !== gp ? gp : 2, !1, op)
+               HY.setAlphaMode(void 0 !== bY ? bY : 2, !1, QY)
```

#### 1619. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21729` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21729) · [Before (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21729)

```diff
-           Vp = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), pp < 0 && (Vp = Vp === rp.b.ClockWiseSideOrientation ? rp.b.CounterClockWiseSideOrientation : rp.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Vp
+           GY = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), YY < 0 && (GY = GY === eY.e.ClockWiseSideOrientation ? eY.e.CounterClockWiseSideOrientation : eY.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = GY
```

#### 1620. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21739` → after: `L21739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21739) · [Before (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21739)

```diff
-           dp.d._BindAttachmentsForEffect(Tp, ip) && (!Sp.backFaceCulling && Sp.separateCullingPass && (Tp.setState(!0, Sp.zOffset, !1, !vp, Sp.cullBackFaces, Sp.stencil, Sp.zOffsetUnits), this._processRendering(this, pp, ip, Rp, ap, bp, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           DY.e._BindAttachmentsForEffect(HY, xY) && (!LY.backFaceCulling && LY.separateCullingPass && (HY.setState(!0, LY.zOffset, !1, !AY, LY.cullBackFaces, LY.stencil, LY.zOffsetUnits), this._processRendering(this, YY, xY, mY, VY, fY, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 1621. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21741` → after: `L21741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21741) · [Before (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21741)

```diff
-           dp.d._RestoreAttachments(Tp)
+           DY.e._RestoreAttachments(HY)
```

#### 1622. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21753` → after: `L21753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21753) · [Before (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21753)

```diff
-         const Tp = pp.Mgp();
+         const HY = YY.olY();
```

#### 1623. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21764` → after: `L21764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21764) · [Before (L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21764)

```diff
-         if (void 0 !== Bp && Bp !== ip.d.OCCLUSION_TYPE_NONE || !Tp._canBindRunFollower(gp, Zp, this, pp, Op)) return !1;
+         if (void 0 !== yY && yY !== xY.b.OCCLUSION_TYPE_NONE || !HY._canBindRunFollower(bY, lY, this, YY, qY)) return !1;
```

#### 1624. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21779` → after: `L21779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21779) · [Before (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21779)

```diff
-               Zp.setAlphaMode(void 0 !== pp ? pp : 2, !1, Cp)
+               lY.setAlphaMode(void 0 !== YY ? YY : 2, !1, FY)
```

#### 1625. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21784` → after: `L21784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21784) · [Before (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21784)

```diff
-           pp < 0 && (op = op === rp.b.ClockWiseSideOrientation ? rp.b.CounterClockWiseSideOrientation : rp.b.ClockWiseSideOrientation), ap._effectiveSideOrientation = op
+           YY < 0 && (QY = QY === eY.e.ClockWiseSideOrientation ? eY.e.CounterClockWiseSideOrientation : eY.e.ClockWiseSideOrientation), VY._effectiveSideOrientation = QY
```

#### 1626. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21791` → after: `L21791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21791) · [Before (L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21791)

```diff
-         this.isVerticesDataPresent(jp.i.MatricesWeightsKind) && (this.isVerticesDataPresent(jp.i.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(CY.l.MatricesWeightsKind) && (this.isVerticesDataPresent(CY.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 1627. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21794` → after: `L21794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21794) · [Before (L21794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21794)

```diff
-         const pp = this.getVerticesData(jp.i.MatricesWeightsKind),
+         const YY = this.getVerticesData(CY.l.MatricesWeightsKind),
```

#### 1628. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21804` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21804) · [Before (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21804)

```diff
-         this.setVerticesData(jp.i.MatricesWeightsKind, pp)
+         this.setVerticesData(CY.l.MatricesWeightsKind, YY)
```

#### 1629. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21807-L21808` → after: `L21807-L21808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21807-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21807-L21808) · [Before (L21807-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21807-L21808)

```diff
-         const pp = this.getVerticesData(jp.i.MatricesWeightsExtraKind),
-           op = this.getVerticesData(jp.i.MatricesWeightsKind),
+         const YY = this.getVerticesData(CY.l.MatricesWeightsExtraKind),
+           QY = this.getVerticesData(CY.l.MatricesWeightsKind),
```

#### 1630. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21818` → after: `L21818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21818) · [Before (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21818)

```diff
-         this.setVerticesData(jp.i.MatricesWeightsKind, op), this.setVerticesData(jp.i.MatricesWeightsKind, pp)
+         this.setVerticesData(CY.l.MatricesWeightsKind, QY), this.setVerticesData(CY.l.MatricesWeightsKind, YY)
```

#### 1631. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21821-L21822` → after: `L21821-L21822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21821-L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21821-L21822) · [Before (L21821-L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21821-L21822)

```diff
-         const pp = this.getVerticesData(jp.i.MatricesWeightsExtraKind),
-           op = this.getVerticesData(jp.i.MatricesWeightsKind);
+         const YY = this.getVerticesData(CY.l.MatricesWeightsExtraKind),
+           QY = this.getVerticesData(CY.l.MatricesWeightsKind);
```

#### 1632. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21826` → after: `L21826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21826) · [Before (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21826)

```diff
-           bl: "not skinned"
+           HZ: "not skinned"
```

#### 1633. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21853-L21854` → after: `L21853-L21854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21853-L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21853-L21854) · [Before (L21853-L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21853-L21854)

```diff
-           Ip = this.getVerticesData(jp.i.MatricesIndicesKind),
-           lp = this.getVerticesData(jp.i.MatricesIndicesExtraKind);
+           pY = this.getVerticesData(CY.l.MatricesIndicesKind),
+           ZY = this.getVerticesData(CY.l.MatricesIndicesExtraKind);
```

#### 1634. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21864` → after: `L21864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21864) · [Before (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21864)

```diff
-           bl: "Number of Weights = " + gp / 4 + "\nMaximum influences = " + zp + "\nMissing Weights = " + Tp + "\nNot Sorted = " + Zp + "\nNot Normalized = " + Op + "\nWeightCounts = [" + ap + "]\nNumber of bones = " + Bp + "\nBad Bone Indices = " + bp
+           HZ: "Number of Weights = " + bY / 4 + "\nMaximum influences = " + vY + "\nMissing Weights = " + HY + "\nNot Sorted = " + lY + "\nNot Normalized = " + qY + "\nWeightCounts = [" + VY + "]\nNumber of bones = " + yY + "\nBad Bone Indices = " + fY
```

#### 1635. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21868` → after: `L21868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21868) · [Before (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21868)

```diff
-         const pp = this.rK();
+         const YY = this.F_();
```

#### 1636. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21881` → after: `L21881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21881) · [Before (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21881)

```diff
-             pp.removePendingData(this), pp.Kx || Gp.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${gp}`)
+             YY.removePendingData(this), YY.E1 || tY.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${bY}`)
```

#### 1637. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21889` → after: `L21889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21889) · [Before (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21889)

```diff
-         const op = this.rK().materials;
+         const QY = this.F_().materials;
```

#### 1638. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21893` → after: `L21893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21893) · [Before (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21893)

```diff
-         const Zp = this.rK().multiMaterials;
+         const lY = this.F_().multiMaterials;
```

#### 1639. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21903-L21904` → after: `L21903-L21904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21903-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21903-L21904) · [Before (L21903-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21903-L21904)

```diff
-         if (!this.isVerticesDataPresent(jp.i.PositionKind)) return this;
-         const op = this.Ey.splice(0);
+         if (!this.isVerticesDataPresent(CY.l.PositionKind)) return this;
+         const QY = this.Gw.splice(0);
```

#### 1640. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21906-L21907` → after: `L21906-L21907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21906-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21906-L21907) · [Before (L21906-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21906-L21907)

```diff
-         let gp = this.getVerticesData(jp.i.PositionKind);
-         const Zp = Ip.r.Zero();
+         let bY = this.getVerticesData(CY.l.PositionKind);
+         const lY = pY.l.Zero();
```

#### 1641. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21909-L21912` → after: `L21909-L21912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21909-L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21909-L21912) · [Before (L21909-L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21909-L21912)

```diff
-         for (Tp = 0; Tp < gp.length; Tp += 3) Ip.r.TransformCoordinatesFromFloatsToRef(gp[Tp], gp[Tp + 1], gp[Tp + 2], pp, Zp).toArray(gp, Tp);
-         if (this.setVerticesData(jp.i.PositionKind, gp, this.getVertexBuffer(jp.i.PositionKind).isUpdatable()), this.isVerticesDataPresent(jp.i.NormalKind)) {
-           for (gp = this.getVerticesData(jp.i.NormalKind), Tp = 0; Tp < gp.length; Tp += 3) Ip.r.TransformNormalFromFloatsToRef(gp[Tp], gp[Tp + 1], gp[Tp + 2], pp, Zp).normalize().toArray(gp, Tp);
-           this.setVerticesData(jp.i.NormalKind, gp, this.getVertexBuffer(jp.i.NormalKind).isUpdatable())
+         for (HY = 0; HY < bY.length; HY += 3) pY.l.TransformCoordinatesFromFloatsToRef(bY[HY], bY[HY + 1], bY[HY + 2], YY, lY).toArray(bY, HY);
+         if (this.setVerticesData(CY.l.PositionKind, bY, this.getVertexBuffer(CY.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(CY.l.NormalKind)) {
+           for (bY = this.getVerticesData(CY.l.NormalKind), HY = 0; HY < bY.length; HY += 3) pY.l.TransformNormalFromFloatsToRef(bY[HY], bY[HY + 1], bY[HY + 2], YY, lY).normalize().toArray(bY, HY);
+           this.setVerticesData(CY.l.NormalKind, bY, this.getVertexBuffer(CY.l.NormalKind).isUpdatable())
```

#### 1642. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21914-L21916` → after: `L21914-L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21914-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21914-L21916) · [Before (L21914-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21914-L21916)

```diff
-         if (this.isVerticesDataPresent(jp.i.TangentKind)) {
-           for (gp = this.getVerticesData(jp.i.TangentKind), Tp = 0; Tp < gp.length; Tp += 4) Ip.r.TransformNormalFromFloatsToRef(gp[Tp], gp[Tp + 1], gp[Tp + 2], pp, Zp).normalize().toArray(gp, Tp);
-           this.setVerticesData(jp.i.TangentKind, gp, this.getVertexBuffer(jp.i.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(CY.l.TangentKind)) {
+           for (bY = this.getVerticesData(CY.l.TangentKind), HY = 0; HY < bY.length; HY += 4) pY.l.TransformNormalFromFloatsToRef(bY[HY], bY[HY + 1], bY[HY + 2], YY, lY).normalize().toArray(bY, HY);
+           this.setVerticesData(CY.l.TangentKind, bY, this.getVertexBuffer(CY.l.TangentKind).isUpdatable())
```

#### 1643. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21918` → after: `L21918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21918) · [Before (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21918)

```diff
-         return pp.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.Ey = op, this
+         return YY.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.Gw = QY, this
```

#### 1644. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21940` → after: `L21940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21940) · [Before (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21940)

```diff
-           return fp.source = this, fp.doNotCloneChildren = gp.doNotCloneChildren, fp.clonePhysicsImpostor = gp.clonePhysicsImpostor, fp.cloneThinInstances = gp.cloneThinInstances, new Kp(pp, this.rK(), fp)
+           return RY.source = this, RY.doNotCloneChildren = bY.doNotCloneChildren, RY.clonePhysicsImpostor = bY.clonePhysicsImpostor, RY.cloneThinInstances = bY.cloneThinInstances, new SY(YY, this.F_(), RY)
```

#### 1645. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21942` → after: `L21942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21942) · [Before (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21942)

```diff
-         return new Kp(pp, this.rK(), op, this, gp, Zp)
+         return new SY(YY, this.F_(), QY, this, bY, lY)
```

#### 1646. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21956` → after: `L21956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21956) · [Before (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21956)

```diff
-           const pp = this.rK().meshes;
+           const YY = this.F_().meshes;
```

#### 1647. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21970-L21971` → after: `L21970-L21971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21970-L21971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21970-L21971) · [Before (L21970-L21971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21970-L21971)

```diff
-         const Bp = this.rK();
-         return (0, zp.l)(pp, (pp => {
+         const yY = this.F_();
+         return (0, vY.i)(YY, (YY => {
```

#### 1648. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21974` → after: `L21974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21974) · [Before (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21974)

```diff
-             Bp = this.kU().createCanvas(zp, ap).getContext("2d");
+             yY = this.GK().createCanvas(vY, VY).getContext("2d");
```

#### 1649. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21982-L21989` → after: `L21982-L21989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21982-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21982-L21989) · [Before (L21982-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21982-L21989)

```diff
-         if (!this.isVerticesDataPresent(jp.i.PositionKind) || !this.isVerticesDataPresent(jp.i.NormalKind) || !this.isVerticesDataPresent(jp.i.UVKind)) return Gp.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const ap = this.getVerticesData(jp.i.PositionKind, !0, !0),
-           Bp = this.getVerticesData(jp.i.NormalKind),
-           lp = this.getVerticesData(jp.i.UVKind);
-         let bp = Ip.r.Zero();
-         const Cp = Ip.r.Zero(),
-           ip = Ip.n.Zero();
-         zp = zp || Ip.n.Zero(), Op = Op || new Ip.n(1, 1);
+         if (!this.isVerticesDataPresent(CY.l.PositionKind) || !this.isVerticesDataPresent(CY.l.NormalKind) || !this.isVerticesDataPresent(CY.l.UVKind)) return tY.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const VY = this.getVerticesData(CY.l.PositionKind, !0, !0),
+           yY = this.getVerticesData(CY.l.NormalKind),
+           ZY = this.getVerticesData(CY.l.UVKind);
+         let fY = pY.l.Zero();
+         const FY = pY.l.Zero(),
+           xY = pY.i.Zero();
+         vY = vY || pY.i.Zero(), qY = qY || new pY.i(1, 1);
```

#### 1650. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21991` → after: `L21991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21991) · [Before (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21991)

```diff
-           Ip.r.FromArrayToRef(ap, jp, bp), Ip.r.FromArrayToRef(Bp, jp, Cp), Ip.n.FromArrayToRef(lp, jp / 3 * 2, ip);
+           pY.l.FromArrayToRef(VY, CY, fY), pY.l.FromArrayToRef(yY, CY, FY), pY.i.FromArrayToRef(ZY, CY / 3 * 2, xY);
```

#### 1651. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L21996` → after: `L21996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR21996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L21996) · [Before (L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L21996)

```diff
-         return qp.e.ComputeNormals(ap, this.mZp(), Bp), Dp ? (this.setVerticesData(jp.i.PositionKind, ap), this.setVerticesData(jp.i.NormalKind, Bp), this.setVerticesData(jp.i.UVKind, lp)) : (this.updateVerticesData(jp.i.PositionKind, ap), this.updateVerticesData(jp.i.NormalKind, … [truncated]
+         return oY.b.ComputeNormals(VY, this.FHY(), yY), BY ? (this.setVerticesData(CY.l.PositionKind, VY), this.setVerticesData(CY.l.NormalKind, yY), this.setVerticesData(CY.l.UVKind, ZY)) : (this.updateVerticesData(CY.l.PositionKind, VY), this.updateVerticesData(CY.l.NormalKind, … [truncated]
```

#### 1652. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22003-L22005` → after: `L22003-L22005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22003-L22005) · [Before (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22003-L22005)

```diff
-           const Op = Ip.r.FromArray(op, 3 * pp[zp]),
-             Dp = Ip.r.FromArray(op, 3 * pp[zp + 1]),
-             ap = Ip.r.FromArray(op, 3 * pp[zp + 2]),
+           const qY = pY.l.FromArray(QY, 3 * YY[vY]),
+             BY = pY.l.FromArray(QY, 3 * YY[vY + 1]),
+             VY = pY.l.FromArray(QY, 3 * YY[vY + 2]),
```

#### 1653. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22008` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22008) · [Before (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22008)

```diff
-             bp = Ip.r.Normalize(Ip.r.Cross(Bp, lp));
+             fY = pY.l.Normalize(pY.l.Cross(yY, ZY));
```

#### 1654. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22017` → after: `L22017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22017) · [Before (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22017)

```diff
-           gp = this.mZp(!1, !0),
+           bY = this.FHY(!1, !0),
```

#### 1655. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22026-L22027` → after: `L22026-L22027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22026-L22027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22026-L22027) · [Before (L22026-L22027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22026-L22027)

```diff
-           zp = this.sK(),
-           Op = this.geometry ? this.Ey.slice(0) : [];
+           vY = this.x_(),
+           qY = this.geometry ? this.Gw.slice(0) : [];
```

#### 1656. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22032-L22034` → after: `L22032-L22034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22032-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22032-L22034) · [Before (L22032-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22032-L22034)

```diff
-           if (pp && Dp === jp.i.NormalKind) {
-             const pp = this._getFlattenedNormals(gp, Zp[jp.i.PositionKind]);
-             this.setVerticesData(jp.i.NormalKind, pp, op.isUpdatable(), zp)
+           if (YY && BY === CY.l.NormalKind) {
+             const YY = this._getFlattenedNormals(bY, lY[CY.l.PositionKind]);
+             this.setVerticesData(CY.l.NormalKind, YY, QY.isUpdatable(), vY)
```

#### 1657. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22041` → after: `L22041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22041) · [Before (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22041)

```diff
-             Zp.EZp(Tp(zp, 3));
+             lY.jHY(HY(vY, 3));
```

#### 1658. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22056-L22057` → after: `L22056-L22057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22056-L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22056-L22057) · [Before (L22056-L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22056-L22057)

```diff
-           const pp = Dp.sK();
-           Up.c.AddToMesh(Dp.materialIndex, Dp.indexStart, Dp.indexCount, Dp.indexStart, Dp.indexCount, this).setBoundingInfo(pp)
+           const YY = BY.x_();
+           KY.e.AddToMesh(BY.materialIndex, BY.indexStart, BY.indexCount, BY.indexStart, BY.indexCount, this).setBoundingInfo(YY)
```

#### 1659. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22069` → after: `L22069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22069) · [Before (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22069)

```diff
-         const op = qp.e.ExtractFromMesh(this);
+         const QY = oY.b.ExtractFromMesh(this);
```

#### 1660. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22071` → after: `L22071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22071) · [Before (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22071)

```diff
-         if (pp && this.isVerticesDataPresent(jp.i.NormalKind) && op.normals) {
+         if (YY && this.isVerticesDataPresent(CY.l.NormalKind) && QY.normals) {
```

#### 1661. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22073` → after: `L22073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22073) · [Before (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22073)

```diff
-           this.setVerticesData(jp.i.NormalKind, op.normals, this.isVertexBufferUpdatable(jp.i.NormalKind))
+           this.setVerticesData(CY.l.NormalKind, QY.normals, this.isVertexBufferUpdatable(CY.l.NormalKind))
```

#### 1662. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22078` → after: `L22078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22078) · [Before (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22078)

```diff
-           this.setIndices(op.indices, null, this.isVertexBufferUpdatable(jp.i.PositionKind), !0)
+           this.setIndices(QY.indices, null, this.isVertexBufferUpdatable(CY.l.PositionKind), !0)
```

#### 1663. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22084` → after: `L22084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22084) · [Before (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22084)

```diff
-         const op = qp.e.ExtractFromMesh(this),
+         const QY = oY.b.ExtractFromMesh(this),
```

#### 1664. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22095-L22097` → after: `L22095-L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22095-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22095-L22097) · [Before (L22095-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22095-L22097)

```diff
-           const lp = new Ip.r(0, 0, 0),
-             bp = new Ip.r(0, 0, 0),
-             qp = new Ip.n(0, 0),
+           const ZY = new pY.l(0, 0, 0),
+             fY = new pY.l(0, 0, 0),
+             oY = new pY.i(0, 0),
```

#### 1665. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22123-L22124` → after: `L22123-L22124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22123-L22124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22123-L22124) · [Before (L22123-L22124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22123-L22124)

```diff
-           op.indices = Cp, op.applyToMesh(this, this.isVertexBufferUpdatable(jp.i.PositionKind))
-         } else Gp.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
+           QY.indices = FY, QY.applyToMesh(this, this.isVertexBufferUpdatable(CY.l.PositionKind))
+         } else tY.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
```

#### 1666. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22127` → after: `L22127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22127) · [Before (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22127)

```diff
-         const pp = qp.e.ExtractFromMesh(this),
+         const YY = oY.b.ExtractFromMesh(this),
```

#### 1667. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22136` → after: `L22136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22136) · [Before (L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22136)

```diff
-         if (void 0 === gp || void 0 === Zp || null === gp || null === Zp) Gp.c.Warn("VertexData contains empty entries");
+         if (void 0 === bY || void 0 === lY || null === bY || null === lY) tY.e.Warn("VertexData contains empty entries");
```

#### 1668. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22177` → after: `L22177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22177) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22177)

```diff
-           qp.e.ComputeNormals(Bp, Ip, Fp), pp.positions = Bp, pp.indices = Ip, pp.normals = Fp, null !== op && void 0 !== op && (pp.uvs = lp), null !== Tp && void 0 !== Tp && (pp.colors = bp), null !== zp && void 0 !== zp && (pp.matricesIndices = Cp), null !== Op && void 0 !== Op … [truncated]
+           oY.b.ComputeNormals(yY, pY, PY), YY.positions = yY, YY.indices = pY, YY.normals = PY, null !== QY && void 0 !== QY && (YY.uvs = ZY), null !== HY && void 0 !== HY && (YY.colors = fY), null !== vY && void 0 !== vY && (YY.matricesIndices = FY), null !== qY && void 0 !== qY … [truncated]
```

#### 1669. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22181` → after: `L22181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22181) · [Before (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22181)

```diff
-         throw (0, Pp.h)("InstancedMesh")
+         throw (0, UY.g)("InstancedMesh")
```

#### 1670. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22184` → after: `L22184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22184) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22184)

```diff
-         throw (0, Pp.h)("PhysicsImpostor")
+         throw (0, UY.g)("PhysicsImpostor")
```

#### 1671. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22197-L22198` → after: `L22197-L22198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22197-L22198) · [Before (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22197-L22198)

```diff
-         const op = this.mZp(),
-           gp = this.getVerticesData(jp.i.PositionKind);
+         const QY = this.FHY(),
+           bY = this.getVerticesData(CY.l.PositionKind);
```

#### 1672. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22201` → after: `L22201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22201) · [Before (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22201)

```diff
-         for (let Tp = 0; Tp < gp.length; Tp += 3) Zp.push(Ip.r.FromArray(gp, Tp));
+         for (let HY = 0; HY < bY.length; HY += 3) lY.push(pY.l.FromArray(bY, HY));
```

#### 1673. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22203` → after: `L22203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22203) · [Before (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22203)

```diff
-         return Tp.e.SyncAsyncForLoop(Zp.length, 40, (pp => {
+         return HY.d.SyncAsyncForLoop(lY.length, 40, (YY => {
```

#### 1674. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22215-L22216` → after: `L22215-L22216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22215-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22215-L22216) · [Before (L22215-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22215-L22216)

```diff
-           const gp = this.Ey.slice(0);
-           this.setIndices(op), this.Ey = gp, pp && pp(this)
+           const bY = this.Gw.slice(0);
+           this.setIndices(QY), this.Gw = bY, YY && YY(this)
```

#### 1675. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22221` → after: `L22221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22221) · [Before (L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22221)

```diff
-         pp.name = this.name, pp.id = this.id, pp.uniqueId = this.uniqueId, pp.type = this.getClassName(), Dp.d && Dp.d.HasTags(this) && (pp.tags = Dp.d.GetTags(this)), pp.position = this.position.Dgp(), this.rotationQuaternion ? pp.rotationQuaternion = this.rotationQuaternion.Dgp … [truncated]
+         YY.name = this.name, YY.id = this.id, YY.uniqueId = this.uniqueId, YY.type = this.getClassName(), BY.c && BY.c.HasTags(this) && (YY.tags = BY.c.GetTags(this)), YY.position = this.position.nbY(), this.rotationQuaternion ? YY.rotationQuaternion = this.rotationQuaternion.nbY … [truncated]
```

#### 1676. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22223-L22227` → after: `L22223-L22227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22223-L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22223-L22227) · [Before (L22223-L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22223-L22227)

```diff
-         if (op && this.Ey) {
-           pp.geometryUniqueId = op.uniqueId, pp.geometryId = op.id, pp.Ey = [];
-           for (let op = 0; op < this.Ey.length; op++) {
-             const gp = this.Ey[op];
-             pp.Ey.push({
+         if (QY && this.Gw) {
+           YY.geometryUniqueId = QY.uniqueId, YY.geometryId = QY.id, YY.Gw = [];
+           for (let QY = 0; QY < this.Gw.length; QY++) {
+             const bY = this.Gw[QY];
+             YY.Gw.push({
```

#### 1677. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22236` → after: `L22236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22236) · [Before (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22236)

```diff
-         if (this.material ? this.material.doNotSerialize || (pp.materialUniqueId = this.material.uniqueId, pp.materialId = this.material.id) : (this.material = null, pp.materialUniqueId = this._scene.defaultMaterial.uniqueId, pp.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (YY.materialUniqueId = this.material.uniqueId, YY.materialId = this.material.id) : (this.material = null, YY.materialUniqueId = this._scene.defaultMaterial.uniqueId, YY.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 1678. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22238` → after: `L22238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22238) · [Before (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22238)

```diff
-           op && (pp.physicsMass = op.getParam("qa"), pp.physicsFriction = op.getParam("friction"), pp.physicsRestitution = op.getParam("qa"), pp.physicsImpostor = op.type)
+           QY && (YY.physicsMass = QY.getParam("kB"), YY.physicsFriction = QY.getParam("friction"), YY.physicsRestitution = QY.getParam("kB"), YY.physicsImpostor = QY.type)
```

#### 1679. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22249` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22249) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22249)

```diff
-             rG: op.rG,
+             rT: QY.rT,
```

#### 1680. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22251-L22252` → after: `L22251-L22252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22251-L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22251-L22252) · [Before (L22251-L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22251-L22252)

```diff
-             position: op.position.Dgp(),
-             Al: op.Al.Dgp()
+             position: QY.position.nbY(),
+             KZ: QY.KZ.nbY()
```

#### 1681. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22254` → after: `L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22254) · [Before (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22254)

```diff
-           if (op.parent && op.parent._serializeAsParent(Zp), op.rotationQuaternion ? Zp.rotationQuaternion = op.rotationQuaternion.Dgp() : op.rotation && (Zp.rotation = op.rotation.Dgp()), this.rK()._getComponent(Hp.b.NAME_PHYSICSENGINE)) {
+           if (QY.parent && QY.parent._serializeAsParent(lY), QY.rotationQuaternion ? lY.rotationQuaternion = QY.rotationQuaternion.nbY() : QY.rotation && (lY.rotation = QY.rotation.nbY()), this.F_()._getComponent(NY.d.NAME_PHYSICSENGINE)) {
```

#### 1682. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22256` → after: `L22256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22256) · [Before (L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22256)

```diff
-             pp && (Zp.physicsMass = pp.getParam("qa"), Zp.physicsFriction = pp.getParam("friction"), Zp.physicsRestitution = pp.getParam("qa"), Zp.physicsImpostor = pp.type)
+             YY && (lY.physicsMass = YY.getParam("kB"), lY.physicsFriction = YY.getParam("friction"), lY.physicsRestitution = YY.getParam("kB"), lY.physicsImpostor = YY.type)
```

#### 1683. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22258` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22258) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22258)

```diff
-           op.metadata && (Zp.metadata = op.metadata), op.actionManager && (Zp.actions = op.actionManager.serialize(op.name)), pp.instances.push(Zp), cp.d.AppendSerializedAnimations(op, Zp), Zp.tl = op.serializeAnimationRanges()
+           QY.metadata && (lY.metadata = QY.metadata), QY.actionManager && (lY.actions = QY.actionManager.serialize(QY.name)), YY.instances.push(lY), WY.e.AppendSerializedAnimations(QY, lY), lY.TZ = QY.serializeAnimationRanges()
```

#### 1684. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22264` → after: `L22264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22264) · [Before (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22264)

```diff
-             enablePicking: this.hZp
+             enablePicking: this.cHY
```

#### 1685. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22274` → after: `L22274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22274) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22274)

```diff
-         return cp.d.AppendSerializedAnimations(this, pp), pp.tl = this.serializeAnimationRanges(), pp.layerMask = this.layerMask, pp.alphaIndex = this.alphaIndex, pp.hasVertexAlpha = this.hasVertexAlpha, pp.overlayAlpha = this.overlayAlpha, pp.overlayColor = this.overlayColor.Dgp … [truncated]
+         return WY.e.AppendSerializedAnimations(this, YY), YY.TZ = this.serializeAnimationRanges(), YY.layerMask = this.layerMask, YY.alphaIndex = this.alphaIndex, YY.hasVertexAlpha = this.hasVertexAlpha, YY.overlayAlpha = this.overlayAlpha, YY.overlayColor = this.overlayColor.nbY … [truncated]
```

#### 1686. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22281` → after: `L22281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22281) · [Before (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22281)

```diff
-           if (pp.vertexCount !== this.getTotalVertices()) return Gp.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (YY.vertexCount !== this.getTotalVertices()) return tY.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
```

#### 1687. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22286-L22287` → after: `L22286-L22287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22286-L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22286-L22287) · [Before (L22286-L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22286-L22287)

```diff
-             if (!Zp) return void Gp.c.Error("Invalid morph target. Target must have positions.");
-             this.geometry.setVerticesData(jp.i.PositionKind + op, Zp, !1, 3);
+             if (!lY) return void tY.e.Error("Invalid morph target. Target must have positions.");
+             this.geometry.setVerticesData(CY.l.PositionKind + QY, lY, !1, 3);
```

#### 1688. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22289` → after: `L22289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22289) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22289)

```diff
-             Tp && this.geometry.setVerticesData(jp.i.NormalKind + op, Tp, !1, 3);
+             HY && this.geometry.setVerticesData(CY.l.NormalKind + QY, HY, !1, 3);
```

#### 1689. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22291` → after: `L22291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22291) · [Before (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22291)

```diff
-             zp && this.geometry.setVerticesData(jp.i.TangentKind + op, zp, !1, 3);
+             vY && this.geometry.setVerticesData(CY.l.TangentKind + QY, vY, !1, 3);
```

#### 1690. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22293` → after: `L22293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22293) · [Before (L22293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22293)

```diff
-             Op && this.geometry.setVerticesData(jp.i.UVKind + "_" + op, Op, !1, 2);
+             qY && this.geometry.setVerticesData(CY.l.UVKind + "_" + QY, qY, !1, 2);
```

#### 1691. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22295` → after: `L22295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22295) · [Before (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22295)

```diff
-             Dp && this.geometry.setVerticesData(jp.i.UV2Kind + "_" + op, Dp, !1, 2);
+             BY && this.geometry.setVerticesData(CY.l.UV2Kind + "_" + QY, BY, !1, 2);
```

#### 1692. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22297` → after: `L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22297) · [Before (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22297)

```diff
-             ap && this.geometry.setVerticesData(jp.i.ColorKind + op, ap, !1, 4)
+             VY && this.geometry.setVerticesData(CY.l.ColorKind + QY, VY, !1, 4)
```

#### 1693. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22301` → after: `L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22301) · [Before (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22301)

```diff
-           for (; this.geometry.isVerticesDataPresent(jp.i.PositionKind + pp);) this.geometry.removeVerticesData(jp.i.PositionKind + pp), this.geometry.isVerticesDataPresent(jp.i.NormalKind + pp) && this.geometry.removeVerticesData(jp.i.NormalKind + pp), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(CY.l.PositionKind + YY);) this.geometry.removeVerticesData(CY.l.PositionKind + YY), this.geometry.isVerticesDataPresent(CY.l.NormalKind + YY) && this.geometry.removeVerticesData(CY.l.NormalKind + YY), this.geometry.isVerticesDa … [truncated]
```

#### 1694. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22306` → after: `L22306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22306) · [Before (L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22306)

```diff
-         if (pp.type && "LinesMesh" === pp.type ? Zp = Kp._LinesMeshParser(pp, op) : pp.type && "GroundMesh" === pp.type ? Zp = Kp._GroundMeshParser(pp, op) : pp.type && "GoldbergMesh" === pp.type ? Zp = Kp._GoldbergMeshParser(pp, op) : pp.type && "GreasedLineMesh" === pp.type ? Z … [truncated]
+         if (YY.type && "LinesMesh" === YY.type ? lY = SY._LinesMeshParser(YY, QY) : YY.type && "GroundMesh" === YY.type ? lY = SY._GroundMeshParser(YY, QY) : YY.type && "GoldbergMesh" === YY.type ? lY = SY._GoldbergMeshParser(YY, QY) : YY.type && "GreasedLineMesh" === YY.type ? l … [truncated]
```

#### 1695. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22309` → after: `L22309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22309) · [Before (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22309)

```diff
-               Tp = (0, wp.e)("BABYLON.Animation");
+               HY = (0, EY.d)("BABYLON.Animation");
```

#### 1696. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22322` → after: `L22322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22322) · [Before (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22322)

```diff
-             if (gp.id && (Tp.id = gp.id), Dp.d && (gp.tags ? Dp.d.AddTagsTo(Tp, gp.tags) : Dp.d.AddTagsTo(Tp, pp.tags)), Tp.position = Ip.r.FromArray(gp.position), void 0 !== gp.metadata && (Tp.metadata = gp.metadata), void 0 !== gp.parentId && (Tp._waitingParentId = gp.parentId) … [truncated]
+             if (bY.id && (HY.id = bY.id), BY.c && (bY.tags ? BY.c.AddTagsTo(HY, bY.tags) : BY.c.AddTagsTo(HY, YY.tags)), HY.position = pY.l.FromArray(bY.position), void 0 !== bY.metadata && (HY.metadata = bY.metadata), void 0 !== bY.parentId && (HY._waitingParentId = bY.parentId) … [truncated]
```

#### 1697. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22325` → after: `L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22325) · [Before (L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22325)

```diff
-                   Zp = (0, wp.e)("BABYLON.Animation");
+                   lY = (0, EY.d)("BABYLON.Animation");
```

#### 1698. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22333` → after: `L22333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22333) · [Before (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22333)

```diff
-           if (Zp.hZp = !!op.enablePicking, op.matrixData ? (Zp.nG("matrix", new Float32Array(op.matrixData), 16, !1), Zp._thinInstanceDataStorage.matrixBufferSize = op.matrixBufferSize, Zp._thinInstanceDataStorage.instancesCount = op.instancesCount) : Zp._thinInstanceDataStorage. … [truncated]
+           if (lY.cHY = !!QY.enablePicking, QY.matrixData ? (lY.aT("matrix", new Float32Array(QY.matrixData), 16, !1), lY._thinInstanceDataStorage.matrixBufferSize = QY.matrixBufferSize, lY._thinInstanceDataStorage.instancesCount = QY.instancesCount) : lY._thinInstanceDataStorage. … [truncated]
```

#### 1699. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22335` → after: `L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22335) · [Before (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22335)

```diff
-             for (const pp in op.data) Zp.nG(pp, new Float32Array(op.data[pp]), op.strides[pp], !1), Zp._userThinInstanceBuffersStorage.sizes[pp] = op.sizes[pp]
+             for (const YY in QY.data) lY.aT(YY, new Float32Array(QY.data[YY]), QY.strides[YY], !1), lY._userThinInstanceBuffersStorage.sizes[YY] = QY.sizes[YY]
```

#### 1700. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22343` → after: `L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22343) · [Before (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22343)

```diff
-           const op = this.getVerticesData(jp.i.PositionKind);
+           const QY = this.getVerticesData(CY.l.PositionKind);
```

#### 1701. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22345` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22345) · [Before (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22345)

```diff
-           pp._sourcePositions = new Float32Array(op), this.isVertexBufferUpdatable(jp.i.PositionKind) || this.setVerticesData(jp.i.PositionKind, op, !0)
+           YY._sourcePositions = new Float32Array(QY), this.isVertexBufferUpdatable(CY.l.PositionKind) || this.setVerticesData(CY.l.PositionKind, QY, !0)
```

#### 1702. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22352` → after: `L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22352) · [Before (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22352)

```diff
-           const op = this.getVerticesData(jp.i.NormalKind);
+           const QY = this.getVerticesData(CY.l.NormalKind);
```

#### 1703. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22354` → after: `L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22354) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22354)

```diff
-           pp._sourceNormals = new Float32Array(op), this.isVertexBufferUpdatable(jp.i.NormalKind) || this.setVerticesData(jp.i.NormalKind, op, !0)
+           YY._sourceNormals = new Float32Array(QY), this.isVertexBufferUpdatable(CY.l.NormalKind) || this.setVerticesData(CY.l.NormalKind, QY, !0)
```

#### 1704. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22360-L22364` → after: `L22360-L22364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22360-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22360-L22364) · [Before (L22360-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22360-L22364)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.rK().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.rK().getFrameId(), !this.isVerticesDataPresent(jp.i.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(jp.i.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(jp.i.MatricesWeightsKind)) return this;
-         const op = this.isVerticesDataPresent(jp.i.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.F_().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.F_().getFrameId(), !this.isVerticesDataPresent(CY.l.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(CY.l.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(CY.l.MatricesWeightsKind)) return this;
+         const QY = this.isVerticesDataPresent(CY.l.NormalKind),
```

#### 1705. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22367-L22368` → after: `L22367-L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22367-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22367-L22368) · [Before (L22367-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22367-L22368)

```diff
-           const pp = this.Ey.slice();
-           this.setPositionsForCPUSkinning(), this.Ey = pp
+           const YY = this.Gw.slice();
+           this.setPositionsForCPUSkinning(), this.Gw = YY
```

#### 1706. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22371` → after: `L22371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22371) · [Before (L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22371)

```diff
-         let Zp = this.getVerticesData(jp.i.PositionKind);
+         let lY = this.getVerticesData(CY.l.PositionKind);
```

#### 1707. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22374` → after: `L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22374) · [Before (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22374)

```diff
-         let Tp = this.getVerticesData(jp.i.NormalKind);
+         let HY = this.getVerticesData(CY.l.NormalKind);
```

#### 1708. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22379-L22380` → after: `L22379-L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22379-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22379-L22380) · [Before (L22379-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22379-L22380)

```diff
-         const zp = this.getVerticesData(jp.i.MatricesIndicesKind),
-           Op = this.getVerticesData(jp.i.MatricesWeightsKind);
+         const vY = this.getVerticesData(CY.l.MatricesIndicesKind),
+           qY = this.getVerticesData(CY.l.MatricesWeightsKind);
```

#### 1709. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22383-L22384` → after: `L22383-L22384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22383-L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22383-L22384) · [Before (L22383-L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22383-L22384)

```diff
-           ap = Dp ? this.getVerticesData(jp.i.MatricesIndicesExtraKind) : null,
-           Bp = Dp ? this.getVerticesData(jp.i.MatricesWeightsExtraKind) : null,
+           VY = BY ? this.getVerticesData(CY.l.MatricesIndicesExtraKind) : null,
+           yY = BY ? this.getVerticesData(CY.l.MatricesWeightsExtraKind) : null,
```

#### 1710. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22386-L22388` → after: `L22386-L22388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22386-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22386-L22388) · [Before (L22386-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22386-L22388)

```diff
-           bp = Ip.r.Zero(),
-           qp = new Ip.c,
-           Cp = new Ip.c;
+           fY = pY.l.Zero(),
+           oY = new pY.d,
+           FY = new pY.d;
```

#### 1711. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22392` → after: `L22392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22392) · [Before (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22392)

```diff
-           for (ip = 0; ip < 4; ip++) pp = Op[Up + ip], pp > 0 && (Ip.c.FromFloat32ArrayToRefScaled(lp, Math.floor(16 * zp[Up + ip]), pp, Cp), qp.addToSelf(Cp));
+           for (xY = 0; xY < 4; xY++) YY = qY[KY + xY], YY > 0 && (pY.d.FromFloat32ArrayToRefScaled(ZY, Math.floor(16 * vY[KY + xY]), YY, FY), oY.addToSelf(FY));
```

#### 1712. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22394-L22395` → after: `L22394-L22395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22394-L22395) · [Before (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22394-L22395)

```diff
-             for (ip = 0; ip < 4; ip++) pp = Bp[Up + ip], pp > 0 && (Ip.c.FromFloat32ArrayToRefScaled(lp, Math.floor(16 * ap[Up + ip]), pp, Cp), qp.addToSelf(Cp));
-           Ip.r.TransformCoordinatesFromFloatsToRef(gp._sourcePositions[jp], gp._sourcePositions[jp + 1], gp._sourcePositions[jp + 2], qp, bp), bp.toArray(Zp, jp), op && (Ip.r.TransformNormalFromFloatsToRef(gp._sourceNormals[jp], gp._sourceNormals[jp + 1], gp._sourceNormals[jp + 2 … [truncated]
+             for (xY = 0; xY < 4; xY++) YY = yY[KY + xY], YY > 0 && (pY.d.FromFloat32ArrayToRefScaled(ZY, Math.floor(16 * VY[KY + xY]), YY, FY), oY.addToSelf(FY));
+           pY.l.TransformCoordinatesFromFloatsToRef(bY._sourcePositions[CY], bY._sourcePositions[CY + 1], bY._sourcePositions[CY + 2], oY, fY), fY.toArray(lY, CY), QY && (pY.l.TransformNormalFromFloatsToRef(bY._sourceNormals[CY], bY._sourceNormals[CY + 1], bY._sourceNormals[CY + 2 … [truncated]
```

#### 1713. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22397` → after: `L22397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22397) · [Before (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22397)

```diff
-         return this.updateVerticesData(jp.i.PositionKind, Zp), op && this.updateVerticesData(jp.i.NormalKind, Tp), this
+         return this.updateVerticesData(CY.l.PositionKind, lY), QY && this.updateVerticesData(CY.l.NormalKind, HY), this
```

#### 1714. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22403` → after: `L22403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22403) · [Before (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22403)

```diff
-           const pp = Zp.sK().boundingBox;
+           const YY = lY.x_().boundingBox;
```

#### 1715. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22410-L22411` → after: `L22410-L22411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22410-L22411) · [Before (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22410-L22411)

```diff
-           min: Ip.r.Zero(),
-           max: Ip.r.Zero()
+           min: pY.l.Zero(),
+           max: pY.l.Zero()
```

#### 1716. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22416` → after: `L22416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22416) · [Before (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22416)

```diff
-         return Ip.r.Center(op.min, op.max)
+         return pY.l.Center(QY.min, QY.max)
```

#### 1717. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22424` → after: `L22424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22424) · [Before (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22424)

```diff
-         return (0, ap.m)(Kp._MergeMeshesCoroutine(pp, op, gp, Zp, Tp, zp, !1))
+         return (0, VY.h)(SY._MergeMeshesCoroutine(YY, QY, bY, lY, HY, vY, !1))
```

#### 1718. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22432` → after: `L22432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22432) · [Before (L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22432)

```diff
-         return await (0, ap.k)(Kp._MergeMeshesCoroutine(pp, op, gp, Zp, Tp, zp, !0), (0, ap.e)())
+         return await (0, VY.g)(SY._MergeMeshesCoroutine(YY, QY, bY, lY, HY, vY, !0), (0, VY.d)())
```

#### 1719. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22445` → after: `L22445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22445) · [Before (L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22445)

```diff
-             if (gp += pp[op].getTotalVertices(), gp >= 65536) return Gp.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+             if (bY += YY[QY].getTotalVertices(), bY >= 65536) return tY.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
```

#### 1720. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22455-L22456` → after: `L22455-L22456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22455-L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22455-L22456) · [Before (L22455-L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22455-L22456)

```diff
-           if (gp.jgp) return Gp.c.Warn("Cannot merge instance meshes."), null;
-           if (bp !== gp.sideOrientation) return Gp.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (bY.SbY) return tY.e.Warn("Cannot merge instance meshes."), null;
+           if (fY !== bY.sideOrientation) return tY.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
```

#### 1721. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22463-L22466` → after: `L22463-L22466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22463-L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22463-L22466) · [Before (L22463-L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22463-L22466)

```diff
-                   for (let pp = 0; pp < op.QZp.length; pp++) Bp.indexOf(op.QZp[pp]) < 0 && Bp.push(op.QZp[pp]);
-                   for (let Zp = 0; Zp < gp.Ey.length; Zp++) Ip.push(Bp.indexOf(op.QZp[gp.Ey[Zp].materialIndex])), lp.push({
-                     start: pp + gp.Ey[Zp].indexStart,
-                     count: gp.Ey[Zp].indexCount
+                   for (let YY = 0; YY < QY.rHY.length; YY++) yY.indexOf(QY.rHY[YY]) < 0 && yY.push(QY.rHY[YY]);
+                   for (let lY = 0; lY < bY.Gw.length; lY++) pY.push(yY.indexOf(QY.rHY[bY.Gw[lY].materialIndex])), ZY.push({
+                     start: YY + bY.Gw[lY].indexStart,
+                     count: bY.Gw[lY].indexCount
```

#### 1722. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22470-L22472` → after: `L22470-L22472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22470-L22472) · [Before (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22470-L22472)

```diff
-                   for (let Zp = 0; Zp < gp.Ey.length; Zp++) Ip.push(Bp.indexOf(op)), lp.push({
-                     start: pp + gp.Ey[Zp].indexStart,
-                     count: gp.Ey[Zp].indexCount
+                   for (let lY = 0; lY < bY.Gw.length; lY++) pY.push(yY.indexOf(QY)), ZY.push({
+                     start: YY + bY.Gw[lY].indexStart,
+                     count: bY.Gw[lY].indexCount
```

#### 1723. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22476-L22478` → after: `L22476-L22478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22476-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22476-L22478) · [Before (L22476-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22476-L22478)

```diff
-                 for (let op = 0; op < gp.Ey.length; op++) Ip.push(0), lp.push({
-                   start: pp + gp.Ey[op].indexStart,
-                   count: gp.Ey[op].indexCount
+                 for (let QY = 0; QY < bY.Gw.length; QY++) pY.push(0), ZY.push({
+                   start: YY + bY.Gw[QY].indexStart,
+                   count: bY.Gw[QY].indexCount
```

#### 1724. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22498` → after: `L22498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22498) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22498)

```diff
-               vertexData: qp.e.ExtractFromMesh(pp, !1, !1),
+               vertexData: oY.b.ExtractFromMesh(YY, !1, !1),
```

#### 1725. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22513` → after: `L22513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22513) · [Before (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22513)

```diff
-         Tp || (Tp = new Kp(ap.name + "_merged", ap.rK()));
+         HY || (HY = new SY(VY.name + "_merged", VY.F_()));
```

#### 1726. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22520-L22521` → after: `L22520-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22520-L22521) · [Before (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22520-L22521)

```diff
-           for (Tp.releaseSubMeshes(), op = 0; op < lp.length;) Up.c.CreateFromIndices(0, lp[op].start, lp[op].count, Tp, void 0, !1), op++;
-           for (const pp of Tp.Ey) pp.refreshBoundingInfo();
+           for (HY.releaseSubMeshes(), QY = 0; QY < ZY.length;) KY.e.CreateFromIndices(0, ZY[QY].start, ZY[QY].count, HY, void 0, !1), QY++;
+           for (const YY of HY.Gw) YY.refreshBoundingInfo();
```

#### 1727. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22525-L22527` → after: `L22525-L22527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22525-L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22525-L22527) · [Before (L22525-L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22525-L22527)

```diff
-           const pp = new Vp(ap.name + "_merged", ap.rK());
-           pp.QZp = Bp;
-           for (let op = 0; op < Tp.Ey.length; op++) Tp.Ey[op].materialIndex = Ip[op];
+           const YY = new GY(VY.name + "_merged", VY.F_());
+           YY.rHY = yY;
+           for (let QY = 0; QY < HY.Gw.length; QY++) HY.Gw[QY].materialIndex = pY[QY];
```

#### 1728. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22532` → after: `L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22532) · [Before (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22532)

```diff
-       HZp(pp) {
+       AHY(YY) {
```

#### 1729. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22535` → after: `L22535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22535) · [Before (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22535)

```diff
-       YZp(pp) {
+       mHY(YY) {
```

#### 1730. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22546` → after: `L22546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22546) · [Before (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22546)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === rp.b.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === eY.e.CounterClockWiseSideOrientation
```

#### 1731. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22549-L22550` → after: `L22549-L22550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22549-L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22549-L22550) · [Before (L22549-L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22549-L22550)

```diff
-         const op = this.rK();
-         return op.forcePointsCloud ? rp.b.PointFillMode : op.forceWireframe ? rp.b.WireFrameFillMode : this.overrideRenderingFillMode ?? pp
+         const QY = this.F_();
+         return QY.forcePointsCloud ? eY.e.PointFillMode : QY.forceWireframe ? eY.e.WireFrameFillMode : this.overrideRenderingFillMode ?? YY
```

#### 1732. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22631-L22632` → after: `L22631-L22632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22631-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22631-L22632) · [Before (L22631-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22631-L22632)

```diff
-     Kp.FRONTSIDE = qp.e.FRONTSIDE, Kp.BACKSIDE = qp.e.BACKSIDE, Kp.DOUBLESIDE = qp.e.DOUBLESIDE, Kp.DEFAULTSIDE = qp.e.DEFAULTSIDE, Kp.NO_CAP = 0, Kp.CAP_START = 1, Kp.CAP_END = 2, Kp.CAP_ALL = 3, Kp.NO_FLIP = 0, Kp.FLIP_TILE = 1, Kp.ROTATE_TILE = 2, Kp.FLIP_ROW = 3, Kp.ROTATE_RO … [truncated]
-       throw (0, Pp.h)("GroundMesh")
+     SY.FRONTSIDE = oY.b.FRONTSIDE, SY.BACKSIDE = oY.b.BACKSIDE, SY.DOUBLESIDE = oY.b.DOUBLESIDE, SY.DEFAULTSIDE = oY.b.DEFAULTSIDE, SY.NO_CAP = 0, SY.CAP_START = 1, SY.CAP_END = 2, SY.CAP_ALL = 3, SY.NO_FLIP = 0, SY.FLIP_TILE = 1, SY.ROTATE_TILE = 2, SY.FLIP_ROW = 3, SY.ROTATE_RO … [truncated]
+       throw (0, UY.g)("GroundMesh")
```

#### 1733. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22634` → after: `L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22634) · [Before (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22634)

```diff
-       throw (0, Pp.h)("GoldbergMesh")
+       throw (0, UY.g)("GoldbergMesh")
```

#### 1734. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22636` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22636) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22636)

```diff
-       throw (0, Pp.h)("LinesMesh")
+       throw (0, UY.g)("LinesMesh")
```

#### 1735. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22638` → after: `L22638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22638) · [Before (L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22638)

```diff
-       throw (0, Pp.h)("GreasedLineMesh")
+       throw (0, UY.g)("GreasedLineMesh")
```

#### 1736. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22640` → after: `L22640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22640) · [Before (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22640)

```diff
-       throw (0, Pp.h)("GreasedLineRibbonMesh")
+       throw (0, UY.g)("GreasedLineRibbonMesh")
```

#### 1737. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22642` → after: `L22642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22642) · [Before (L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22642)

```diff
-       throw (0, Pp.h)("TrailMesh")
+       throw (0, UY.g)("TrailMesh")
```

#### 1738. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22644` → after: `L22644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22644) · [Before (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22644)

```diff
-       throw (0, Pp.h)("GaussianSplattingMesh")
+       throw (0, UY.g)("GaussianSplattingMesh")
```

#### 1739. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22646` → after: `L22646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22646) · [Before (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22646)

```diff
-       throw (0, Pp.h)("GaussianSplattingPartProxyMesh")
+       throw (0, UY.g)("GaussianSplattingPartProxyMesh")
```

#### 1740. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22648` → after: `L22648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22648) · [Before (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22648)

```diff
-       throw (0, Pp.h)("GaussianSplattingCompoundMesh")
+       throw (0, UY.g)("GaussianSplattingCompoundMesh")
```

#### 1741. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22653-L22654` → after: `L22653-L22654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22653-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22653-L22654) · [Before (L22653-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22653-L22654)

```diff
-       Np || (Np = !0, (0, wp.g)("BABYLON.Mesh", Kp))
-     }(vp = Kp.prototype).xZp ?? (vp.xZp = (0, Pp.f)("Mesh", "xZp")), (Sp = Kp.prototype).simplify ?? (Sp.simplify = (0, Pp.f)("Mesh", "simplify")), (Rp = Kp.prototype).thinInstanceAdd ?? (Rp.thinInstanceAdd = (0, Pp.f)("Mesh", "thinInstanceAdd")), (Fp = Kp.prototype).thinInstance … [truncated]
+       JY || (JY = !0, (0, EY.h)("BABYLON.Mesh", SY))
+     }(AY = SY.prototype).PHY ?? (AY.PHY = (0, UY.e)("Mesh", "PHY")), (LY = SY.prototype).simplify ?? (LY.simplify = (0, UY.e)("Mesh", "simplify")), (mY = SY.prototype).thinInstanceAdd ?? (mY.thinInstanceAdd = (0, UY.e)("Mesh", "thinInstanceAdd")), (PY = SY.prototype).thinInstance … [truncated]
```

#### 1742. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22656` → after: `L22656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22656) · [Before (L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22656)

```diff
-   42764: (pp, op, gp) => {
+   43015: (YY, QY, bY) => {
```

#### 1743. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22658` → after: `L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22658) · [Before (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22658)

```diff
-       e: () => qp
+       b: () => oY
```

#### 1744. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22660-L22669` → after: `L22660-L22669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22660-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22660-L22669) · [Before (L22660-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22660-L22669)

```diff
-     var Zp = gp(42356),
-       Tp = gp(42311),
-       zp = gp(42482),
-       Op = gp(42190),
-       Dp = gp(42390),
-       ap = gp(42162),
-       Bp = gp(42358),
-       Ip = gp(42758),
-       lp = gp(42411),
-       bp = gp(42655);
+     var lY = bY(42610),
+       HY = bY(42582),
+       vY = bY(42751),
+       qY = bY(42479),
+       BY = bY(42659),
+       VY = bY(42441),
+       yY = bY(42618),
+       pY = bY(43011),
+       ZY = bY(42674),
+       fY = bY(42913);
```

#### 1745. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22676` → after: `L22676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22676) · [Before (L22676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22676)

```diff
-           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Ip.h)(this._applyToCoroutine.bind(this)), this.uniqueId = pp._UniqueIdGenerator, pp._UniqueIdGenerator++
+           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, pY.f)(this._applyToCoroutine.bind(this)), this.uniqueId = YY._UniqueIdGenerator, YY._UniqueIdGenerator++
```

#### 1746. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22679-L22680` → after: `L22679-L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22679-L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22679-L22680) · [Before (L22679-L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22679-L22680)

```diff
-           switch (pp.length || ap.c.Warn(`Setting vertex data kind '${op}' with an empty array`), op) {
-             case zp.i.PositionKind:
+           switch (YY.length || VY.e.Warn(`Setting vertex data kind '${QY}' with an empty array`), QY) {
+             case vY.l.PositionKind:
```

#### 1747. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22683` → after: `L22683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22683) · [Before (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22683)

```diff
-             case zp.i.NormalKind:
+             case vY.l.NormalKind:
```

#### 1748. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22686` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22686) · [Before (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22686)

```diff
-             case zp.i.TangentKind:
+             case vY.l.TangentKind:
```

#### 1749. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22689` → after: `L22689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22689) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22689)

```diff
-             case zp.i.UVKind:
+             case vY.l.UVKind:
```

#### 1750. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22692` → after: `L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22692) · [Before (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22692)

```diff
-             case zp.i.UV2Kind:
+             case vY.l.UV2Kind:
```

#### 1751. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22695` → after: `L22695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22695) · [Before (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22695)

```diff
-             case zp.i.UV3Kind:
+             case vY.l.UV3Kind:
```

#### 1752. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22698` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22698) · [Before (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22698)

```diff
-             case zp.i.UV4Kind:
+             case vY.l.UV4Kind:
```

#### 1753. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22701` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22701) · [Before (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22701)

```diff
-             case zp.i.UV5Kind:
+             case vY.l.UV5Kind:
```

#### 1754. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22704` → after: `L22704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22704) · [Before (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22704)

```diff
-             case zp.i.UV6Kind:
+             case vY.l.UV6Kind:
```

#### 1755. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22707` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22707) · [Before (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22707)

```diff
-             case zp.i.ColorKind:
+             case vY.l.ColorKind:
```

#### 1756. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22710` → after: `L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22710) · [Before (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22710)

```diff
-             case zp.i.MatricesIndicesKind:
+             case vY.l.MatricesIndicesKind:
```

#### 1757. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22713` → after: `L22713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22713) · [Before (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22713)

```diff
-             case zp.i.MatricesWeightsKind:
+             case vY.l.MatricesWeightsKind:
```

#### 1758. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22716` → after: `L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22716) · [Before (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22716)

```diff
-             case zp.i.MatricesIndicesExtraKind:
+             case vY.l.MatricesIndicesExtraKind:
```

#### 1759. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22719` → after: `L22719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22719) · [Before (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22719)

```diff
-             case zp.i.MatricesWeightsExtraKind:
+             case vY.l.MatricesWeightsExtraKind:
```

#### 1760. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22737` → after: `L22737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22737) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22737)

```diff
-           if (this.positions && (pp.setVerticesData(zp.i.PositionKind, this.positions, op), gp && (yield)), this.normals && (pp.setVerticesData(zp.i.NormalKind, this.normals, op), gp && (yield)), this.tangents && (pp.setVerticesData(zp.i.TangentKind, this.tangents, op), gp && (yi … [truncated]
+           if (this.positions && (YY.setVerticesData(vY.l.PositionKind, this.positions, QY), bY && (yield)), this.normals && (YY.setVerticesData(vY.l.NormalKind, this.normals, QY), bY && (yield)), this.tangents && (YY.setVerticesData(vY.l.TangentKind, this.tangents, QY), bY && (yi … [truncated]
```

#### 1761. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22739` → after: `L22739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22739) · [Before (L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22739)

```diff
-             pp.setVerticesData(zp.i.ColorKind, this.colors, op, Zp), this.hasVertexAlpha && void 0 !== pp.hasVertexAlpha && (pp.hasVertexAlpha = !0), gp && (yield)
+             YY.setVerticesData(vY.l.ColorKind, this.colors, QY, lY), this.hasVertexAlpha && void 0 !== YY.hasVertexAlpha && (YY.hasVertexAlpha = !0), bY && (yield)
```

#### 1762. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22741` → after: `L22741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22741) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22741)

```diff
-           if (this.matricesIndices && (pp.setVerticesData(zp.i.MatricesIndicesKind, this.matricesIndices, op), gp && (yield)), this.matricesWeights && (pp.setVerticesData(zp.i.MatricesWeightsKind, this.matricesWeights, op), gp && (yield)), this.matricesIndicesExtra && (pp.setVert … [truncated]
+           if (this.matricesIndices && (YY.setVerticesData(vY.l.MatricesIndicesKind, this.matricesIndices, QY), bY && (yield)), this.matricesWeights && (YY.setVerticesData(vY.l.MatricesWeightsKind, this.matricesWeights, QY), bY && (yield)), this.matricesIndicesExtra && (YY.setVert … [truncated]
```

#### 1763. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22743-L22744` → after: `L22743-L22744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22743-L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22743-L22744) · [Before (L22743-L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22743-L22744)

```diff
-             op.Ey = [];
-             for (const pp of this.materialInfos) new bp.c(pp.materialIndex, pp.verticesStart, pp.verticesCount, pp.indexStart, pp.indexCount, op)
+             QY.Gw = [];
+             for (const YY of this.materialInfos) new fY.e(YY.materialIndex, YY.verticesStart, YY.verticesCount, YY.indexStart, YY.indexCount, QY)
```

#### 1764. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22749` → after: `L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22749) · [Before (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22749)

```diff
-           return this.positions && pp.updateVerticesData(zp.i.PositionKind, this.positions, op, gp), this.normals && pp.updateVerticesData(zp.i.NormalKind, this.normals, op, gp), this.tangents && pp.updateVerticesData(zp.i.TangentKind, this.tangents, op, gp), this.uvs && pp.updat … [truncated]
+           return this.positions && YY.updateVerticesData(vY.l.PositionKind, this.positions, QY, bY), this.normals && YY.updateVerticesData(vY.l.NormalKind, this.normals, QY, bY), this.tangents && YY.updateVerticesData(vY.l.TangentKind, this.tangents, QY, bY), this.uvs && YY.updat … [truncated]
```

#### 1765. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22754-L22756` → after: `L22754-L22756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22754-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22754-L22756) · [Before (L22754-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22754-L22756)

```diff
-           const zp = Tp.l.Gy[0],
-             Op = Tp.l.Gy[1];
-           for (let Dp = gp; Dp < gp + Zp; Dp += 3) Tp.r.FromArrayToRef(pp, Dp, zp), Tp.r.TransformCoordinatesToRef(zp, op, Op), pp[Dp] = Op.x, pp[Dp + 1] = Op.y, pp[Dp + 2] = Op.z
+           const vY = HY.h.Rm[0],
+             qY = HY.h.Rm[1];
+           for (let BY = bY; BY < bY + lY; BY += 3) HY.l.FromArrayToRef(YY, BY, vY), HY.l.TransformCoordinatesToRef(vY, QY, qY), YY[BY] = qY.x, YY[BY + 1] = qY.y, YY[BY + 2] = qY.z
```

#### 1766. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22761-L22763` → after: `L22761-L22763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22761-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22761-L22763) · [Before (L22761-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22761-L22763)

```diff
-           const zp = Tp.l.Gy[0],
-             Op = Tp.l.Gy[1];
-           for (let Dp = gp; Dp < gp + Zp; Dp += 3) Tp.r.FromArrayToRef(pp, Dp, zp), Tp.r.TransformNormalToRef(zp, op, Op), pp[Dp] = Op.x, pp[Dp + 1] = Op.y, pp[Dp + 2] = Op.z
+           const vY = HY.h.Rm[0],
+             qY = HY.h.Rm[1];
+           for (let BY = bY; BY < bY + lY; BY += 3) HY.l.FromArrayToRef(YY, BY, vY), HY.l.TransformNormalToRef(vY, QY, qY), YY[BY] = qY.x, YY[BY + 1] = qY.y, YY[BY + 2] = qY.z
```

#### 1767. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22768-L22770` → after: `L22768-L22770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22768-L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22768-L22770) · [Before (L22768-L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22768-L22770)

```diff
-           const zp = Tp.l.Vector4[0],
-             Op = Tp.l.Vector4[1];
-           for (let Dp = gp; Dp < gp + Zp; Dp += 4) Tp.s.FromArrayToRef(pp, Dp, zp), Tp.s.TransformNormalToRef(zp, op, Op), pp[Dp] = Op.x, pp[Dp + 1] = Op.y, pp[Dp + 2] = Op.z, pp[Dp + 3] = Op.w
+           const vY = HY.h.Vector4[0],
+             qY = HY.h.Vector4[1];
+           for (let BY = bY; BY < bY + lY; BY += 4) HY.o.FromArrayToRef(YY, BY, vY), HY.o.TransformNormalToRef(vY, QY, qY), YY[BY] = qY.x, YY[BY + 1] = qY.y, YY[BY + 2] = qY.z, YY[BY + 3] = qY.w
```

#### 1768. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22808` → after: `L22808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22808) · [Before (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22808)

```diff
-           return (0, Ip.m)(this._mergeCoroutine(void 0, zp, op, !1, gp, Zp, Tp))
+           return (0, pY.h)(this._mergeCoroutine(void 0, vY, QY, !1, bY, lY, HY))
```

#### 1769. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22880` → after: `L22880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22880) · [Before (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22880)

```diff
-           return this.indices = bp, this.positions = pp._MergeElement(zp.i.PositionKind, Ip.positions, op, gp.map((pp => [pp.vertexData.positions, pp.transform]))), Tp && (yield), Ip.normals && (this.normals = pp._MergeElement(zp.i.NormalKind, Ip.normals, op, gp.map((pp => [pp.ve … [truncated]
+           return this.indices = fY, this.positions = YY._MergeElement(vY.l.PositionKind, pY.positions, QY, bY.map((YY => [YY.vertexData.positions, YY.transform]))), HY && (yield), pY.normals && (this.normals = YY._MergeElement(vY.l.NormalKind, pY.normals, QY, bY.map((YY => [YY.ve … [truncated]
```

#### 1770. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22887` → after: `L22887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22887) · [Before (L22887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22887)

```diff
-             ap = op === zp.i.PositionKind ? pp._TransformVector3Coordinates : op === zp.i.NormalKind ? pp._TransformVector3Normals : op === zp.i.TangentKind ? pp._TransformVector4Normals : () => {};
+             VY = QY === vY.l.PositionKind ? YY._TransformVector3Coordinates : QY === vY.l.NormalKind ? YY._TransformVector3Normals : QY === vY.l.TangentKind ? YY._TransformVector4Normals : () => {};
```

#### 1771. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22907` → after: `L22907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22907) · [Before (L22907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22907)

```diff
-           if (!this.positions) throw new lp.i("Positions are required", lp.f.MeshInvalidPositionsError);
+           if (!this.positions) throw new ZY.m("Positions are required", ZY.i.MeshInvalidPositionsError);
```

#### 1772. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22909` → after: `L22909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22909) · [Before (L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22909)

```diff
-               const gp = (0, zp.g)(pp);
+               const bY = (0, vY.i)(YY);
```

#### 1773. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22913` → after: `L22913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22913) · [Before (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22913)

```diff
-             op = pp(zp.i.PositionKind, this.positions),
+             QY = YY(vY.l.PositionKind, this.positions),
```

#### 1774. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22918` → after: `L22918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22918) · [Before (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22918)

```diff
-           this.normals && gp(zp.i.NormalKind, this.normals), this.tangents && gp(zp.i.TangentKind, this.tangents), this.uvs && gp(zp.i.UVKind, this.uvs), this.uvs2 && gp(zp.i.UV2Kind, this.uvs2), this.uvs3 && gp(zp.i.UV3Kind, this.uvs3), this.uvs4 && gp(zp.i.UV4Kind, this.uvs4),  … [truncated]
+           this.normals && bY(vY.l.NormalKind, this.normals), this.tangents && bY(vY.l.TangentKind, this.tangents), this.uvs && bY(vY.l.UVKind, this.uvs), this.uvs2 && bY(vY.l.UV2Kind, this.uvs2), this.uvs3 && bY(vY.l.UV3Kind, this.uvs3), this.uvs4 && bY(vY.l.UV4Kind, this.uvs4),  … [truncated]
```

#### 1775. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22949` → after: `L22949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22949) · [Before (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22949)

```diff
-           if (op.isVerticesDataPresent(zp.i.PositionKind) && (Tp.positions = op.getVerticesData(zp.i.PositionKind, gp, Zp)), op.isVerticesDataPresent(zp.i.NormalKind) && (Tp.normals = op.getVerticesData(zp.i.NormalKind, gp, Zp)), op.isVerticesDataPresent(zp.i.TangentKind) && (Tp. … [truncated]
+           if (QY.isVerticesDataPresent(vY.l.PositionKind) && (HY.positions = QY.getVerticesData(vY.l.PositionKind, bY, lY)), QY.isVerticesDataPresent(vY.l.NormalKind) && (HY.normals = QY.getVerticesData(vY.l.NormalKind, bY, lY)), QY.isVerticesDataPresent(vY.l.TangentKind) && (HY. … [truncated]
```

#### 1776. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22951-L22952` → after: `L22951-L22952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22951-L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22951-L22952) · [Before (L22951-L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22951-L22952)

```diff
-               Op = pp.getVertexBuffer(zp.i.ColorKind),
-               Dp = pp.getVerticesData(zp.i.ColorKind, gp, Zp);
+               qY = YY.getVertexBuffer(vY.l.ColorKind),
+               BY = YY.getVerticesData(vY.l.ColorKind, bY, lY);
```

#### 1777. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22958` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22958) · [Before (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22958)

```diff
-               if (4 !== Op.getSize()) throw new Error(`Unexpected number of color components: ${Op.getSize()}`);
+               if (4 !== qY.getSize()) throw new Error(`Unexpected number of color components: ${qY.getSize()}`);
```

#### 1778. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22962` → after: `L22962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22962) · [Before (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22962)

```diff
-           return op.isVerticesDataPresent(zp.i.MatricesIndicesKind) && (Tp.matricesIndices = op.getVerticesData(zp.i.MatricesIndicesKind, gp, Zp)), op.isVerticesDataPresent(zp.i.MatricesWeightsKind) && (Tp.matricesWeights = op.getVerticesData(zp.i.MatricesWeightsKind, gp, Zp)), o … [truncated]
+           return QY.isVerticesDataPresent(vY.l.MatricesIndicesKind) && (HY.matricesIndices = QY.getVerticesData(vY.l.MatricesIndicesKind, bY, lY)), QY.isVerticesDataPresent(vY.l.MatricesWeightsKind) && (HY.matricesWeights = QY.getVerticesData(vY.l.MatricesWeightsKind, bY, lY)), Q … [truncated]
```

#### 1779. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22965` → after: `L22965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22965) · [Before (L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22965)

```diff
-           throw (0, Op.h)("ribbonBuilder")
+           throw (0, qY.g)("ribbonBuilder")
```

#### 1780. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22968` → after: `L22968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22968) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22968)

```diff
-           throw (0, Op.h)("boxBuilder")
+           throw (0, qY.g)("boxBuilder")
```

#### 1781. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22971` → after: `L22971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22971) · [Before (L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22971)

```diff
-           throw (0, Op.h)("tiledBoxBuilder")
+           throw (0, qY.g)("tiledBoxBuilder")
```

#### 1782. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22974` → after: `L22974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22974) · [Before (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22974)

```diff
-           throw (0, Op.h)("tiledPlaneBuilder")
+           throw (0, qY.g)("tiledPlaneBuilder")
```

#### 1783. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22977` → after: `L22977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22977) · [Before (L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22977)

```diff
-           throw (0, Op.h)("sphereBuilder")
+           throw (0, qY.g)("sphereBuilder")
```

#### 1784. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22980` → after: `L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22980) · [Before (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22980)

```diff
-           throw (0, Op.h)("cylinderBuilder")
+           throw (0, qY.g)("cylinderBuilder")
```

#### 1785. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22983` → after: `L22983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22983) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22983)

```diff
-           throw (0, Op.h)("torusBuilder")
+           throw (0, qY.g)("torusBuilder")
```

#### 1786. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22986` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22986) · [Before (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22986)

```diff
-           throw (0, Op.h)("linesBuilder")
+           throw (0, qY.g)("linesBuilder")
```

#### 1787. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22989` → after: `L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22989) · [Before (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22989)

```diff
-           throw (0, Op.h)("linesBuilder")
+           throw (0, qY.g)("linesBuilder")
```

#### 1788. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22992` → after: `L22992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22992) · [Before (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22992)

```diff
-           throw (0, Op.h)("groundBuilder")
+           throw (0, qY.g)("groundBuilder")
```

#### 1789. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22995` → after: `L22995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22995) · [Before (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22995)

```diff
-           throw (0, Op.h)("groundBuilder")
+           throw (0, qY.g)("groundBuilder")
```

#### 1790. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L22998` → after: `L22998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR22998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L22998) · [Before (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L22998)

```diff
-           throw (0, Op.h)("groundBuilder")
+           throw (0, qY.g)("groundBuilder")
```

#### 1791. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23001` → after: `L23001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23001) · [Before (L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23001)

```diff
-           throw (0, Op.h)("planeBuilder")
+           throw (0, qY.g)("planeBuilder")
```

#### 1792. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23004` → after: `L23004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23004) · [Before (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23004)

```diff
-           throw (0, Op.h)("discBuilder")
+           throw (0, qY.g)("discBuilder")
```

#### 1793. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23007` → after: `L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23007) · [Before (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23007)

```diff
-           throw (0, Op.h)("polygonBuilder")
+           throw (0, qY.g)("polygonBuilder")
```

#### 1794. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23010` → after: `L23010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23010) · [Before (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23010)

```diff
-           throw (0, Op.h)("icoSphereBuilder")
+           throw (0, qY.g)("icoSphereBuilder")
```

#### 1795. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23013` → after: `L23013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23013) · [Before (L23013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23013)

```diff
-           throw (0, Op.h)("polyhedronBuilder")
+           throw (0, qY.g)("polyhedronBuilder")
```

#### 1796. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23016-L23017` → after: `L23016-L23017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23016-L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23016-L23017) · [Before (L23016-L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23016-L23017)

```diff
-           arguments.length > 0 && void 0 !== arguments[0] || Tp.r.Up();
-           throw (0, Op.h)("capsuleBuilder")
+           arguments.length > 0 && void 0 !== arguments[0] || HY.l.Up();
+           throw (0, qY.g)("capsuleBuilder")
```

#### 1797. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23020` → after: `L23020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23020) · [Before (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23020)

```diff
-           throw (0, Op.h)("torusKnotBuilder")
+           throw (0, qY.g)("torusKnotBuilder")
```

#### 1798. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23030` → after: `L23030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23030) · [Before (L23030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23030)

```diff
-           Zp && (Ap = !!Zp.facetNormals, yp = !!Zp.facetPositions, sp = !!Zp.facetPartitioning, Lp = !0 === Zp.useRightHandedSystem ? -1 : 1, kp = Zp.ratio || 0, Jp = !!Zp.depthSort, Mp = Zp.distanceTo, Jp && void 0 === Mp && (Mp = Tp.r.Zero()));
+           lY && (rY = !!lY.facetNormals, jY = !!lY.facetPositions, cY = !!lY.facetPartitioning, wY = !0 === lY.useRightHandedSystem ? -1 : 1, dY = lY.ratio || 0, hY = !!lY.depthSort, gY = lY.distanceTo, hY && void 0 === gY && (gY = HY.l.Zero()));
```

#### 1799. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23059` → after: `L23059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23059) · [Before (L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23059)

```diff
-               pp.ind = 3 * zp, pp.sqDistance = Tp.r.DistanceSquared(Zp.facetPositions[zp], Mp)
+               YY.ind = 3 * vY, YY.sqDistance = HY.l.DistanceSquared(lY.facetPositions[vY], gY)
```

#### 1800. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23088` → after: `L23088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23088) · [Before (L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23088)

```diff
-               for (Dp = Dp || new Tp.s(0, 0, 1, 1), ap = ap || new Tp.s(0, 0, 1, 1), qp = 0, lp = 0; lp < jp / 2; lp++) Op[qp] = Dp.x + (Dp.z - Dp.x) * Op[qp], Op[qp + 1] = Dp.y + (Dp.w - Dp.y) * Op[qp + 1], Op[qp + jp] = ap.x + (ap.z - ap.x) * Op[qp + jp], Op[qp + jp + 1] = ap.y … [truncated]
+               for (BY = BY || new HY.o(0, 0, 1, 1), VY = VY || new HY.o(0, 0, 1, 1), oY = 0, ZY = 0; ZY < CY / 2; ZY++) qY[oY] = BY.x + (BY.z - BY.x) * qY[oY], qY[oY + 1] = BY.y + (BY.w - BY.y) * qY[oY + 1], qY[oY + CY] = VY.x + (VY.z - VY.x) * qY[oY + CY], qY[oY + CY + 1] = VY.y … [truncated]
```

#### 1801. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23096` → after: `L23096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23096) · [Before (L23096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23096)

```diff
-           Zp && gp.set(Zp, zp.i.PositionKind);
+           lY && bY.set(lY, vY.l.PositionKind);
```

#### 1802. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23098` → after: `L23098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23098) · [Before (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23098)

```diff
-           Tp && gp.set(Tp, zp.i.NormalKind);
+           HY && bY.set(HY, vY.l.NormalKind);
```

#### 1803. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23100` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23100) · [Before (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23100)

```diff
-           Op && gp.set(Op, zp.i.TangentKind);
+           qY && bY.set(qY, vY.l.TangentKind);
```

#### 1804. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23102` → after: `L23102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23102) · [Before (L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23102)

```diff
-           ap && gp.set(ap, zp.i.UVKind);
+           VY && bY.set(VY, vY.l.UVKind);
```

#### 1805. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23104` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23104) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23104)

```diff
-           Bp && gp.set(Bp, zp.i.UV2Kind);
+           yY && bY.set(yY, vY.l.UV2Kind);
```

#### 1806. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23106` → after: `L23106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23106) · [Before (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23106)

```diff
-           Ip && gp.set(Ip, zp.i.UV3Kind);
+           pY && bY.set(pY, vY.l.UV3Kind);
```

#### 1807. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23108` → after: `L23108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23108) · [Before (L23108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23108)

```diff
-           lp && gp.set(lp, zp.i.UV4Kind);
+           ZY && bY.set(ZY, vY.l.UV4Kind);
```

#### 1808. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23110` → after: `L23110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23110) · [Before (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23110)

```diff
-           bp && gp.set(bp, zp.i.UV5Kind);
+           fY && bY.set(fY, vY.l.UV5Kind);
```

#### 1809. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23112` → after: `L23112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23112) · [Before (L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23112)

```diff
-           qp && gp.set(qp, zp.i.UV6Kind);
+           oY && bY.set(oY, vY.l.UV6Kind);
```

#### 1810. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23114` → after: `L23114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23114) · [Before (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23114)

```diff
-           Cp && (gp.set(Dp.c.CheckColors4(Cp, Zp.length / 3), zp.i.ColorKind), void 0 !== op.hasVertexAlpha && (gp.hasVertexAlpha = op.hasVertexAlpha));
+           FY && (bY.set(BY.f.CheckColors4(FY, lY.length / 3), vY.l.ColorKind), void 0 !== QY.hasVertexAlpha && (bY.hasVertexAlpha = QY.hasVertexAlpha));
```

#### 1811. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23116` → after: `L23116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23116) · [Before (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23116)

```diff
-           ip && gp.set(ip, zp.i.MatricesIndicesKind);
+           xY && bY.set(xY, vY.l.MatricesIndicesKind);
```

#### 1812. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23118` → after: `L23118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23118) · [Before (L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23118)

```diff
-           Up && gp.set(Up, zp.i.MatricesWeightsKind);
+           KY && bY.set(KY, vY.l.MatricesWeightsKind);
```

#### 1813. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23137` → after: `L23137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23137) · [Before (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23137)

```diff
-         op = [Bp.h.filter((function() {
+         QY = [yY.e.filter((function() {
```

#### 1814. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23139` → after: `L23139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23139) · [Before (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23139)

```diff
-         }))], gp = [Bp.h.filter((function() {
+         }))], bY = [yY.e.filter((function() {
```

#### 1815. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23141` → after: `L23141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23141) · [Before (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23141)

```diff
-         }))], qp = [Bp.h.filter((function() {
+         }))], oY = [yY.e.filter((function() {
```

#### 1816. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23143` → after: `L23143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23143) · [Before (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23143)

```diff
-         }))], Cp = [Bp.h.filter((function() {
+         }))], FY = [yY.e.filter((function() {
```

#### 1817. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23145` → after: `L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23145) · [Before (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23145)

```diff
-         }))], (0, Zp.j)(pp, null, op, {
+         }))], (0, lY.k)(YY, null, QY, {
```

#### 1818. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23155` → after: `L23155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23155) · [Before (L23155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23155)

```diff
-         }, null, ip), (0, Zp.j)(pp, null, gp, {
+         }, null, xY), (0, lY.k)(YY, null, bY, {
```

#### 1819. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23165` → after: `L23165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23165) · [Before (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23165)

```diff
-         }, null, ip), (0, Zp.j)(pp, null, qp, {
+         }, null, xY), (0, lY.k)(YY, null, oY, {
```

#### 1820. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23175` → after: `L23175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23175) · [Before (L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23175)

```diff
-         }, null, ip), (0, Zp.j)(pp, null, Cp, {
+         }, null, xY), (0, lY.k)(YY, null, FY, {
```

#### 1821. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23191` → after: `L23191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23191) · [Before (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23191)

```diff
-       })(), pp.FRONTSIDE = ((0, Zp.n)(pp, ip), 0), pp.BACKSIDE = 1, pp.DOUBLESIDE = 2, pp.DEFAULTSIDE = 0, pp._UniqueIdGenerator = 0, pp
+       })(), YY.FRONTSIDE = ((0, lY.l)(YY, xY), 0), YY.BACKSIDE = 1, YY.DOUBLESIDE = 2, YY.DEFAULTSIDE = 0, YY._UniqueIdGenerator = 0, YY
```

#### 1822. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23194` → after: `L23194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23194) · [Before (L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23194)

```diff
-   42655: (pp, op, gp) => {
+   42913: (YY, QY, bY) => {
```

#### 1823. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23196` → after: `L23196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23196) · [Before (L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23196)

```diff
-       c: () => Ip
+       e: () => pY
```

#### 1824. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23198-L23203` → after: `L23198-L23203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23198-L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23198-L23203) · [Before (L23198-L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23198-L23203)

```diff
-     var Zp, Tp = gp(42482),
-       zp = gp(42663),
-       Op = gp(42672),
-       Dp = gp(42684),
-       ap = gp(42693),
-       Bp = gp(42190);
+     var lY, HY = bY(42751),
+       vY = bY(42915),
+       qY = bY(42923),
+       BY = bY(42939),
+       VY = bY(42941),
+       yY = bY(42479);
```

#### 1825. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23216` → after: `L23216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23216) · [Before (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23216)

```diff
-         return !gp && op && (this._drawWrappers[pp] = gp = new ap.b(this._mesh.rK().kU())), gp
+         return !bY && QY && (this._drawWrappers[YY] = bY = new VY.b(this._mesh.F_().GK())), bY
```

#### 1826. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23255` → after: `L23255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23255) · [Before (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23255)

```diff
-         this.materialIndex = pp, this.verticesStart = op, this.verticesCount = gp, this.indexStart = Zp, this.indexCount = Tp, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+         this.materialIndex = YY, this.verticesStart = QY, this.verticesCount = bY, this.indexStart = lY, this.indexCount = HY, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 1827. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23261` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23261) · [Before (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23261)

```diff
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.sK() : this._boundingInfo
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.x_() : this._boundingInfo
```

#### 1828. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23279` → after: `L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23279) · [Before (L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23279)

```diff
-       Mgp() {
+       olY() {
```

#### 1829. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23282` → after: `L23282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23282) · [Before (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23282)

```diff
-         if (!op) return pp && this._mesh.rK()._hasDefaultMaterial ? this._mesh.rK().defaultMaterial : null;
+         if (!QY) return YY && this._mesh.F_()._hasDefaultMaterial ? this._mesh.F_().defaultMaterial : null;
```

#### 1830. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23295-L23296` → after: `L23295-L23296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23295-L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23295-L23296) · [Before (L23295-L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23295-L23296)

```diff
-         if (pp || (pp = this._renderingMesh.getVerticesData(Tp.i.PositionKind)), !pp) return this._boundingInfo = this._mesh.sK(), this;
-         const op = this._renderingMesh.mZp();
+         if (YY || (YY = this._renderingMesh.getVerticesData(HY.l.PositionKind)), !YY) return this._boundingInfo = this._mesh.x_(), this;
+         const QY = this._renderingMesh.FHY();
```

#### 1831. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23299` → after: `L23299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23299) · [Before (L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23299)

```diff
-           const pp = this._renderingMesh.sK();
+           const YY = this._renderingMesh.x_();
```

#### 1832. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23304-L23305` → after: `L23304-L23305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23304-L23305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23304-L23305) · [Before (L23304-L23305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23304-L23305)

```diff
-         } else gp = (0, Dp.d)(pp, op, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
-         return this._boundingInfo ? this._boundingInfo.reConstruct(gp.minimum, gp.maximum) : this._boundingInfo = new Op.c(gp.minimum, gp.maximum), this
+         } else bY = (0, BY.e)(YY, QY, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(bY.minimum, bY.maximum) : this._boundingInfo = new qY.b(bY.minimum, bY.maximum), this
```

#### 1833. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23308` → after: `L23308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23308) · [Before (L23308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23308)

```diff
-         return this.sK()._checkCollision(pp)
+         return this.x_()._checkCollision(YY)
```

#### 1834. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23311-L23312` → after: `L23311-L23312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23311-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23311-L23312) · [Before (L23311-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23311-L23312)

```diff
-         let op = this.sK();
-         return op || (this.refreshBoundingInfo(), op = this.sK()), op && op.update(pp), this
+         let QY = this.x_();
+         return QY || (this.refreshBoundingInfo(), QY = this.x_()), QY && QY.update(YY), this
```

#### 1835. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23315` → after: `L23315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23315) · [Before (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23315)

```diff
-         const op = this.sK();
+         const QY = this.x_();
```

#### 1836. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23319` → after: `L23319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23319) · [Before (L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23319)

```diff
-         const op = this.sK();
+         const QY = this.x_();
```

#### 1837. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23339` → after: `L23339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23339) · [Before (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23339)

```diff
-         const op = this.sK();
+         const QY = this.x_();
```

#### 1838. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23343` → after: `L23343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23343) · [Before (L23343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23343)

```diff
-         const zp = this.Mgp();
+         const vY = this.olY();
```

#### 1839. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23364` → after: `L23364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23364) · [Before (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23364)

```diff
-           if (!(Ip < 0) && ((Tp || !Op || Ip < Op.distance) && (Op = new zp.d(null, null, Ip), Op.faceId = Dp / 2, Tp))) break
+           if (!(pY < 0) && ((HY || !qY || pY < qY.distance) && (qY = new vY.b(null, null, pY), qY.faceId = BY / 2, HY))) break
```

#### 1840. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23374` → after: `L23374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23374) · [Before (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23374)

```diff
-           if (!(Bp < 0) && ((Tp || !Op || Bp < Op.distance) && (Op = new zp.d(null, null, Bp), Op.faceId = Dp / 2, Tp))) break
+           if (!(yY < 0) && ((HY || !qY || yY < qY.distance) && (qY = new vY.b(null, null, yY), qY.faceId = BY / 2, HY))) break
```

#### 1841. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23424` → after: `L23424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23424) · [Before (L23424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23424)

```diff
-           const pp = this.sK();
+           const YY = this.x_();
```

#### 1842. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23426` → after: `L23426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23426) · [Before (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23426)

```diff
-           gp._boundingInfo = new Op.c(pp.minimum, pp.maximum)
+           bY._boundingInfo = new qY.b(YY.minimum, YY.maximum)
```

#### 1843. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23432-L23434` → after: `L23432-L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23432-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23432-L23434) · [Before (L23432-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23432-L23434)

```diff
-         this._linesIndexBuffer && (this._mesh.rK().kU()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const op = this._mesh.Ey.indexOf(this);
-         this._mesh.Ey.splice(op, 1), this.resetDrawCache(void 0, pp)
+         this._linesIndexBuffer && (this._mesh.F_().GK()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const QY = this._mesh.Gw.indexOf(this);
+         this._mesh.Gw.splice(QY, 1), this.resetDrawCache(void 0, YY)
```

#### 1844. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23443` → after: `L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23443) · [Before (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23443)

```diff
-         const ap = (Tp || Zp).mZp();
+         const VY = (HY || lY).FHY();
```

#### 1845. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23450` → after: `L23450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23450) · [Before (L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23450)

```diff
-     }(Zp = Ip.prototype).projectToRef ?? (Zp.projectToRef = (0, Bp.f)("SubMesh", "projectToRef"))
+     }(lY = pY.prototype).projectToRef ?? (lY.projectToRef = (0, yY.e)("SubMesh", "projectToRef"))
```

#### 1846. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23452-L23457` → after: `L23452-L23457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23452-L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23452-L23457) · [Before (L23452-L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23452-L23457)

```diff
-   42812: (pp, op, gp) => {
-     var Zp = gp(42311),
-       Tp = gp(42162),
-       zp = gp(42672),
-       Op = gp(42751),
-       Dp = gp(42482);
+   43059: (YY, QY, bY) => {
+     var lY = bY(42582),
+       HY = bY(42441),
+       vY = bY(42923),
+       qY = bY(43003),
+       BY = bY(42751);
```

#### 1847. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23466` → after: `L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23466) · [Before (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23466)

```diff
-       gp.FQ(Number.POSITIVE_INFINITY), Zp.FQ(Number.NEGATIVE_INFINITY);
+       bY.W8(Number.POSITIVE_INFINITY), lY.W8(Number.NEGATIVE_INFINITY);
```

#### 1848. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23480-L23481` → after: `L23480-L23481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23480-L23481) · [Before (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23480-L23481)

```diff
-       const Op = Zp.l.Gy[7],
-         Dp = Zp.l.Gy[8];
+       const qY = lY.h.Rm[7],
+         BY = lY.h.Rm[8];
```

#### 1849. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23484` → after: `L23484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23484) · [Before (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23484)

```diff
-           for (let Ip = 0; Ip < 2; ++Ip) Op.set(ap ? op.x : pp.x, Bp ? op.y : pp.y, Ip ? op.z : pp.z), Zp.r.TransformCoordinatesToRef(Op, gp, Dp), Tp.minimizeInPlace(Dp), zp.maximizeInPlace(Dp)
+           for (let pY = 0; pY < 2; ++pY) qY.set(VY ? QY.x : YY.x, yY ? QY.y : YY.y, pY ? QY.z : YY.z), lY.l.TransformCoordinatesToRef(qY, bY, BY), HY.minimizeInPlace(BY), vY.maximizeInPlace(BY)
```

#### 1850. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23488-L23489` → after: `L23488-L23489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23488-L23489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23488-L23489) · [Before (L23488-L23489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23488-L23489)

```diff
-       const Op = Zp.l.Gy[7];
-       for (let Dp = 0; Dp < 3 * op; Dp += 3) Zp.r.TransformCoordinatesFromFloatsToRef(pp[Dp], pp[Dp + 1], pp[Dp + 2], gp, Op), Tp.minimizeInPlace(Op), zp.maximizeInPlace(Op)
+       const qY = lY.h.Rm[7];
+       for (let BY = 0; BY < 3 * QY; BY += 3) lY.l.TransformCoordinatesFromFloatsToRef(YY[BY], YY[BY + 1], YY[BY + 2], bY, qY), HY.minimizeInPlace(qY), vY.maximizeInPlace(qY)
```

#### 1851. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23492` → after: `L23492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23492) · [Before (L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23492)

```diff
-     qp || (qp = !0, Op.c.prototype.thinInstanceAdd = function(pp) {
+     oY || (oY = !0, qY.d.prototype.thinInstanceAdd = function(YY) {
```

#### 1852. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23494` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23494) · [Before (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23494)

```diff
-       if (!this.rK().kU().getCaps().instancedArrays) return Tp.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
+       if (!this.F_().GK().getCaps().instancedArrays) return HY.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
```

#### 1853. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23501` → after: `L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23501) · [Before (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23501)

```diff
-     }, Op.c.prototype.thinInstanceAddSelf = function() {
+     }, qY.d.prototype.thinInstanceAddSelf = function() {
```

#### 1854. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23503-L23506` → after: `L23503-L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23503-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23503-L23506) · [Before (L23503-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23503-L23506)

```diff
-       return this.thinInstanceAdd(Zp.c.IdentityReadOnly, pp)
-     }, Op.c.prototype.thinInstanceRegisterAttribute = function(pp, op) {
-       pp === Dp.i.ColorKind && (pp = Dp.i.ColorInstanceKind), this.removeVerticesData(pp), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[pp] = op, this._userThinInstanceBuffersStorage.sizes[pp] = op * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, Op.c.prototype.thinInstanceSetMatrixAt = function(pp, op) {
+       return this.thinInstanceAdd(lY.d.IdentityReadOnly, YY)
+     }, qY.d.prototype.thinInstanceRegisterAttribute = function(YY, QY) {
+       YY === BY.l.ColorKind && (YY = BY.l.ColorInstanceKind), this.removeVerticesData(YY), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[YY] = QY, this._userThinInstanceBuffersStorage.sizes[YY] = QY * Math.max(32, this._thinInstanceDataSt … [truncated]
+     }, qY.d.prototype.thinInstanceSetMatrixAt = function(YY, QY) {
```

#### 1855. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23510-L23511` → after: `L23510-L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23510-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23510-L23511) · [Before (L23510-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23510-L23511)

```diff
-       return op.copyToArray(Zp, 16 * pp), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[pp] = op), gp && (this.tZp("matrix"), this.kgp || this.thinInstanceRefreshBoundingInfo(!1)), !0
-     }, Op.c.prototype.thinInstanceSetAttributeAt = function(pp, op, gp) {
+       return QY.copyToArray(lY, 16 * YY), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[YY] = QY), bY && (this.hHY("matrix"), this.ClY || this.thinInstanceRefreshBoundingInfo(!1)), !0
+     }, qY.d.prototype.thinInstanceSetAttributeAt = function(YY, QY, bY) {
```

#### 1856. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23513-L23514` → after: `L23513-L23514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23513-L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23513-L23514) · [Before (L23513-L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23513-L23514)

```diff
-       return pp === Dp.i.ColorKind && (pp = Dp.i.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[pp] || op >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(pp, 0), this._userThinInsta … [truncated]
-     }, Object.defineProperty(Op.c.prototype, "eZp", {
+       return YY === BY.l.ColorKind && (YY = BY.l.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[YY] || QY >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(YY, 0), this._userThinInsta … [truncated]
+     }, Object.defineProperty(qY.d.prototype, "wHY", {
```

#### 1857. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23524` → after: `L23524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23524) · [Before (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23524)

```diff
-     }), Op.c.prototype._thinInstanceCreateMatrixBuffer = function(pp, op) {
+     }), qY.d.prototype._thinInstanceCreateMatrixBuffer = function(YY, QY) {
```

#### 1858. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23526` → after: `L23526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23526) · [Before (L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23526)

```diff
-       const Zp = new Dp.d(this.kU(), op, !gp, 16, !1, !0);
+       const lY = new BY.c(this.GK(), QY, !bY, 16, !1, !0);
```

#### 1859. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23529` → after: `L23529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23529) · [Before (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23529)

```diff
-     }, Op.c.prototype.nG = function(pp, op) {
+     }, qY.d.prototype.aT = function(YY, QY) {
```

#### 1860. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23532` → after: `L23532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23532) · [Before (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23532)

```diff
-       if (gp = gp || 16, "matrix" === pp) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = op ? op.length : 32 * gp, this._thinInstanceDataStorage.matrixData = op, this._thin … [truncated]
+       if (bY = bY || 16, "matrix" === YY) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = QY ? QY.length : 32 * bY, this._thinInstanceDataStorage.matrixData = QY, this._thin … [truncated]
```

#### 1861. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23536` → after: `L23536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23536) · [Before (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23536)

```diff
-         const Zp = new Dp.d(this.kU(), op, !0, 16, !1, !0);
+         const lY = new BY.c(this.GK(), QY, !0, 16, !1, !0);
```

#### 1862. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23539-L23542` → after: `L23539-L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23539-L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23539-L23542) · [Before (L23539-L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23539-L23542)

```diff
-       } else pp === Dp.i.ColorKind && (pp = Dp.i.ColorInstanceKind), null === op ? this._userThinInstanceBuffersStorage?.data[pp] && (this.removeVerticesData(pp), delete this._userThinInstanceBuffersStorage.data[pp], delete this._userThinInstanceBuffersStorage.strides[pp], delete … [truncated]
-     }, Op.c.prototype.tZp = function(pp) {
-       "matrix" === pp ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(pp), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
-     }, Op.c.prototype.thinInstancePartialBufferUpdate = function(pp, op, gp) {
+       } else YY === BY.l.ColorKind && (YY = BY.l.ColorInstanceKind), null === QY ? this._userThinInstanceBuffersStorage?.data[YY] && (this.removeVerticesData(YY), delete this._userThinInstanceBuffersStorage.data[YY], delete this._userThinInstanceBuffersStorage.strides[YY], delete … [truncated]
+     }, qY.d.prototype.hHY = function(YY) {
+       "matrix" === YY ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(YY), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
+     }, qY.d.prototype.thinInstancePartialBufferUpdate = function(YY, QY, bY) {
```

#### 1863. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23544` → after: `L23544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23544) · [Before (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23544)

```diff
-       else if (pp === Dp.i.ColorKind && (pp = Dp.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[pp]) {
+       else if (YY === BY.l.ColorKind && (YY = BY.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[YY]) {
```

#### 1864. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23551` → after: `L23551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23551) · [Before (L23551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23551)

```diff
-     }, Op.c.prototype.thinInstanceGetWorldMatrices = function() {
+     }, qY.d.prototype.thinInstanceGetWorldMatrices = function() {
```

#### 1865. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23556` → after: `L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23556) · [Before (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23556)

```diff
-         for (let op = 0; op < this._thinInstanceDataStorage.instancesCount; ++op) this._thinInstanceDataStorage.worldMatrices[op] = Zp.c.FromArray(pp, 16 * op)
+         for (let QY = 0; QY < this._thinInstanceDataStorage.instancesCount; ++QY) this._thinInstanceDataStorage.worldMatrices[QY] = lY.d.FromArray(YY, 16 * QY)
```

#### 1866. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23559` → after: `L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23559) · [Before (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23559)

```diff
-     }, Op.c.prototype.thinInstanceRefreshBoundingInfo = function() {
+     }, qY.d.prototype.thinInstanceRefreshBoundingInfo = function() {
```

#### 1867. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23575-L23582` → after: `L23575-L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23575-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23575-L23582) · [Before (L23575-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23575-L23582)

```diff
-               Up = Zp.l.Vector4[0],
-               rp = Zp.l.Gy[1],
-               dp = Zp.l.Gy[2],
-               Vp = Zp.l.Gy[3],
-               vp = Zp.l.Gy[4],
-               Sp = Zp.l.Gy[5],
-               Rp = Zp.l.Gy[6],
-               Fp = Zp.l.Matrix[2],
+               KY = lY.h.Vector4[0],
+               eY = lY.h.Rm[1],
+               DY = lY.h.Rm[2],
+               GY = lY.h.Rm[3],
+               AY = lY.h.Rm[4],
+               LY = lY.h.Rm[5],
+               mY = lY.h.Rm[6],
+               PY = lY.h.Matrix[2],
```

#### 1868. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23585` → after: `L23585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23585) · [Before (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23585)

```diff
-             rp.FQ(Number.POSITIVE_INFINITY), dp.FQ(Number.NEGATIVE_INFINITY), Vp.FQ(Number.POSITIVE_INFINITY), vp.FQ(Number.NEGATIVE_INFINITY);
+             eY.W8(Number.POSITIVE_INFINITY), DY.W8(Number.NEGATIVE_INFINITY), GY.W8(Number.POSITIVE_INFINITY), AY.W8(Number.NEGATIVE_INFINITY);
```

#### 1869. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23595` → after: `L23595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23595) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23595)

```diff
-               }, null, Dp.i.PositionKind);
+               }, null, BY.l.PositionKind);
```

#### 1870. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23597` → after: `L23597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23597) · [Before (L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23597)

```diff
-               Ip(Tp, yp, Sp, Rp), lp(Sp, Rp, Ap), rp.minimizeInPlace(Sp), dp.maximizeInPlace(Rp), Zp.c.FromArrayToRef(Cp, 16 * zp, Fp), Ap ? bp(Sp, Rp, Fp, Vp, vp) : jp(Tp, yp, Fp, Vp, vp)
+               pY(HY, jY, LY, mY), ZY(LY, mY, rY), eY.minimizeInPlace(LY), DY.maximizeInPlace(mY), lY.d.FromArrayToRef(FY, 16 * vY, PY), rY ? fY(LY, mY, PY, GY, AY) : CY(HY, jY, PY, GY, AY)
```

#### 1871. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23599` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23599) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23599)

```diff
-             return !(!isFinite(rp.x) || !isFinite(Vp.x)) && (pp.sK().reConstruct(Vp, vp), pp.rawBoundingInfo = new zp.c(rp, dp), function(pp, op) {
+             return !(!isFinite(eY.x) || !isFinite(GY.x)) && (YY.x_().reConstruct(GY, AY), YY.rawBoundingInfo = new vY.b(eY, DY), function(YY, QY) {
```

#### 1872. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23610-L23611` → after: `L23610-L23611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23610-L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23610-L23611) · [Before (L23610-L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23610-L23611)

```diff
-         const pp = this.sK();
-         this.rawBoundingInfo = new zp.c(pp.minimum, pp.maximum)
+         const YY = this.x_();
+         this.rawBoundingInfo = new vY.b(YY.minimum, YY.maximum)
```

#### 1873. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23613` → after: `L23613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23613) · [Before (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23613)

```diff
-       const qp = this.sK(),
+       const oY = this.x_(),
```

#### 1874. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23617` → after: `L23617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23617) · [Before (L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23617)

```diff
-       Zp.l.Gy[0].FQ(Number.POSITIVE_INFINITY), Zp.l.Gy[1].FQ(Number.NEGATIVE_INFINITY);
+       lY.h.Rm[0].W8(Number.POSITIVE_INFINITY), lY.h.Rm[1].W8(Number.NEGATIVE_INFINITY);
```

#### 1875. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23619-L23620` → after: `L23619-L23620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23619-L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23619-L23620) · [Before (L23619-L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23619-L23620)

```diff
-         Zp.c.FromArrayToRef(Cp, 16 * zp, Zp.l.Matrix[0]);
-         for (let pp = 0; pp < Op.length; ++pp) Zp.r.TransformCoordinatesToRef(Op[pp], Zp.l.Matrix[0], Zp.l.Gy[2]), Zp.l.Gy[0].minimizeInPlace(Zp.l.Gy[2]), Zp.l.Gy[1].maximizeInPlace(Zp.l.Gy[2])
+         lY.d.FromArrayToRef(FY, 16 * vY, lY.h.Matrix[0]);
+         for (let YY = 0; YY < qY.length; ++YY) lY.l.TransformCoordinatesToRef(qY[YY], lY.h.Matrix[0], lY.h.Rm[2]), lY.h.Rm[0].minimizeInPlace(lY.h.Rm[2]), lY.h.Rm[1].maximizeInPlace(lY.h.Rm[2])
```

#### 1876. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23622-L23623` → after: `L23622-L23623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23622-L23623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23622-L23623) · [Before (L23622-L23623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23622-L23623)

```diff
-       qp.reConstruct(Zp.l.Gy[0], Zp.l.Gy[1]), this._updateBoundingInfo()
-     }, Op.c.prototype._thinInstanceRecreateBuffer = function(pp) {
+       oY.reConstruct(lY.h.Rm[0], lY.h.Rm[1]), this._updateBoundingInfo()
+     }, qY.d.prototype._thinInstanceRecreateBuffer = function(YY) {
```

#### 1877. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23625-L23626` → after: `L23625-L23626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23625-L23626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23625-L23626) · [Before (L23625-L23626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23625-L23626)

```diff
-       "matrix" === pp ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, op)) : "previousMatrix" === pp ? this._scene.needsPreviousWorldMatr … [truncated]
-     }, Op.c.prototype._thinInstanceUpdateBufferSize = function(pp) {
+       "matrix" === YY ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, QY)) : "previousMatrix" === YY ? this._scene.needsPreviousWorldMatr … [truncated]
+     }, qY.d.prototype._thinInstanceUpdateBufferSize = function(YY) {
```

#### 1878. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23628` → after: `L23628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23628) · [Before (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23628)

```diff
-       pp === Dp.i.ColorKind && (pp = Dp.i.ColorInstanceKind);
+       YY === BY.l.ColorKind && (YY = BY.l.ColorInstanceKind);
```

#### 1879. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23642` → after: `L23642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23642) · [Before (L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23642)

```diff
-         gp ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", zp, !1), this._thinInstanceDataStorage.matrixData = zp, this._thinInstanceDataStorage.matrixBufferSize = ap, this._scene … [truncated]
+         bY ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", vY, !1), this._thinInstanceDataStorage.matrixData = vY, this._thinInstanceDataStorage.matrixBufferSize = VY, this._scene … [truncated]
```

#### 1880. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23644` → after: `L23644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23644) · [Before (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23644)

```diff
-     }, Op.c.prototype._thinInstanceInitializeUserStorage = function() {
+     }, qY.d.prototype._thinInstanceInitializeUserStorage = function() {
```

#### 1881. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23651` → after: `L23651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23651) · [Before (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23651)

```diff
-     }, Op.c.prototype._disposeThinInstanceSpecificData = function() {
+     }, qY.d.prototype._disposeThinInstanceSpecificData = function() {
```

#### 1882. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23655` → after: `L23655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23655) · [Before (L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23655)

```diff
-   42796: (pp, op, gp) => {
+   43042: (YY, QY, bY) => {
```

#### 1883. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23657-L23658` → after: `L23657-L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23657-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23657-L23658) · [Before (L23657-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23657-L23658)

```diff
-       b: () => rp,
-       e: () => Cp
+       c: () => eY,
+       f: () => FY
```

#### 1884. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23660-L23667` → after: `L23660-L23667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23660-L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23660-L23667) · [Before (L23660-L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23660-L23667)

```diff
-     var Zp, Tp, zp, Op, Dp = gp(42356),
-       ap = gp(42358),
-       Bp = gp(42378),
-       Ip = gp(42143),
-       lp = gp(42311),
-       bp = gp(42581),
-       jp = gp(42347),
-       qp = gp(42190);
+     var lY, HY, vY, qY, BY = bY(42610),
+       VY = bY(42618),
+       yY = bY(42642),
+       pY = bY(42421),
+       ZY = bY(42582),
+       fY = bY(42849),
+       CY = bY(42601),
+       oY = bY(42479);
```

#### 1885. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23704` → after: `L23704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23704) · [Before (L23704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23704)

```diff
-           super(op, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new lp.r(0, 0, 1), this._up = new lp.r(0, 1, 0), this._right = new lp.r(1, 0, 0), this._position = (0, Dp.n)(this, Up, lp.r.Zero()), this._rotation = ((0, Dp.n)(this, r … [truncated]
+           super(QY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new ZY.l(0, 0, 1), this._up = new ZY.l(0, 1, 0), this._right = new ZY.l(1, 0, 0), this._position = (0, BY.l)(this, KY, ZY.l.Zero()), this._rotation = ((0, BY.l)(this, e … [truncated]
```

#### 1886. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23737` → after: `L23737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23737) · [Before (L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23737)

```diff
-           this._rotationQuaternion = pp, pp && this._rotation.FQ(0), this._markAsDirtyInternal()
+           this._rotationQuaternion = YY, YY && this._rotation.W8(0), this._markAsDirtyInternal()
```

#### 1887. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23743` → after: `L23743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23743) · [Before (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23743)

```diff
-           return lp.r.TransformNormalFromFloatsToRef(0, 0, this.rK().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+           return ZY.l.TransformNormalFromFloatsToRef(0, 0, this.F_().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
```

#### 1888. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23746` → after: `L23746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23746) · [Before (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23746)

```diff
-           return lp.r.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
+           return ZY.l.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
```

#### 1889. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23749` → after: `L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23749) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23749)

```diff
-           return lp.r.TransformNormalFromFloatsToRef(this.rK().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
+           return ZY.l.TransformNormalFromFloatsToRef(this.F_().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
```

#### 1890. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23752` → after: `L23752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23752) · [Before (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23752)

```diff
-           return this._poseMatrix ? (this._poseMatrix.Ix(pp), this) : (this._poseMatrix = pp.clone(), this)
+           return this._poseMatrix ? (this._poseMatrix.K3(YY), this) : (this._poseMatrix = YY.clone(), this)
```

#### 1891. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23755` → after: `L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23755) · [Before (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23755)

```diff
-           return this._poseMatrix || (this._poseMatrix = lp.c.Identity()), this._poseMatrix
+           return this._poseMatrix || (this._poseMatrix = ZY.d.Identity()), this._poseMatrix
```

#### 1892. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23780` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23780) · [Before (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23780)

```diff
-           return this._pivotMatrix.Ix(pp), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = op, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrix … [truncated]
+           return this._pivotMatrix.K3(YY), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = QY, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrix … [truncated]
```

#### 1893. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23794` → after: `L23794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23794) · [Before (L23794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23794)

```diff
-         wZp() {
+         DHY() {
```

#### 1894. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23796` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23796) · [Before (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23796)

```diff
-           return pp ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.FQ(0), this._rotationQuaternion = this._rotationQuaternion || lp.d.Identity(), pp.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0 … [truncated]
+           return YY ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.W8(0), this._rotationQuaternion = this._rotationQuaternion || ZY.f.Identity(), YY.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0 … [truncated]
```

#### 1895. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23801` → after: `L23801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23801) · [Before (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23801)

```diff
-         get uZp() {
+         get LHY() {
```

#### 1896. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23815-L23816` → after: `L23815-L23816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23815-L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23815-L23816) · [Before (L23815-L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23815-L23816)

```diff
-             const pp = lp.l.Matrix[0];
-             this.parent.getWorldMatrix().invertToRef(pp), lp.r.TransformCoordinatesFromFloatsToRef(op, gp, Zp, pp, this.position)
+             const YY = ZY.h.Matrix[0];
+             this.parent.getWorldMatrix().invertToRef(YY), ZY.l.TransformCoordinatesFromFloatsToRef(QY, bY, lY, YY, this.position)
```

#### 1897. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23818` → after: `L23818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23818) · [Before (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23818)

```diff
-           return this._absolutePosition.Ix(pp), this
+           return this._absolutePosition.K3(YY), this
```

#### 1898. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23821` → after: `L23821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23821) · [Before (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23821)

```diff
-           return this.computeWorldMatrix(), this.position = lp.r.TransformNormal(pp, this._localMatrix), this
+           return this.computeWorldMatrix(), this.position = ZY.l.TransformNormal(YY, this._localMatrix), this
```

#### 1899. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23825-L23826` → after: `L23825-L23826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23825-L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23825-L23826) · [Before (L23825-L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23825-L23826)

```diff
-           const pp = lp.l.Matrix[0];
-           return this._localMatrix.invertToRef(pp), lp.r.TransformNormal(this.position, pp)
+           const YY = ZY.h.Matrix[0];
+           return this._localMatrix.invertToRef(YY), ZY.l.TransformNormal(this.position, YY)
```

#### 1900. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23829` → after: `L23829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23829) · [Before (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23829)

```diff
-           return this.computeWorldMatrix(!0), this.position = lp.r.TransformCoordinates(pp, this._localMatrix), this
+           return this.computeWorldMatrix(!0), this.position = ZY.l.TransformCoordinates(YY, this._localMatrix), this
```

#### 1901. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23840` → after: `L23840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23840) · [Before (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23840)

```diff
-               const pp = lp.l.Matrix[0];
+               const YY = ZY.h.Matrix[0];
```

#### 1902. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23842` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23842) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23842)

```diff
-               const op = lp.l.Matrix[1];
+               const QY = ZY.h.Matrix[1];
```

#### 1903. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23845-L23847` → after: `L23845-L23847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23845-L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23845-L23847) · [Before (L23845-L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23845-L23847)

```diff
-               const pp = lp.l.Quaternion[0];
-               lp.d.FromEulerVectorToRef(this.rotation, pp);
-               const op = lp.l.Matrix[0];
+               const YY = ZY.h.Quaternion[0];
+               ZY.f.FromEulerVectorToRef(this.rotation, YY);
+               const QY = ZY.h.Matrix[0];
```

#### 1904. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23849` → after: `L23849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23849) · [Before (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23849)

```diff
-               const gp = lp.l.Matrix[1];
+               const bY = ZY.h.Matrix[1];
```

#### 1905. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23853-L23854` → after: `L23853-L23854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23853-L23854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23853-L23854) · [Before (L23853-L23854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23853-L23854)

```diff
-         nZp(pp) {
-           const op = lp.r.Zero();
+         CHY(YY) {
+           const QY = ZY.l.Zero();
```

#### 1906. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23858` → after: `L23858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23858) · [Before (L23858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23858)

```diff
-           return lp.r.TransformNormalToRef(pp, this.getWorldMatrix(), op), this
+           return ZY.l.TransformNormalToRef(YY, this.getWorldMatrix(), QY), this
```

#### 1907. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23867` → after: `L23867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23867) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23867)

```diff
-           return this.rotationQuaternion ? lp.d.RotationYawPitchRollToRef(Tp + op, Op + gp, Zp, this.rotationQuaternion) : (this.rotation.x = Op + gp, this.rotation.y = Tp + op, this.rotation.z = Zp), this
+           return this.rotationQuaternion ? ZY.f.RotationYawPitchRollToRef(HY + QY, qY + bY, lY, this.rotationQuaternion) : (this.rotation.x = qY + bY, this.rotation.y = HY + QY, this.rotation.z = lY), this
```

#### 1908. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23871` → after: `L23871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23871) · [Before (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23871)

```diff
-           0 == this.rK().getRenderId() && this.computeWorldMatrix(!0);
+           0 == this.F_().getRenderId() && this.computeWorldMatrix(!0);
```

#### 1909. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23874-L23875` → after: `L23874-L23875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23874-L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23874-L23875) · [Before (L23874-L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23874-L23875)

```diff
-             const op = lp.l.Matrix[0];
-             gp.invertToRef(op), pp = lp.r.TransformCoordinates(pp, op)
+             const QY = ZY.h.Matrix[0];
+             bY.invertToRef(QY), YY = ZY.l.TransformCoordinates(YY, QY)
```

#### 1910. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23877` → after: `L23877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23877) · [Before (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23877)

```diff
-           return this.setPivotMatrix(lp.c.Translation(-pp.x, -pp.y, -pp.z), !0)
+           return this.setPivotMatrix(ZY.d.Translation(-YY.x, -YY.y, -YY.z), !0)
```

#### 1911. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23880` → after: `L23880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23880) · [Before (L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23880)

```diff
-           const pp = lp.r.Zero();
+           const YY = ZY.l.Zero();
```

#### 1912. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23887` → after: `L23887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23887) · [Before (L23887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23887)

```diff
-           const pp = lp.r.Zero();
+           const YY = ZY.l.Zero();
```

#### 1913. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23891` → after: `L23891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23891) · [Before (L23891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23891)

```diff
-           return this.getPivotPointToRef(pp), lp.r.TransformCoordinatesToRef(pp, this.getWorldMatrix(), pp), this
+           return this.getPivotPointToRef(YY), ZY.l.TransformCoordinatesToRef(YY, this.getWorldMatrix(), YY), this
```

#### 1914. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23893` → after: `L23893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23893) · [Before (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23893)

```diff
-         LZp(pp) {
+         pHY(YY) {
```

#### 1915. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23896-L23897` → after: `L23896-L23897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23896-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23896-L23897) · [Before (L23896-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23896-L23897)

```diff
-             for (const op of this._children) op.LZp(pp);
-           return super.LZp(pp)
+             for (const QY of this._children) QY.pHY(YY);
+           return super.pHY(YY)
```

#### 1916. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23903-L23908` → after: `L23903-L23908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23903-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23903-L23908) · [Before (L23903-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23903-L23908)

```diff
-           const Tp = lp.l.Quaternion[0],
-             zp = lp.l.Gy[0],
-             Op = lp.l.Gy[1],
-             Dp = lp.l.Matrix[1];
-           lp.c.IdentityToRef(Dp);
-           const ap = lp.l.Matrix[0];
+           const HY = ZY.h.Quaternion[0],
+             vY = ZY.h.Rm[0],
+             qY = ZY.h.Rm[1],
+             BY = ZY.h.Matrix[1];
+           ZY.d.IdentityToRef(BY);
+           const VY = ZY.h.Matrix[0];
```

#### 1917. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23911` → after: `L23911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23911) · [Before (L23911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23911)

```diff
-           return Bp || (Bp = pp._TmpRotation, lp.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Bp)), lp.c.ComposeToRef(this.Al, Bp, this.position, ap), this.parent && ap.multiplyToRef(this.parent.computeWorldMatrix(!0), ap), op && (op.computeWo … [truncated]
+           return yY || (yY = YY._TmpRotation, ZY.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, yY)), ZY.d.ComposeToRef(this.KZ, yY, this.position, VY), this.parent && VY.multiplyToRef(this.parent.computeWorldMatrix(!0), VY), QY && (QY.computeWo … [truncated]
```

#### 1918. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23936` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23936) · [Before (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23936)

```diff
-           if (op.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.FQ(0)), Zp && 0 !== Zp) {
+           if (QY.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.W8(0)), lY && 0 !== lY) {
```

#### 1919. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23939-L23940` → after: `L23939-L23940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23939-L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23939-L23940) · [Before (L23939-L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23939-L23940)

```diff
-                 Zp = lp.l.Matrix[0];
-               pp.invertToRef(Zp), op = lp.r.TransformNormal(op, Zp), pp.determinant() < 0 && (gp *= -1)
+                 lY = ZY.h.Matrix[0];
+               YY.invertToRef(lY), QY = ZY.l.TransformNormal(QY, lY), YY.determinant() < 0 && (bY *= -1)
```

#### 1920. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23942-L23943` → after: `L23942-L23943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23942-L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23942-L23943) · [Before (L23942-L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23942-L23943)

```diff
-             Tp = lp.d.RotationAxisToRef(op, gp, pp._RotationAxisCache), Tp.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
-           } else Tp = lp.d.RotationAxisToRef(op, gp, pp._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Tp, this.rotationQuaternion);
+             HY = ZY.f.RotationAxisToRef(QY, bY, YY._RotationAxisCache), HY.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
+           } else HY = ZY.f.RotationAxisToRef(QY, bY, YY._RotationAxisCache), this.rotationQuaternion.multiplyToRef(HY, this.rotationQuaternion);
```

#### 1921. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23947-L23956` → after: `L23947-L23956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23947-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23947-L23956) · [Before (L23947-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23947-L23956)

```diff
-           op.normalize(), this.rotationQuaternion || (this.rotationQuaternion = lp.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.FQ(0));
-           const Zp = lp.l.Gy[0],
-             Tp = lp.l.Gy[1],
-             zp = lp.l.Gy[2],
-             Op = lp.l.Quaternion[0],
-             Dp = lp.l.Matrix[0],
-             ap = lp.l.Matrix[1],
-             Bp = lp.l.Matrix[2],
-             Ip = lp.l.Matrix[3];
-           return pp.subtractToRef(this.position, Zp), lp.c.TranslationToRef(Zp.x, Zp.y, Zp.z, Dp), lp.c.TranslationToRef(-Zp.x, -Zp.y, -Zp.z, ap), lp.c.RotationAxisToRef(op, gp, Bp), ap.multiplyToRef(Bp, Ip), Ip.multiplyToRef(Dp, Ip), Ip.decompose(Tp, Op, zp), this.position.addIn … [truncated]
+           QY.normalize(), this.rotationQuaternion || (this.rotationQuaternion = ZY.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.W8(0));
+           const lY = ZY.h.Rm[0],
+             HY = ZY.h.Rm[1],
+             vY = ZY.h.Rm[2],
+             qY = ZY.h.Quaternion[0],
+             BY = ZY.h.Matrix[0],
+             VY = ZY.h.Matrix[1],
+             yY = ZY.h.Matrix[2],
+             pY = ZY.h.Matrix[3];
+           return YY.subtractToRef(this.position, lY), ZY.d.TranslationToRef(lY.x, lY.y, lY.z, BY), ZY.d.TranslationToRef(-lY.x, -lY.y, -lY.z, VY), ZY.d.RotationAxisToRef(QY, bY, yY), VY.multiplyToRef(yY, pY), pY.multiplyToRef(BY, pY), pY.decompose(HY, qY, vY), this.position.addIn … [truncated]
```

#### 1922. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23969-L23971` → after: `L23969-L23971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23969-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23969-L23971) · [Before (L23969-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23969-L23971)

```diff
-           this.rotationQuaternion ? Zp = this.rotationQuaternion : (Zp = lp.l.Quaternion[1], lp.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Zp));
-           const Tp = lp.l.Quaternion[0];
-           return lp.d.RotationYawPitchRollToRef(op, pp, gp, Tp), Zp.multiplyInPlace(Tp), this.rotationQuaternion || Zp.toEulerAnglesToRef(this.rotation), this
+           this.rotationQuaternion ? lY = this.rotationQuaternion : (lY = ZY.h.Quaternion[1], ZY.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, lY));
+           const HY = ZY.h.Quaternion[0];
+           return ZY.f.RotationYawPitchRollToRef(QY, YY, bY, HY), lY.multiplyInPlace(HY), this.rotationQuaternion || lY.toEulerAnglesToRef(this.rotation), this
```

#### 1923. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23983` → after: `L23983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23983) · [Before (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23983)

```diff
-           const Zp = this.rK().getRenderId();
+           const lY = this.F_().getRenderId();
```

#### 1924. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23985` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23985) · [Before (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23985)

```diff
-           gp = gp || this.rK().activeCamera, this._updateCache();
+           bY = bY || this.F_().activeCamera, this._updateCache();
```

#### 1925. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23993` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23993) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23993)

```diff
-             ap = pp._TmpTranslation, ap.lgp(this._position.x + op[12], this._position.y + op[13], this._position.z + op[14])
+             VY = YY._TmpTranslation, VY.TbY(this._position.x + QY[12], this._position.y + QY[13], this._position.z + QY[14])
```

#### 1926. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23995` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23995) · [Before (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23995)

```diff
-           if (Op.lgp(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
+           if (qY.TbY(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
```

#### 1927. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23997` → after: `L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23997) · [Before (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23997)

```diff
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(lp.d.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.lgp(0, 0, 0))
+               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(ZY.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.TbY(0, 0, 0))
```

#### 1928. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L23999` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L23999) · [Before (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L23999)

```diff
-           } else Dp = pp._TmpRotation, lp.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Dp);
+           } else BY = YY._TmpRotation, ZY.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, BY);
```

#### 1929. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24001-L24005` → after: `L24001-L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24001-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24001-L24005) · [Before (L24001-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24001-L24005)

```diff
-             const pp = lp.l.Matrix[1];
-             lp.c.ScalingToRef(Op.x, Op.y, Op.z, pp);
-             const op = lp.l.Matrix[0];
-             Dp.toRotationMatrix(op), this._pivotMatrix.multiplyToRef(pp, lp.l.Matrix[4]), lp.l.Matrix[4].multiplyToRef(op, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else lp.c.ComposeToRef(Op, Dp, ap, this._localMatrix);
+             const YY = ZY.h.Matrix[1];
+             ZY.d.ScalingToRef(qY.x, qY.y, qY.z, YY);
+             const QY = ZY.h.Matrix[0];
+             BY.toRotationMatrix(QY), this._pivotMatrix.multiplyToRef(YY, ZY.h.Matrix[4]), ZY.h.Matrix[4].multiplyToRef(QY, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
+           } else ZY.d.ComposeToRef(qY, BY, VY, this._localMatrix);
```

#### 1930. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24010-L24015` → after: `L24010-L24015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24010-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24010-L24015) · [Before (L24010-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24010-L24015)

```diff
-                 pp.getSkeleton().prepare(), pp.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), lp.l.Matrix[7])
-               } else lp.l.Matrix[7].Ix(zp.getWorldMatrix());
-               const op = lp.l.Gy[5],
-                 gp = lp.l.Gy[6],
-                 Zp = lp.l.Quaternion[0];
-               lp.l.Matrix[7].decompose(gp, Zp, op), lp.c.ScalingToRef(gp.x, gp.y, gp.z, lp.l.Matrix[7]), lp.l.Matrix[7].setTranslation(op), pp.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Zp, op), this._localMatrix.setTranslation(op)), this._local … [truncated]
+                 YY.getSkeleton().prepare(), YY.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), ZY.h.Matrix[7])
+               } else ZY.h.Matrix[7].K3(vY.getWorldMatrix());
+               const QY = ZY.h.Rm[5],
+                 bY = ZY.h.Rm[6],
+                 lY = ZY.h.Quaternion[0];
+               ZY.h.Matrix[7].decompose(bY, lY, QY), ZY.d.ScalingToRef(bY.x, bY.y, bY.z, ZY.h.Matrix[7]), ZY.h.Matrix[7].setTranslation(QY), YY.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(lY, QY), this._localMatrix.setTranslation(QY)), this._local … [truncated]
```

#### 1931. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24018` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24018) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24018)

```diff
-               pp.getSkeleton().prepare(), this._localMatrix.multiplyToRef(pp.getFinalMatrix(), lp.l.Matrix[6]), lp.l.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
+               YY.getSkeleton().prepare(), this._localMatrix.multiplyToRef(YY.getFinalMatrix(), ZY.h.Matrix[6]), ZY.h.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
```

#### 1932. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24021` → after: `L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24021) · [Before (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24021)

```diff
-           } else this._worldMatrix.Ix(this._localMatrix);
+           } else this._worldMatrix.K3(this._localMatrix);
```

#### 1933. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24024` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24024) · [Before (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24024)

```diff
-               const op = lp.l.Gy[0];
+               const QY = ZY.h.Rm[0];
```

#### 1934. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24027-L24029` → after: `L24027-L24029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24027-L24029) · [Before (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24027-L24029)

```diff
-               this._worldMatrix.invertToRef(lp.l.Matrix[1]);
-               const Tp = lp.l.Gy[1];
-               lp.r.TransformCoordinatesToRef(Zp, lp.l.Matrix[1], Tp), Tp.normalize();
+               this._worldMatrix.invertToRef(ZY.h.Matrix[1]);
+               const HY = ZY.h.Rm[1];
+               ZY.l.TransformCoordinatesToRef(lY, ZY.h.Matrix[1], HY), HY.normalize();
```

#### 1935. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24033-L24037` → after: `L24033-L24037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24033-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24033-L24037) · [Before (L24033-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24033-L24037)

```diff
-               if (lp.d.RotationYawPitchRollToRef(zp, Dp, 0, lp.l.Quaternion[0]), (this.billboardMode & pp.BILLBOARDMODE_ALL) !== pp.BILLBOARDMODE_ALL) {
-                 const op = lp.l.Gy[1];
-                 lp.l.Quaternion[0].toEulerAnglesToRef(op), (this.billboardMode & pp.BILLBOARDMODE_X) !== pp.BILLBOARDMODE_X && (op.x = 0), (this.billboardMode & pp.BILLBOARDMODE_Y) !== pp.BILLBOARDMODE_Y && (op.y = 0), (this.billboardMode & pp.BILLBOARDMODE_Z) !== pp.BILLBOARDMOD … [truncated]
-               } else lp.c.FromQuaternionToRef(lp.l.Quaternion[0], lp.l.Matrix[0]);
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(lp.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(lp.l.Gy[0])
+               if (ZY.f.RotationYawPitchRollToRef(vY, BY, 0, ZY.h.Quaternion[0]), (this.billboardMode & YY.BILLBOARDMODE_ALL) !== YY.BILLBOARDMODE_ALL) {
+                 const QY = ZY.h.Rm[1];
+                 ZY.h.Quaternion[0].toEulerAnglesToRef(QY), (this.billboardMode & YY.BILLBOARDMODE_X) !== YY.BILLBOARDMODE_X && (QY.x = 0), (this.billboardMode & YY.BILLBOARDMODE_Y) !== YY.BILLBOARDMODE_Y && (QY.y = 0), (this.billboardMode & YY.BILLBOARDMODE_Z) !== YY.BILLBOARDMOD … [truncated]
+               } else ZY.d.FromQuaternionToRef(ZY.h.Quaternion[0], ZY.h.Matrix[0]);
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(ZY.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(ZY.h.Rm[0])
```

#### 1936. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24039-L24045` → after: `L24039-L24045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24039-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24039-L24045) · [Before (L24039-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24039-L24045)

```diff
-               const op = lp.l.Gy[0];
-               this._worldMatrix.getTranslationToRef(op), lp.l.Matrix[1].Ix(gp.getViewMatrix());
-               const Zp = this.rK().useRightHandedSystem;
-               if (Zp && lp.l.Matrix[1].multiplyToRef(pp._TmpRHRestore, lp.l.Matrix[1]), lp.l.Matrix[1].setTranslationFromFloats(0, 0, 0), lp.l.Matrix[1].invertToRef(lp.l.Matrix[0]), (this.billboardMode & pp.BILLBOARDMODE_ALL) !== pp.BILLBOARDMODE_ALL) {
-                 lp.l.Matrix[0].decompose(void 0, lp.l.Quaternion[0], void 0);
-                 const op = lp.l.Gy[1];
-                 lp.l.Quaternion[0].toEulerAnglesToRef(op), (this.billboardMode & pp.BILLBOARDMODE_X) !== pp.BILLBOARDMODE_X && (op.x = 0), (this.billboardMode & pp.BILLBOARDMODE_Y) !== pp.BILLBOARDMODE_Y && (op.y = 0), (this.billboardMode & pp.BILLBOARDMODE_Z) !== pp.BILLBOARDMOD … [truncated]
+               const QY = ZY.h.Rm[0];
+               this._worldMatrix.getTranslationToRef(QY), ZY.h.Matrix[1].K3(bY.getViewMatrix());
+               const lY = this.F_().useRightHandedSystem;
+               if (lY && ZY.h.Matrix[1].multiplyToRef(YY._TmpRHRestore, ZY.h.Matrix[1]), ZY.h.Matrix[1].setTranslationFromFloats(0, 0, 0), ZY.h.Matrix[1].invertToRef(ZY.h.Matrix[0]), (this.billboardMode & YY.BILLBOARDMODE_ALL) !== YY.BILLBOARDMODE_ALL) {
+                 ZY.h.Matrix[0].decompose(void 0, ZY.h.Quaternion[0], void 0);
+                 const QY = ZY.h.Rm[1];
+                 ZY.h.Quaternion[0].toEulerAnglesToRef(QY), (this.billboardMode & YY.BILLBOARDMODE_X) !== YY.BILLBOARDMODE_X && (QY.x = 0), (this.billboardMode & YY.BILLBOARDMODE_Y) !== YY.BILLBOARDMODE_Y && (QY.y = 0), (this.billboardMode & YY.BILLBOARDMODE_Z) !== YY.BILLBOARDMOD … [truncated]
```

#### 1937. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24047-L24048` → after: `L24047-L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24047-L24048) · [Before (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24047-L24048)

```diff
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(lp.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(lp.l.Gy[0])
-             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : zp && zp._nonUniformScaling ? this._updateNonUniformScalingState(zp._nonUniformScaling) : this._up … [truncated]
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(ZY.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(ZY.h.Rm[0])
+             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : vY && vY._nonUniformScaling ? this._updateNonUniformScalingState(vY._nonUniformScaling) : this._up … [truncated]
```

#### 1938. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24058` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24058) · [Before (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24058)

```diff
-                 const pp = lp.l.Matrix[0];
+                 const YY = ZY.h.Matrix[0];
```

#### 1939. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24060-L24061` → after: `L24060-L24061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24060-L24061) · [Before (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24060-L24061)

```diff
-                 const op = lp.l.Quaternion[0];
-                 pp.decompose(gp.Al, op, gp.position), gp.rotationQuaternion ? gp.rotationQuaternion.Ix(op) : op.toEulerAnglesToRef(gp.rotation)
+                 const QY = ZY.h.Quaternion[0];
+                 YY.decompose(bY.KZ, QY, bY.position), bY.rotationQuaternion ? bY.rotationQuaternion.K3(QY) : QY.toEulerAnglesToRef(bY.rotation)
```

#### 1940. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24065` → after: `L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24065) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24065)

```diff
-           this.Al.lgp(1, 1, 1), this.position.lgp(0, 0, 0), this.rotation.lgp(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = lp.d.Identity()), this._worldMatrix = lp.c.Identity()
+           this.KZ.TbY(1, 1, 1), this.position.TbY(0, 0, 0), this.rotation.TbY(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = ZY.f.Identity()), this._worldMatrix = ZY.d.Identity()
```

#### 1941. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24076` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24076) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24076)

```diff
-           return pp || (pp = this.rK().activeCamera), lp.r.TransformCoordinates(this.getAbsolutePosition(), pp.getViewMatrix())
+           return YY || (YY = this.F_().activeCamera), ZY.l.TransformCoordinates(this.getAbsolutePosition(), YY.getViewMatrix())
```

#### 1942. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24080` → after: `L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24080) · [Before (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24080)

```diff
-           return pp || (pp = this.rK().activeCamera), this.getAbsolutePosition().subtract(pp.globalPosition).length()
+           return YY || (YY = this.F_().activeCamera), this.getAbsolutePosition().subtract(YY.globalPosition).length()
```

#### 1943. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24083` → after: `L24083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24083) · [Before (L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24083)

```diff
-           const Tp = Bp.d.Clone((() => new pp(op, this.rK())), this);
+           const HY = yY.e.Clone((() => new YY(QY, this.F_())), this);
```

#### 1944. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24094-L24095` → after: `L24094-L24095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24094-L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24094-L24095) · [Before (L24094-L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24094-L24095)

```diff
-           const op = Bp.d.Serialize(this, pp);
-           return op.type = this.getClassName(), op.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(op), op.localMatrix = this.getPivotMatrix().Dgp(), op.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (op.wZp = !0), Bp.d.AppendSerializedAnimatio … [truncated]
+           const QY = yY.e.Serialize(this, YY);
+           return QY.type = this.getClassName(), QY.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(QY), QY.localMatrix = this.getPivotMatrix().nbY(), QY.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (QY.DHY = !0), yY.e.AppendSerializedAnimatio … [truncated]
```

#### 1945. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24103` → after: `L24103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24103) · [Before (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24103)

```diff
-           if (this.rK().stopAnimation(this), this.rK().removeTransformNode(this), this._parentContainer) {
+           if (this.F_().stopAnimation(this), this.F_().removeTransformNode(this), this._parentContainer) {
```

#### 1946. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24119` → after: `L24119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24119) · [Before (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24119)

```diff
-           op && (this.rotationQuaternion ? (Tp = this.rotationQuaternion.clone(), this.rotationQuaternion.lgp(0, 0, 0, 1)) : this.rotation && (Zp = this.rotation.clone(), this.rotation.lgp(0, 0, 0)));
+           QY && (this.rotationQuaternion ? (HY = this.rotationQuaternion.clone(), this.rotationQuaternion.TbY(0, 0, 0, 1)) : this.rotation && (lY = this.rotation.clone(), this.rotation.TbY(0, 0, 0)));
```

#### 1947. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24125` → after: `L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24125) · [Before (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24125)

```diff
-           return this.Al.scaleInPlace(ap), op && (this.rotationQuaternion && Tp ? this.rotationQuaternion.Ix(Tp) : this.rotation && Zp && this.rotation.Ix(Zp)), this
+           return this.KZ.scaleInPlace(VY), QY && (this.rotationQuaternion && HY ? this.rotationQuaternion.K3(HY) : this.rotation && lY && this.rotation.K3(lY)), this
```

#### 1948. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24132` → after: `L24132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24132) · [Before (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24132)

```diff
-         op = [(0, ap.I)("position")], gp = [(0, ap.I)("rotation")], Zp = [(0, ap.E)("rotationQuaternion")], Tp = [(0, ap.I)("Al")], zp = [(0, ap.J)("billboardMode")], Op = [(0, ap.J)()], jp = [(0, ap.J)("infiniteDistance")], qp = [(0, ap.J)()], Cp = [(0, ap.J)()], (0, Dp.j)(null, … [truncated]
+         QY = [(0, VY.C)("position")], bY = [(0, VY.C)("rotation")], lY = [(0, VY.w)("rotationQuaternion")], HY = [(0, VY.C)("KZ")], vY = [(0, VY.F)("billboardMode")], qY = [(0, VY.F)()], CY = [(0, VY.F)("infiniteDistance")], oY = [(0, VY.F)()], FY = [(0, VY.F)()], (0, BY.k)(null, … [truncated]
```

#### 1949. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24145` → after: `L24145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24145) · [Before (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24145)

```diff
-         }, Up, rp), (0, Dp.j)(null, null, gp, {
+         }, KY, eY), (0, BY.k)(null, null, bY, {
```

#### 1950. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24158` → after: `L24158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24158) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24158)

```diff
-         }, dp, Vp), (0, Dp.j)(null, null, Zp, {
+         }, DY, GY), (0, BY.k)(null, null, lY, {
```

#### 1951. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24171` → after: `L24171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24171) · [Before (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24171)

```diff
-         }, vp, Sp), (0, Dp.j)(null, null, Tp, {
+         }, AY, LY), (0, BY.k)(null, null, HY, {
```

#### 1952. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24184` → after: `L24184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24184) · [Before (L24184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24184)

```diff
-         }, Rp, Fp), (0, Dp.j)(null, null, zp, {
+         }, mY, PY), (0, BY.k)(null, null, vY, {
```

#### 1953. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24197` → after: `L24197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24197) · [Before (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24197)

```diff
-         }, Ap, yp), (0, Dp.j)(null, null, Op, {
+         }, rY, jY), (0, BY.k)(null, null, qY, {
```

#### 1954. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24210` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24210) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24210)

```diff
-         }, sp, Jp), (0, Dp.j)(null, null, jp, {
+         }, cY, hY), (0, BY.k)(null, null, CY, {
```

#### 1955. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24223` → after: `L24223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24223) · [Before (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24223)

```diff
-         }, Lp, kp), (0, Dp.j)(null, null, qp, {
+         }, wY, dY), (0, BY.k)(null, null, oY, {
```

#### 1956. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24236` → after: `L24236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24236) · [Before (L24236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24236)

```diff
-         }, Mp, np), (0, Dp.j)(null, null, Cp, {
+         }, gY, zY), (0, BY.k)(null, null, FY, {
```

#### 1957. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24255` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24255) · [Before (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24255)

```diff
-       })(), pp.BILLBOARDMODE_NONE = 0, pp.BILLBOARDMODE_X = 1, pp.BILLBOARDMODE_Y = 2, pp.BILLBOARDMODE_Z = 4, pp.BILLBOARDMODE_ALL = 7, pp.BILLBOARDMODE_USE_POSITION = 128, pp.BillboardUseParentOrientation = !1, pp._TmpRotation = lp.d.Zero(), pp._TmpScaling = lp.r.Zero(), pp._Tm … [truncated]
+       })(), YY.BILLBOARDMODE_NONE = 0, YY.BILLBOARDMODE_X = 1, YY.BILLBOARDMODE_Y = 2, YY.BILLBOARDMODE_Z = 4, YY.BILLBOARDMODE_ALL = 7, YY.BILLBOARDMODE_USE_POSITION = 128, YY.BillboardUseParentOrientation = !1, YY._TmpRotation = ZY.f.Zero(), YY._TmpScaling = ZY.l.Zero(), YY._Tm … [truncated]
```

#### 1958. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24259-L24260` → after: `L24259-L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24259-L24260) · [Before (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24259-L24260)

```diff
-       const Zp = Bp.d.Parse((() => new Cp(pp.name, op)), pp, op, gp);
-       if (pp.localMatrix ? Zp.setPreTransformMatrix(lp.c.FromArray(pp.localMatrix)) : pp.pivotMatrix && Zp.setPivotMatrix(lp.c.FromArray(pp.pivotMatrix)), Zp.dF(pp.isEnabled), Zp._waitingParsedUniqueId = pp.uniqueId, void 0 !== pp.parentId && (Zp._waitingParentId = pp.parentId),  … [truncated]
+       const lY = yY.e.Parse((() => new FY(YY.name, QY)), YY, QY, bY);
+       if (YY.localMatrix ? lY.setPreTransformMatrix(ZY.d.FromArray(YY.localMatrix)) : YY.pivotMatrix && lY.setPivotMatrix(ZY.d.FromArray(YY.pivotMatrix)), lY.sG(YY.isEnabled), lY._waitingParsedUniqueId = YY.uniqueId, void 0 !== YY.parentId && (lY._waitingParentId = YY.parentId),  … [truncated]
```

#### 1959. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24263` → after: `L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24263) · [Before (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24263)

```diff
-             Tp = (0, jp.e)("BABYLON.Animation");
+             HY = (0, CY.d)("BABYLON.Animation");
```

#### 1960. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24274` → after: `L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24274) · [Before (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24274)

```diff
-     }(Zp = Cp.prototype).fZp ?? (Zp.fZp = (0, qp.f)("TransformNode", "fZp")), (Tp = Cp.prototype).applyImpulse ?? (Tp.applyImpulse = (0, qp.f)("TransformNode", "applyImpulse")), (zp = Cp.prototype).applyAngularImpulse ?? (zp.applyAngularImpulse = (0, qp.f)("TransformNode", "apply … [truncated]
+     }(lY = FY.prototype).dHY ?? (lY.dHY = (0, oY.e)("TransformNode", "dHY")), (HY = FY.prototype).applyImpulse ?? (HY.applyImpulse = (0, oY.e)("TransformNode", "applyImpulse")), (vY = FY.prototype).applyAngularImpulse ?? (vY.applyAngularImpulse = (0, oY.e)("TransformNode", "apply … [truncated]
```

#### 1961. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24276` → after: `L24276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24276) · [Before (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24276)

```diff
-   42328: (pp, op, gp) => {
+   42592: (YY, QY, bY) => {
```

#### 1962. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24289` → after: `L24288-L24289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24288-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24288-L24289) · [Before (L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24289)

```diff
-       f: () => Op
+       f: () => HY,
+       i: () => qY
```

#### 1963. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24314` → after: `L24314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24314) · [Before (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24314)

```diff
-   42758: (pp, op, gp) => {
+   43011: (YY, QY, bY) => {
```

#### 1964. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24367-L24370` → after: `L24367-L24370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24367-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24367-L24370) · [Before (L24367-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24367-L24370)

```diff
-       e: () => Tp,
-       h: () => ap,
-       k: () => Dp,
-       m: () => Op
+       d: () => HY,
+       f: () => VY,
+       g: () => BY,
+       h: () => qY
```

#### 1965. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24373` → after: `L24373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24373) · [Before (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24373)

```diff
-   42364: (pp, op, gp) => {
+   42625: (YY, QY, bY) => {
```

#### 1966. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24375-L24376` → after: `L24375-L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24375-L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24375-L24376) · [Before (L24375-L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24375-L24376)

```diff
-       e: () => ap,
-       h: () => Bp
+       d: () => VY,
+       e: () => yY
```

#### 1967. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24394` → after: `L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24394) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24394)

```diff
-       return "function" === typeof pp ? pp : pp?.constructor
+       return "function" === typeof YY ? YY : YY?.constructor
```

#### 1968. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24398` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24398) · [Before (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24398)

```diff
-       if (!pp) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Op)}) polyfill must run before decorated classes are evaluated.`);
+       if (!YY) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(qY)}) polyfill must run before decorated classes are evaluated.`);
```

#### 1969. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24419` → after: `L24419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24419) · [Before (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24419)

```diff
-   42358: (pp, op, gp) => {
+   42618: (YY, QY, bY) => {
```

#### 1970. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24421-L24422` → after: `L24421-L24422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24421-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24421-L24422) · [Before (L24421-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24421-L24422)

```diff
-       A: () => bp,
-       E: () => Cp,
+       B: () => pY,
+       C: () => ZY,
```

#### 1971. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24424-L24433` → after: `L24424-L24433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24424-L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24424-L24433) · [Before (L24424-L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24424-L24433)

```diff
-       H: () => Ip,
-       I: () => lp,
-       J: () => Op,
-       d: () => zp,
-       h: () => rp,
-       l: () => jp,
-       p: () => ap,
-       r: () => qp,
-       s: () => Bp,
-       w: () => ip
+       c: () => vY,
+       e: () => eY,
+       i: () => CY,
+       k: () => VY,
+       n: () => oY,
+       q: () => yY,
+       t: () => xY,
+       u: () => fY,
+       w: () => FY,
+       z: () => BY
```

#### 1972. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24435` → after: `L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24435) · [Before (L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24435)

```diff
-     var Zp = gp(42364);
+     var lY = bY(42625);
```

#### 1973. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24441` → after: `L24441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24441) · [Before (L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24441)

```diff
-           Op = (0, Zp.e)(Tp.metadata);
+           qY = (0, lY.d)(HY.metadata);
```

#### 1974. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24538` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24538) · [Before (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24538)

```diff
-   42378: (pp, op, gp) => {
+   42642: (YY, QY, bY) => {
```

#### 1975. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24540` → after: `L24540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24540) · [Before (L24540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24540)

```diff
-       d: () => Bp
+       e: () => yY
```

#### 1976. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24542-L24546` → after: `L24542-L24546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24542-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24542-L24546) · [Before (L24542-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24542-L24546)

```diff
-     var Zp = gp(42190),
-       Tp = gp(42385),
-       zp = gp(42390),
-       Op = gp(42311),
-       Dp = gp(42364);
+     var lY = bY(42479),
+       HY = bY(42651),
+       vY = bY(42659),
+       qY = bY(42582),
+       BY = bY(42625);
```

#### 1977. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24550-L24551` → after: `L24550-L24551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24550-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24550-L24551) · [Before (L24550-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24550-L24551)

```diff
-       Tp.d && Tp.d.HasTags(op) && Tp.d.AddTagsTo(zp, Tp.d.GetTags(op, !0));
-       const Op = (0, Dp.h)(zp),
+       HY.c && HY.c.HasTags(QY) && HY.c.AddTagsTo(vY, HY.c.GetTags(QY, !0));
+       const qY = (0, BY.e)(vY),
```

#### 1978. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24565` → after: `L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24565) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24565)

```diff
-             Zp.cloneTexturesOnlyOnce && ap[Dp.uniqueId] ? zp[Tp] = ap[Dp.uniqueId] : (zp[Tp] = gp || Dp.isRenderTarget ? Dp : Dp.clone(), ap[Dp.uniqueId] = zp[Tp]);
+             lY.cloneTexturesOnlyOnce && VY[BY.uniqueId] ? vY[HY] = VY[BY.uniqueId] : (vY[HY] = bY || BY.isRenderTarget ? BY : BY.clone(), VY[BY.uniqueId] = vY[HY]);
```

#### 1979. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24576` → after: `L24576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24576) · [Before (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24576)

```diff
-             zp[Tp] = gp ? Dp : Dp.clone()
+             vY[HY] = bY ? BY : BY.clone()
```

#### 1980. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24592-L24593` → after: `L24592-L24593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24592-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24592-L24593) · [Before (L24592-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24592-L24593)

```diff
-         op || (op = {}), Tp.d && (op.tags = Tp.d.GetTags(pp));
-         const gp = (0, Dp.h)(pp);
+         QY || (QY = {}), HY.c && (QY.tags = HY.c.GetTags(YY));
+         const bY = (0, BY.e)(YY);
```

#### 1981. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24616` → after: `L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24616) · [Before (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24616)

```diff
-               op[zp] = Dp.Dgp();
+               QY[vY] = BY.nbY();
```

#### 1982. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24627` → after: `L24627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24627) · [Before (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24627)

```diff
-         const Tp = (0, Dp.h)(op);
+         const HY = (0, BY.e)(QY);
```

#### 1983. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24642` → after: `L24642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24642) · [Before (L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24642)

```diff
-                 pp[Dp] = zp.b.FromArray(Ip);
+                 YY[BY] = vY.d.FromArray(pY);
```

#### 1984. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24648)

```diff
-                 pp[Dp] = Op.n.FromArray(Ip);
+                 YY[BY] = qY.i.FromArray(pY);
```

#### 1985. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24651` → after: `L24651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24651) · [Before (L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24651)

```diff
-                 pp[Dp] = Op.r.FromArray(Ip);
+                 YY[BY] = qY.l.FromArray(pY);
```

#### 1986. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24660` → after: `L24660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24660) · [Before (L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24660)

```diff
-                 pp[Dp] = zp.c.FromArray(Ip);
+                 YY[BY] = vY.f.FromArray(pY);
```

#### 1987. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24666` → after: `L24666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24666) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24666)

```diff
-                 pp[Dp] = Op.d.FromArray(Ip);
+                 YY[BY] = qY.f.FromArray(pY);
```

#### 1988. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24672` → after: `L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24672) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24672)

```diff
-                 pp[Dp] = Op.c.FromArray(Ip);
+                 YY[BY] = qY.d.FromArray(pY);
```

#### 1989. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24675` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24675) · [Before (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24675)

```diff
-                 pp[Dp] = Op.s.FromArray(Ip)
+                 YY[BY] = qY.o.FromArray(pY)
```

#### 1990. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24683` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24683) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24683)

```diff
-         return Tp.d && Tp.d.AddTagsTo(zp, op.tags), Bp.ParseProperties(op, zp, gp, Zp), zp
+         return HY.c && HY.c.AddTagsTo(vY, QY.tags), yY.ParseProperties(QY, vY, bY, lY), vY
```

#### 1991. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24693` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24693) · [Before (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24693)

```diff
-       throw (0, Zp.h)("ImageProcessingConfiguration")
+       throw (0, lY.g)("ImageProcessingConfiguration")
```

#### 1992. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24695` → after: `L24695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24695) · [Before (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24695)

```diff
-       throw (0, Zp.h)("FresnelParameters")
+       throw (0, lY.g)("FresnelParameters")
```

#### 1993. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24697` → after: `L24697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24697) · [Before (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24697)

```diff
-       throw (0, Zp.h)("ColorCurves")
+       throw (0, lY.g)("ColorCurves")
```

#### 1994. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24699` → after: `L24699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24699) · [Before (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24699)

```diff
-       throw (0, Zp.h)("Texture")
+       throw (0, lY.g)("Texture")
```

#### 1995. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24702` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24702) · [Before (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24702)

```diff
-   42438: (pp, op, gp) => {
+   42708: (YY, QY, bY) => {
```

#### 1996. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24704` → after: `L24704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24704) · [Before (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24704)

```diff
-       b: () => zp
+       e: () => vY
```

#### 1997. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24706` → after: `L24706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24706) · [Before (L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24706)

```diff
-     var Zp = gp(42162);
+     var lY = bY(42441);
```

#### 1998. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24739` → after: `L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24739) · [Before (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24739)

```diff
-             Zp.c.Warn(ap.message)
+             lY.e.Warn(VY.message)
```

#### 1999. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24745` → after: `L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24745) · [Before (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24745)

```diff
-   42190: (pp, op, gp) => {
+   42479: (YY, QY, bY) => {
```

#### 2000. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24749-L24750` → after: `L24749-L24750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24749-L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24749-L24750) · [Before (L24749-L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24749-L24750)

```diff
-       f: () => ap,
-       h: () => Tp
+       e: () => VY,
+       g: () => HY
```

#### 2001. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24755` → after: `L24755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24755) · [Before (L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24755)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Zp[pp]) return Zp[pp] = !0, `${pp} needs to be imported before as it contains a side-effect required by your code.`
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !lY[YY]) return lY[YY] = !0, `${YY} needs to be imported before as it contains a side-effect required by your code.`
```

#### 2002. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24765-L24766` → after: `L24765-L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24765-L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24765-L24766) · [Before (L24765-L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24765-L24766)

```diff
-           const gp = `${pp}.${op}`;
-           zp[gp] || (zp[gp] = !0, console.warn(`[Babylon.js] ${gp}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+           const bY = `${YY}.${QY}`;
+           vY[bY] || (vY[bY] = !0, console.warn(`[Babylon.js] ${bY}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```

#### 2003. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L24792` → after: `L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/320.js#L24792) · [Before (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/320.js#L24792)

```diff
-   42181: (pp, op, gp) => {
+   42456: (YY, QY, bY) => {
```
