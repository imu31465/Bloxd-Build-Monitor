# Changed — Bundle Modifications Report (Part 044 / 119)

- **Updated at**: `2026-12-28T00:08 JST`
- **Part**: `44 / 119` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 043](part-043.md) · [Part 045 →](part-045.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (2282 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1569. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23019` → after: `L23019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23019) · [Before (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23019)

```diff
-         return this._unIndexed && rt !== jt.b.WireFrameFillMode || rt == jt.b.PointFillMode ? kt.drawArraysType(rt, tt.verticesStart, tt.verticesCount, this.forcedInstanceCount || Bt) : rt == jt.b.WireFrameFillMode ? kt.drawElementsType(rt, 0, tt._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && fZ !== WZ.e.WireFrameFillMode || fZ == WZ.e.PointFillMode ? aZ.drawArraysType(fZ, ZZ.verticesStart, ZZ.verticesCount, this.forcedInstanceCount || QZ) : fZ == WZ.e.WireFrameFillMode ? aZ.drawElementsType(fZ, 0, ZZ._linesIndexCount, this.forcedInst … [truncated]
```

#### 1570. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23040` → after: `L23040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23040) · [Before (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23040)

```diff
-         const kt = this.ert(),
+         const aZ = this.WfZ(),
```

#### 1571. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23068-L23069` → after: `L23068-L23069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23068-L23069) · [Before (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23068-L23069)

```diff
-             this._scene.needsPreviousWorldMatrices && (Dt.masterMeshPreviousWorldMatrix ? (Dt.masterMeshPreviousWorldMatrix.copyToArray(Yt.instancesPreviousData, Mt), Dt.masterMeshPreviousWorldMatrix.Htt(rt)) : (Dt.masterMeshPreviousWorldMatrix = rt.clone(), Dt.masterMeshPrevious … [truncated]
-             const tt = rt.ort();
+             this._scene.needsPreviousWorldMatrices && (NZ.masterMeshPreviousWorldMatrix ? (NZ.masterMeshPreviousWorldMatrix.copyToArray(rZ.instancesPreviousData, vZ), NZ.masterMeshPreviousWorldMatrix.MZZ(fZ)) : (NZ.masterMeshPreviousWorldMatrix = fZ.clone(), NZ.masterMeshPrevious … [truncated]
+             const ZZ = fZ.AfZ();
```

#### 1572. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23073` → after: `L23073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23073) · [Before (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23073)

```diff
-             if (kr.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && tt.dBt()?.needAlphaBlendingForMesh(tt.getRenderingMesh())) {
+             if (Qf.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ZZ.YfZ()?.needAlphaBlendingForMesh(ZZ.getRenderingMesh())) {
```

#### 1573. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23077` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23077) · [Before (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23077)

```diff
-                 Bt._distanceToCamera = dt.o.Distance(Bt.getBoundingInfo().boundingSphere.centerWorld, tt)
+                 QZ._distanceToCamera = gZ.l.Distance(QZ.getBoundingInfo().boundingSphere.centerWorld, ZZ)
```

#### 1574. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23084-L23085` → after: `L23084-L23085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23084-L23085) · [Before (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23084-L23085)

```diff
-               Bt.copyToArray(Yt.instancesData, Mt), this._scene.needsPreviousWorldMatrices && (rt._previousWorldMatrix ? (rt._previousWorldMatrix.copyToArray(Yt.instancesPreviousData, Mt), rt._previousWorldMatrix.Htt(Bt)) : (rt._previousWorldMatrix = Bt.clone(), rt._previousWorld … [truncated]
-               const kt = Bt.ort();
+               QZ.copyToArray(rZ.instancesData, vZ), this._scene.needsPreviousWorldMatrices && (fZ._previousWorldMatrix ? (fZ._previousWorldMatrix.copyToArray(rZ.instancesPreviousData, vZ), fZ._previousWorldMatrix.MZZ(QZ)) : (fZ._previousWorldMatrix = QZ.clone(), fZ._previousWorld … [truncated]
+               const aZ = QZ.AfZ();
```

#### 1575. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23092` → after: `L23092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23092) · [Before (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23092)

```diff
-           if (xt && xt.dispose(), nt && nt.dispose(), xt = new Ut.c(kt, Yt.instancesData, !0, 16, !1, !0), Yt.instancesBuffer = xt, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (IZ && IZ.dispose(), CZ && CZ.dispose(), IZ = new KZ.b(aZ, rZ.instancesData, !0, 16, !1, !0), rZ.instancesBuffer = IZ, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 1576. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23097` → after: `L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23097) · [Before (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23097)

```diff
-               vertexArrayObjects: this.eW().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.qJ().getCaps().vertexArrayObject ? {} : void 0
```

#### 1577. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23104` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23104) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23104)

```diff
-           tt.world0 = xt.createVertexBuffer("world0", 0, 4), tt.world1 = xt.createVertexBuffer("world1", 4, 4), tt.world2 = xt.createVertexBuffer("world2", 8, 4), tt.world3 = xt.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (nt = new Ut.c(kt, Yt.i … [truncated]
+           ZZ.world0 = IZ.createVertexBuffer("world0", 0, 4), ZZ.world1 = IZ.createVertexBuffer("world1", 4, 4), ZZ.world2 = IZ.createVertexBuffer("world2", 8, 4), ZZ.world3 = IZ.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (CZ = new KZ.b(aZ, rZ.i … [truncated]
```

#### 1578. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23106` → after: `L23106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23106) · [Before (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23106)

```diff
-         this._processInstancedBuffers(gt, Wt), Nt && void 0 !== St && (this.ert()._activeIndices.addCount(tt.indexCount * it, !1), kt._currentDrawContext && (kt._currentDrawContext.useInstancing = !0), this._bind(tt, Nt, St), this._draw(tt, St, it)), !this._scene.needsPreviousWor … [truncated]
+         this._processInstancedBuffers(pZ, qZ), GZ && void 0 !== sZ && (this.WfZ()._activeIndices.addCount(ZZ.indexCount * uZ, !1), aZ._currentDrawContext && (aZ._currentDrawContext.useInstancing = !0), this._bind(ZZ, GZ, sZ), this._draw(ZZ, sZ, uZ)), !this._scene.needsPreviousWor … [truncated]
```

#### 1579. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23119` → after: `L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23119) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23119)

```diff
-         this.ert()._activeIndices.addCount(tt.indexCount * St, !1), kt._currentDrawContext && (kt._currentDrawContext.useInstancing = !0), this._bind(tt, Bt, rt), this._draw(tt, rt, St), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData & … [truncated]
+         this.WfZ()._activeIndices.addCount(ZZ.indexCount * sZ, !1), aZ._currentDrawContext && (aZ._currentDrawContext.useInstancing = !0), this._bind(ZZ, QZ, fZ), this._draw(ZZ, fZ, sZ), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData & … [truncated]
```

#### 1580. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23123-L23124` → after: `L23123-L23124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23123-L23124) · [Before (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23123-L23124)

```diff
-         const Yt = this.ert(),
-           Dt = Yt.eW();
+         const rZ = this.WfZ(),
+           NZ = rZ.qJ();
```

#### 1581. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23175-L23176` → after: `L23175-L23176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23175-L23176) · [Before (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23175-L23176)

```diff
-         if (this.vrt) {
-           for (let tt = 0; tt < this.vrt.length; tt++) this._getInstancesRenderList(tt);
+         if (this.LfZ) {
+           for (let ZZ = 0; ZZ < this.LfZ.length; ZZ++) this._getInstancesRenderList(ZZ);
```

#### 1582. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23189` → after: `L23189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23189) · [Before (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23189)

```diff
-         const Nt = this._scene.eW(),
+         const GZ = this._scene.qJ(),
```

#### 1583. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23193-L23194` → after: `L23193-L23194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23193-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23193-L23194) · [Before (L23193-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23193-L23194)

```diff
-           for (let Lt = 0; Lt < this.vrt.length; Lt++) {
-             const tt = this.vrt[Lt];
+           for (let yZ = 0; yZ < this.LfZ.length; yZ++) {
+             const ZZ = this.LfZ[yZ];
```

#### 1584. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23200-L23201` → after: `L23200-L23201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23200-L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23200-L23201) · [Before (L23200-L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23200-L23201)

```diff
-         if (!this.vrt) return this;
-         for (const tt of this.vrt) this.render(tt, !1);
+         if (!this.LfZ) return this;
+         for (const ZZ of this.LfZ) this.render(ZZ, !1);
```

#### 1585. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23205-L23206` → after: `L23205-L23206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23205-L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23205-L23206) · [Before (L23205-L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23205-L23206)

```diff
-         const kt = this.ert(),
-           St = kt.eW();
+         const aZ = this.WfZ(),
+           sZ = aZ.qJ();
```

#### 1586. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23221` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23221) · [Before (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23221)

```diff
-           Mt = tt.dBt();
+           vZ = ZZ.YfZ();
```

#### 1587. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23237` → after: `L23237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23237) · [Before (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23237)

```diff
-               St.setAlphaMode(void 0 !== Bt ? Bt : 2, !1, rt)
+               sZ.setAlphaMode(void 0 !== QZ ? QZ : 2, !1, fZ)
```

#### 1588. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23251` → after: `L23251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23251) · [Before (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23251)

```diff
-           Kt = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), tt < 0 && (Kt = Kt === jt.b.ClockWiseSideOrientation ? jt.b.CounterClockWiseSideOrientation : jt.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Kt
+           hZ = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ZZ < 0 && (hZ = hZ === WZ.e.ClockWiseSideOrientation ? WZ.e.CounterClockWiseSideOrientation : WZ.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = hZ
```

#### 1589. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23261` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23261) · [Before (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23261)

```diff
-           Pt.c._BindAttachmentsForEffect(St, Wt) && (!Xt.backFaceCulling && Xt.separateCullingPass && (St.setState(!0, Xt.zOffset, !1, !Zt, Xt.cullBackFaces, Xt.stencil, Xt.zOffsetUnits), this._processRendering(this, tt, Wt, Qt, Yt, nt, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           SZ.d._BindAttachmentsForEffect(sZ, qZ) && (!nZ.backFaceCulling && nZ.separateCullingPass && (sZ.setState(!0, nZ.zOffset, !1, !oZ, nZ.cullBackFaces, nZ.stencil, nZ.zOffsetUnits), this._processRendering(this, ZZ, qZ, JZ, rZ, CZ, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 1590. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23263` → after: `L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23263) · [Before (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23263)

```diff
-           Pt.c._RestoreAttachments(St)
+           SZ.d._RestoreAttachments(sZ)
```

#### 1591. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23275` → after: `L23275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23275) · [Before (L23275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23275)

```diff
-         const St = tt.dBt();
+         const sZ = ZZ.YfZ();
```

#### 1592. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23286` → after: `L23286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23286) · [Before (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23286)

```diff
-         if (void 0 !== Dt && Dt !== Ot.e.OCCLUSION_TYPE_NONE || !St._canBindRunFollower(Bt, kt, this, tt, gt)) return !1;
+         if (void 0 !== NZ && NZ !== AZ.b.OCCLUSION_TYPE_NONE || !sZ._canBindRunFollower(QZ, aZ, this, ZZ, pZ)) return !1;
```

#### 1593. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23301` → after: `L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23301) · [Before (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23301)

```diff
-               kt.setAlphaMode(void 0 !== tt ? tt : 2, !1, it)
+               aZ.setAlphaMode(void 0 !== ZZ ? ZZ : 2, !1, uZ)
```

#### 1594. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23306` → after: `L23306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23306) · [Before (L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23306)

```diff
-           tt < 0 && (rt = rt === jt.b.ClockWiseSideOrientation ? jt.b.CounterClockWiseSideOrientation : jt.b.ClockWiseSideOrientation), Yt._effectiveSideOrientation = rt
+           ZZ < 0 && (fZ = fZ === WZ.e.ClockWiseSideOrientation ? WZ.e.CounterClockWiseSideOrientation : WZ.e.ClockWiseSideOrientation), rZ._effectiveSideOrientation = fZ
```

#### 1595. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23313` → after: `L23313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23313) · [Before (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23313)

```diff
-         this.isVerticesDataPresent(Ut.h.MatricesWeightsKind) && (this.isVerticesDataPresent(Ut.h.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(KZ.f.MatricesWeightsKind) && (this.isVerticesDataPresent(KZ.f.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 1596. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23316` → after: `L23316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23316) · [Before (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23316)

```diff
-         const tt = this.getVerticesData(Ut.h.MatricesWeightsKind),
+         const ZZ = this.getVerticesData(KZ.f.MatricesWeightsKind),
```

#### 1597. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23326` → after: `L23326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23326) · [Before (L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23326)

```diff
-         this.setVerticesData(Ut.h.MatricesWeightsKind, tt)
+         this.setVerticesData(KZ.f.MatricesWeightsKind, ZZ)
```

#### 1598. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23329-L23330` → after: `L23329-L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23329-L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23329-L23330) · [Before (L23329-L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23329-L23330)

```diff
-         const tt = this.getVerticesData(Ut.h.MatricesWeightsExtraKind),
-           rt = this.getVerticesData(Ut.h.MatricesWeightsKind),
+         const ZZ = this.getVerticesData(KZ.f.MatricesWeightsExtraKind),
+           fZ = this.getVerticesData(KZ.f.MatricesWeightsKind),
```

#### 1599. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23340` → after: `L23340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23340) · [Before (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23340)

```diff
-         this.setVerticesData(Ut.h.MatricesWeightsKind, rt), this.setVerticesData(Ut.h.MatricesWeightsKind, tt)
+         this.setVerticesData(KZ.f.MatricesWeightsKind, fZ), this.setVerticesData(KZ.f.MatricesWeightsKind, ZZ)
```

#### 1600. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23343-L23344` → after: `L23343-L23344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23343-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23343-L23344) · [Before (L23343-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23343-L23344)

```diff
-         const tt = this.getVerticesData(Ut.h.MatricesWeightsExtraKind),
-           rt = this.getVerticesData(Ut.h.MatricesWeightsKind);
+         const ZZ = this.getVerticesData(KZ.f.MatricesWeightsExtraKind),
+           fZ = this.getVerticesData(KZ.f.MatricesWeightsKind);
```

#### 1601. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23375-L23376` → after: `L23375-L23376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23375-L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23375-L23376) · [Before (L23375-L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23375-L23376)

```diff
-           dt = this.getVerticesData(Ut.h.MatricesIndicesKind),
-           xt = this.getVerticesData(Ut.h.MatricesIndicesExtraKind);
+           gZ = this.getVerticesData(KZ.f.MatricesIndicesKind),
+           IZ = this.getVerticesData(KZ.f.MatricesIndicesExtraKind);
```

#### 1602. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23390` → after: `L23390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23390) · [Before (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23390)

```diff
-         const tt = this.ert();
+         const ZZ = this.WfZ();
```

#### 1603. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23403` → after: `L23403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23403) · [Before (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23403)

```diff
-             tt.removePendingData(this), tt.Irt || Kt.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Bt}`)
+             ZZ.removePendingData(this), ZZ.efZ || hZ.b.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${QZ}`)
```

#### 1604. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23411` → after: `L23411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23411) · [Before (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23411)

```diff
-         const rt = this.ert().materials;
+         const fZ = this.WfZ().materials;
```

#### 1605. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23415` → after: `L23415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23415) · [Before (L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23415)

```diff
-         const kt = this.ert().multiMaterials;
+         const aZ = this.WfZ().multiMaterials;
```

#### 1606. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23425-L23426` → after: `L23425-L23426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23425-L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23425-L23426) · [Before (L23425-L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23425-L23426)

```diff
-         if (!this.isVerticesDataPresent(Ut.h.PositionKind)) return this;
-         const rt = this.vrt.splice(0);
+         if (!this.isVerticesDataPresent(KZ.f.PositionKind)) return this;
+         const fZ = this.LfZ.splice(0);
```

#### 1607. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23428-L23429` → after: `L23428-L23429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23428-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23428-L23429) · [Before (L23428-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23428-L23429)

```diff
-         let Bt = this.getVerticesData(Ut.h.PositionKind);
-         const kt = dt.o.Zero();
+         let QZ = this.getVerticesData(KZ.f.PositionKind);
+         const aZ = gZ.l.Zero();
```

#### 1608. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23431-L23434` → after: `L23431-L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23431-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23431-L23434) · [Before (L23431-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23431-L23434)

```diff
-         for (St = 0; St < Bt.length; St += 3) dt.o.TransformCoordinatesFromFloatsToRef(Bt[St], Bt[St + 1], Bt[St + 2], tt, kt).toArray(Bt, St);
-         if (this.setVerticesData(Ut.h.PositionKind, Bt, this.getVertexBuffer(Ut.h.PositionKind).isUpdatable()), this.isVerticesDataPresent(Ut.h.NormalKind)) {
-           for (Bt = this.getVerticesData(Ut.h.NormalKind), St = 0; St < Bt.length; St += 3) dt.o.TransformNormalFromFloatsToRef(Bt[St], Bt[St + 1], Bt[St + 2], tt, kt).normalize().toArray(Bt, St);
-           this.setVerticesData(Ut.h.NormalKind, Bt, this.getVertexBuffer(Ut.h.NormalKind).isUpdatable())
+         for (sZ = 0; sZ < QZ.length; sZ += 3) gZ.l.TransformCoordinatesFromFloatsToRef(QZ[sZ], QZ[sZ + 1], QZ[sZ + 2], ZZ, aZ).toArray(QZ, sZ);
+         if (this.setVerticesData(KZ.f.PositionKind, QZ, this.getVertexBuffer(KZ.f.PositionKind).isUpdatable()), this.isVerticesDataPresent(KZ.f.NormalKind)) {
+           for (QZ = this.getVerticesData(KZ.f.NormalKind), sZ = 0; sZ < QZ.length; sZ += 3) gZ.l.TransformNormalFromFloatsToRef(QZ[sZ], QZ[sZ + 1], QZ[sZ + 2], ZZ, aZ).normalize().toArray(QZ, sZ);
+           this.setVerticesData(KZ.f.NormalKind, QZ, this.getVertexBuffer(KZ.f.NormalKind).isUpdatable())
```

#### 1609. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23436-L23438` → after: `L23436-L23438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23436-L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23436-L23438) · [Before (L23436-L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23436-L23438)

```diff
-         if (this.isVerticesDataPresent(Ut.h.TangentKind)) {
-           for (Bt = this.getVerticesData(Ut.h.TangentKind), St = 0; St < Bt.length; St += 4) dt.o.TransformNormalFromFloatsToRef(Bt[St], Bt[St + 1], Bt[St + 2], tt, kt).normalize().toArray(Bt, St);
-           this.setVerticesData(Ut.h.TangentKind, Bt, this.getVertexBuffer(Ut.h.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(KZ.f.TangentKind)) {
+           for (QZ = this.getVerticesData(KZ.f.TangentKind), sZ = 0; sZ < QZ.length; sZ += 4) gZ.l.TransformNormalFromFloatsToRef(QZ[sZ], QZ[sZ + 1], QZ[sZ + 2], ZZ, aZ).normalize().toArray(QZ, sZ);
+           this.setVerticesData(KZ.f.TangentKind, QZ, this.getVertexBuffer(KZ.f.TangentKind).isUpdatable())
```

#### 1610. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23440` → after: `L23440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23440) · [Before (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23440)

```diff
-         return tt.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.vrt = rt, this
+         return ZZ.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.LfZ = fZ, this
```

#### 1611. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23462` → after: `L23462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23462) · [Before (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23462)

```diff
-           return Br.source = this, Br.doNotCloneChildren = Bt.doNotCloneChildren, Br.clonePhysicsImpostor = Bt.clonePhysicsImpostor, Br.cloneThinInstances = Bt.cloneThinInstances, new kr(tt, this.ert(), Br)
+           return ff.source = this, ff.doNotCloneChildren = QZ.doNotCloneChildren, ff.clonePhysicsImpostor = QZ.clonePhysicsImpostor, ff.cloneThinInstances = QZ.cloneThinInstances, new Qf(ZZ, this.WfZ(), ff)
```

#### 1612. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23464` → after: `L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23464) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23464)

```diff
-         return new kr(tt, this.ert(), rt, this, Bt, kt)
+         return new Qf(ZZ, this.WfZ(), fZ, this, QZ, aZ)
```

#### 1613. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23478` → after: `L23478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23478) · [Before (L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23478)

```diff
-           const tt = this.ert().meshes;
+           const ZZ = this.WfZ().meshes;
```

#### 1614. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23492-L23493` → after: `L23492-L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23492-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23492-L23493) · [Before (L23492-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23492-L23493)

```diff
-         const Dt = this.ert();
-         return (0, Nt.j)(tt, (tt => {
+         const NZ = this.WfZ();
+         return (0, GZ.m)(ZZ, (ZZ => {
```

#### 1615. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23496` → after: `L23496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23496) · [Before (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23496)

```diff
-             Dt = this.eW().createCanvas(Nt, Yt).getContext("2d");
+             NZ = this.qJ().createCanvas(GZ, rZ).getContext("2d");
```

#### 1616. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23504-L23511` → after: `L23504-L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23504-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23504-L23511) · [Before (L23504-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23504-L23511)

```diff
-         if (!this.isVerticesDataPresent(Ut.h.PositionKind) || !this.isVerticesDataPresent(Ut.h.NormalKind) || !this.isVerticesDataPresent(Ut.h.UVKind)) return Kt.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const Yt = this.getVerticesData(Ut.h.PositionKind, !0, !0),
-           Dt = this.getVerticesData(Ut.h.NormalKind),
-           xt = this.getVerticesData(Ut.h.UVKind);
-         let nt = dt.o.Zero();
-         const it = dt.o.Zero(),
-           Wt = dt.k.Zero();
-         Nt = Nt || dt.k.Zero(), gt = gt || new dt.k(1, 1);
+         if (!this.isVerticesDataPresent(KZ.f.PositionKind) || !this.isVerticesDataPresent(KZ.f.NormalKind) || !this.isVerticesDataPresent(KZ.f.UVKind)) return hZ.b.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const rZ = this.getVerticesData(KZ.f.PositionKind, !0, !0),
+           NZ = this.getVerticesData(KZ.f.NormalKind),
+           IZ = this.getVerticesData(KZ.f.UVKind);
+         let CZ = gZ.l.Zero();
+         const uZ = gZ.l.Zero(),
+           qZ = gZ.j.Zero();
+         GZ = GZ || gZ.j.Zero(), pZ = pZ || new gZ.j(1, 1);
```

#### 1617. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23513` → after: `L23513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23513) · [Before (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23513)

```diff
-           dt.o.FromArrayToRef(Yt, Ut, nt), dt.o.FromArrayToRef(Dt, Ut, it), dt.k.FromArrayToRef(xt, Ut / 3 * 2, Wt);
+           gZ.l.FromArrayToRef(rZ, KZ, CZ), gZ.l.FromArrayToRef(NZ, KZ, uZ), gZ.j.FromArrayToRef(IZ, KZ / 3 * 2, qZ);
```

#### 1618. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23518` → after: `L23518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23518) · [Before (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23518)

```diff
-         return Mt.d.ComputeNormals(Yt, this.YBt(), Dt), Lt ? (this.setVerticesData(Ut.h.PositionKind, Yt), this.setVerticesData(Ut.h.NormalKind, Dt), this.setVerticesData(Ut.h.UVKind, xt)) : (this.updateVerticesData(Ut.h.PositionKind, Yt), this.updateVerticesData(Ut.h.NormalKind, … [truncated]
+         return vZ.b.ComputeNormals(rZ, this.VfZ(), NZ), yZ ? (this.setVerticesData(KZ.f.PositionKind, rZ), this.setVerticesData(KZ.f.NormalKind, NZ), this.setVerticesData(KZ.f.UVKind, IZ)) : (this.updateVerticesData(KZ.f.PositionKind, rZ), this.updateVerticesData(KZ.f.NormalKind, … [truncated]
```

#### 1619. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23525-L23527` → after: `L23525-L23527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23525-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23525-L23527) · [Before (L23525-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23525-L23527)

```diff
-           const gt = dt.o.FromArray(rt, 3 * tt[Nt]),
-             Lt = dt.o.FromArray(rt, 3 * tt[Nt + 1]),
-             Yt = dt.o.FromArray(rt, 3 * tt[Nt + 2]),
+           const pZ = gZ.l.FromArray(fZ, 3 * ZZ[GZ]),
+             yZ = gZ.l.FromArray(fZ, 3 * ZZ[GZ + 1]),
+             rZ = gZ.l.FromArray(fZ, 3 * ZZ[GZ + 2]),
```

#### 1620. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23530` → after: `L23530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23530) · [Before (L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23530)

```diff
-             nt = dt.o.Normalize(dt.o.Cross(Dt, xt));
+             CZ = gZ.l.Normalize(gZ.l.Cross(NZ, IZ));
```

#### 1621. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23539` → after: `L23539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23539) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23539)

```diff
-           Bt = this.YBt(!1, !0),
+           QZ = this.VfZ(!1, !0),
```

#### 1622. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23549` → after: `L23549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23549) · [Before (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23549)

```diff
-           gt = this.geometry ? this.vrt.slice(0) : [];
+           pZ = this.geometry ? this.LfZ.slice(0) : [];
```

#### 1623. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23554-L23556` → after: `L23554-L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23554-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23554-L23556) · [Before (L23554-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23554-L23556)

```diff
-           if (tt && Lt === Ut.h.NormalKind) {
-             const tt = this._getFlattenedNormals(Bt, kt[Ut.h.PositionKind]);
-             this.setVerticesData(Ut.h.NormalKind, tt, rt.isUpdatable(), Nt)
+           if (ZZ && yZ === KZ.f.NormalKind) {
+             const ZZ = this._getFlattenedNormals(QZ, aZ[KZ.f.PositionKind]);
+             this.setVerticesData(KZ.f.NormalKind, ZZ, fZ.isUpdatable(), GZ)
```

#### 1624. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23563` → after: `L23563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23563) · [Before (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23563)

```diff
-             kt.nBt(St(Nt, 3));
+             aZ.FfZ(sZ(GZ, 3));
```

#### 1625. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23579` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23579) · [Before (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23579)

```diff
-           it.e.AddToMesh(Lt.materialIndex, Lt.indexStart, Lt.indexCount, Lt.indexStart, Lt.indexCount, this).setBoundingInfo(tt)
+           uZ.d.AddToMesh(yZ.materialIndex, yZ.indexStart, yZ.indexCount, yZ.indexStart, yZ.indexCount, this).setBoundingInfo(ZZ)
```

#### 1626. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23591` → after: `L23591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23591) · [Before (L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23591)

```diff
-         const rt = Mt.d.ExtractFromMesh(this);
+         const fZ = vZ.b.ExtractFromMesh(this);
```

#### 1627. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23593` → after: `L23593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23593) · [Before (L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23593)

```diff
-         if (tt && this.isVerticesDataPresent(Ut.h.NormalKind) && rt.normals) {
+         if (ZZ && this.isVerticesDataPresent(KZ.f.NormalKind) && fZ.normals) {
```

#### 1628. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23595` → after: `L23595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23595) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23595)

```diff
-           this.setVerticesData(Ut.h.NormalKind, rt.normals, this.isVertexBufferUpdatable(Ut.h.NormalKind))
+           this.setVerticesData(KZ.f.NormalKind, fZ.normals, this.isVertexBufferUpdatable(KZ.f.NormalKind))
```

#### 1629. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23600` → after: `L23600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23600) · [Before (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23600)

```diff
-           this.setIndices(rt.indices, null, this.isVertexBufferUpdatable(Ut.h.PositionKind), !0)
+           this.setIndices(fZ.indices, null, this.isVertexBufferUpdatable(KZ.f.PositionKind), !0)
```

#### 1630. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23606` → after: `L23606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23606) · [Before (L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23606)

```diff
-         const rt = Mt.d.ExtractFromMesh(this),
+         const fZ = vZ.b.ExtractFromMesh(this),
```

#### 1631. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23617-L23619` → after: `L23617-L23619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23617-L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23617-L23619) · [Before (L23617-L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23617-L23619)

```diff
-           const xt = new dt.o(0, 0, 0),
-             nt = new dt.o(0, 0, 0),
-             Mt = new dt.k(0, 0),
+           const IZ = new gZ.l(0, 0, 0),
+             CZ = new gZ.l(0, 0, 0),
+             vZ = new gZ.j(0, 0),
```

#### 1632. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23645-L23646` → after: `L23645-L23646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23645-L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23645-L23646) · [Before (L23645-L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23645-L23646)

```diff
-           rt.indices = it, rt.applyToMesh(this, this.isVertexBufferUpdatable(Ut.h.PositionKind))
-         } else Kt.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
+           fZ.indices = uZ, fZ.applyToMesh(this, this.isVertexBufferUpdatable(KZ.f.PositionKind))
+         } else hZ.b.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
```

#### 1633. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23649` → after: `L23649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23649) · [Before (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23649)

```diff
-         const tt = Mt.d.ExtractFromMesh(this),
+         const ZZ = vZ.b.ExtractFromMesh(this),
```

#### 1634. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23658` → after: `L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23658) · [Before (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23658)

```diff
-         if (void 0 === Bt || void 0 === kt || null === Bt || null === kt) Kt.d.Warn("VertexData contains empty entries");
+         if (void 0 === QZ || void 0 === aZ || null === QZ || null === aZ) hZ.b.Warn("VertexData contains empty entries");
```

#### 1635. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23699` → after: `L23699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23699) · [Before (L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23699)

```diff
-           Mt.d.ComputeNormals(Dt, dt, Ot), tt.positions = Dt, tt.indices = dt, tt.normals = Ot, null !== rt && void 0 !== rt && (tt.uvs = xt), null !== St && void 0 !== St && (tt.colors = nt), null !== Nt && void 0 !== Nt && (tt.matricesIndices = it), null !== gt && void 0 !== gt … [truncated]
+           vZ.b.ComputeNormals(NZ, gZ, AZ), ZZ.positions = NZ, ZZ.indices = gZ, ZZ.normals = AZ, null !== fZ && void 0 !== fZ && (ZZ.uvs = IZ), null !== sZ && void 0 !== sZ && (ZZ.colors = CZ), null !== GZ && void 0 !== GZ && (ZZ.matricesIndices = uZ), null !== pZ && void 0 !== pZ … [truncated]
```

#### 1636. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23703` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23703) · [Before (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23703)

```diff
-         throw (0, et.m)("InstancedMesh")
+         throw (0, TZ.i)("InstancedMesh")
```

#### 1637. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23706` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23706) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23706)

```diff
-         throw (0, et.m)("PhysicsImpostor")
+         throw (0, TZ.i)("PhysicsImpostor")
```

#### 1638. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23719-L23720` → after: `L23719-L23720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23719-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23719-L23720) · [Before (L23719-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23719-L23720)

```diff
-         const rt = this.YBt(),
-           Bt = this.getVerticesData(Ut.h.PositionKind);
+         const fZ = this.VfZ(),
+           QZ = this.getVerticesData(KZ.f.PositionKind);
```

#### 1639. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23723` → after: `L23723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23723) · [Before (L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23723)

```diff
-         for (let St = 0; St < Bt.length; St += 3) kt.push(dt.o.FromArray(Bt, St));
+         for (let sZ = 0; sZ < QZ.length; sZ += 3) aZ.push(gZ.l.FromArray(QZ, sZ));
```

#### 1640. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23737-L23738` → after: `L23737-L23738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23737-L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23737-L23738) · [Before (L23737-L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23737-L23738)

```diff
-           const Bt = this.vrt.slice(0);
-           this.setIndices(rt), this.vrt = Bt, tt && tt(this)
+           const QZ = this.LfZ.slice(0);
+           this.setIndices(fZ), this.LfZ = QZ, ZZ && ZZ(this)
```

#### 1641. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23743` → after: `L23743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23743) · [Before (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23743)

```diff
-         tt.name = this.name, tt.id = this.id, tt.uniqueId = this.uniqueId, tt.type = this.getClassName(), Lt.d && Lt.d.HasTags(this) && (tt.tags = Lt.d.GetTags(this)), tt.position = this.position.ort(), this.rotationQuaternion ? tt.rotationQuaternion = this.rotationQuaternion.ort … [truncated]
+         ZZ.name = this.name, ZZ.id = this.id, ZZ.uniqueId = this.uniqueId, ZZ.type = this.getClassName(), yZ.c && yZ.c.HasTags(this) && (ZZ.tags = yZ.c.GetTags(this)), ZZ.position = this.position.AfZ(), this.rotationQuaternion ? ZZ.rotationQuaternion = this.rotationQuaternion.AfZ … [truncated]
```

#### 1642. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23745-L23749` → after: `L23745-L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23745-L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23745-L23749) · [Before (L23745-L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23745-L23749)

```diff
-         if (rt && this.vrt) {
-           tt.geometryUniqueId = rt.uniqueId, tt.geometryId = rt.id, tt.vrt = [];
-           for (let rt = 0; rt < this.vrt.length; rt++) {
-             const Bt = this.vrt[rt];
-             tt.vrt.push({
+         if (fZ && this.LfZ) {
+           ZZ.geometryUniqueId = fZ.uniqueId, ZZ.geometryId = fZ.id, ZZ.LfZ = [];
+           for (let fZ = 0; fZ < this.LfZ.length; fZ++) {
+             const QZ = this.LfZ[fZ];
+             ZZ.LfZ.push({
```

#### 1643. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23758` → after: `L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23758) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23758)

```diff
-         if (this.material ? this.material.doNotSerialize || (tt.materialUniqueId = this.material.uniqueId, tt.materialId = this.material.id) : (this.material = null, tt.materialUniqueId = this._scene.defaultMaterial.uniqueId, tt.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (ZZ.materialUniqueId = this.material.uniqueId, ZZ.materialId = this.material.id) : (this.material = null, ZZ.materialUniqueId = this._scene.defaultMaterial.uniqueId, ZZ.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 1644. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23760` → after: `L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23760) · [Before (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23760)

```diff
-           rt && (tt.physicsMass = rt.getParam("gd"), tt.physicsFriction = rt.getParam("friction"), tt.physicsRestitution = rt.getParam("gd"), tt.physicsImpostor = rt.type)
+           fZ && (ZZ.physicsMass = fZ.getParam("qI"), ZZ.physicsFriction = fZ.getParam("friction"), ZZ.physicsRestitution = fZ.getParam("qI"), ZZ.physicsImpostor = fZ.type)
```

#### 1645. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23771` → after: `L23771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23771) · [Before (L23771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23771)

```diff
-             GV: rt.GV,
+             pD: fZ.pD,
```

#### 1646. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23773-L23774` → after: `L23773-L23774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23773-L23774) · [Before (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23773-L23774)

```diff
-             position: rt.position.ort(),
-             tn: rt.tn.ort()
+             position: fZ.position.AfZ(),
+             qC: fZ.qC.AfZ()
```

#### 1647. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23776` → after: `L23776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23776) · [Before (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23776)

```diff
-           if (rt.parent && rt.parent._serializeAsParent(kt), rt.rotationQuaternion ? kt.rotationQuaternion = rt.rotationQuaternion.ort() : rt.rotation && (kt.rotation = rt.rotation.ort()), this.ert()._getComponent(Ht.b.NAME_PHYSICSENGINE)) {
+           if (fZ.parent && fZ.parent._serializeAsParent(aZ), fZ.rotationQuaternion ? aZ.rotationQuaternion = fZ.rotationQuaternion.AfZ() : fZ.rotation && (aZ.rotation = fZ.rotation.AfZ()), this.WfZ()._getComponent(RZ.b.NAME_PHYSICSENGINE)) {
```

#### 1648. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23778` → after: `L23778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23778) · [Before (L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23778)

```diff
-             tt && (kt.physicsMass = tt.getParam("gd"), kt.physicsFriction = tt.getParam("friction"), kt.physicsRestitution = tt.getParam("gd"), kt.physicsImpostor = tt.type)
+             ZZ && (aZ.physicsMass = ZZ.getParam("qI"), aZ.physicsFriction = ZZ.getParam("friction"), aZ.physicsRestitution = ZZ.getParam("qI"), aZ.physicsImpostor = ZZ.type)
```

#### 1649. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23780` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23780) · [Before (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23780)

```diff
-           rt.metadata && (kt.metadata = rt.metadata), rt.actionManager && (kt.actions = rt.actionManager.serialize(rt.name)), tt.instances.push(kt), lt.c.AppendSerializedAnimations(rt, kt), kt.Kn = rt.serializeAnimationRanges()
+           fZ.metadata && (aZ.metadata = fZ.metadata), fZ.actionManager && (aZ.actions = fZ.actionManager.serialize(fZ.name)), ZZ.instances.push(aZ), OZ.b.AppendSerializedAnimations(fZ, aZ), aZ.PC = fZ.serializeAnimationRanges()
```

#### 1650. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23796` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23796) · [Before (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23796)

```diff
-         return lt.c.AppendSerializedAnimations(this, tt), tt.Kn = this.serializeAnimationRanges(), tt.layerMask = this.layerMask, tt.alphaIndex = this.alphaIndex, tt.hasVertexAlpha = this.hasVertexAlpha, tt.overlayAlpha = this.overlayAlpha, tt.overlayColor = this.overlayColor.ort … [truncated]
+         return OZ.b.AppendSerializedAnimations(this, ZZ), ZZ.PC = this.serializeAnimationRanges(), ZZ.layerMask = this.layerMask, ZZ.alphaIndex = this.alphaIndex, ZZ.hasVertexAlpha = this.hasVertexAlpha, ZZ.overlayAlpha = this.overlayAlpha, ZZ.overlayColor = this.overlayColor.AfZ … [truncated]
```

#### 1651. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23803` → after: `L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23803) · [Before (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23803)

```diff
-           if (tt.vertexCount !== this.getTotalVertices()) return Kt.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (ZZ.vertexCount !== this.getTotalVertices()) return hZ.b.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
```

#### 1652. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23808-L23809` → after: `L23808-L23809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23808-L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23808-L23809) · [Before (L23808-L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23808-L23809)

```diff
-             if (!kt) return void Kt.d.Error("Invalid morph target. Target must have positions.");
-             this.geometry.setVerticesData(Ut.h.PositionKind + rt, kt, !1, 3);
+             if (!aZ) return void hZ.b.Error("Invalid morph target. Target must have positions.");
+             this.geometry.setVerticesData(KZ.f.PositionKind + fZ, aZ, !1, 3);
```

#### 1653. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23811` → after: `L23811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23811) · [Before (L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23811)

```diff
-             St && this.geometry.setVerticesData(Ut.h.NormalKind + rt, St, !1, 3);
+             sZ && this.geometry.setVerticesData(KZ.f.NormalKind + fZ, sZ, !1, 3);
```

#### 1654. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23813` → after: `L23813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23813) · [Before (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23813)

```diff
-             Nt && this.geometry.setVerticesData(Ut.h.TangentKind + rt, Nt, !1, 3);
+             GZ && this.geometry.setVerticesData(KZ.f.TangentKind + fZ, GZ, !1, 3);
```

#### 1655. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23815` → after: `L23815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23815) · [Before (L23815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23815)

```diff
-             gt && this.geometry.setVerticesData(Ut.h.UVKind + "_" + rt, gt, !1, 2);
+             pZ && this.geometry.setVerticesData(KZ.f.UVKind + "_" + fZ, pZ, !1, 2);
```

#### 1656. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23817` → after: `L23817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23817) · [Before (L23817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23817)

```diff
-             Lt && this.geometry.setVerticesData(Ut.h.UV2Kind + "_" + rt, Lt, !1, 2);
+             yZ && this.geometry.setVerticesData(KZ.f.UV2Kind + "_" + fZ, yZ, !1, 2);
```

#### 1657. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23819` → after: `L23819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23819) · [Before (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23819)

```diff
-             Yt && this.geometry.setVerticesData(Ut.h.ColorKind + rt, Yt, !1, 4)
+             rZ && this.geometry.setVerticesData(KZ.f.ColorKind + fZ, rZ, !1, 4)
```

#### 1658. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23823` → after: `L23823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23823) · [Before (L23823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23823)

```diff
-           for (; this.geometry.isVerticesDataPresent(Ut.h.PositionKind + tt);) this.geometry.removeVerticesData(Ut.h.PositionKind + tt), this.geometry.isVerticesDataPresent(Ut.h.NormalKind + tt) && this.geometry.removeVerticesData(Ut.h.NormalKind + tt), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(KZ.f.PositionKind + ZZ);) this.geometry.removeVerticesData(KZ.f.PositionKind + ZZ), this.geometry.isVerticesDataPresent(KZ.f.NormalKind + ZZ) && this.geometry.removeVerticesData(KZ.f.NormalKind + ZZ), this.geometry.isVerticesDa … [truncated]
```

#### 1659. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23828` → after: `L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23828) · [Before (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23828)

```diff
-         if (tt.type && "LinesMesh" === tt.type ? kt = kr._LinesMeshParser(tt, rt) : tt.type && "GroundMesh" === tt.type ? kt = kr._GroundMeshParser(tt, rt) : tt.type && "GoldbergMesh" === tt.type ? kt = kr._GoldbergMeshParser(tt, rt) : tt.type && "GreasedLineMesh" === tt.type ? k … [truncated]
+         if (ZZ.type && "LinesMesh" === ZZ.type ? aZ = Qf._LinesMeshParser(ZZ, fZ) : ZZ.type && "GroundMesh" === ZZ.type ? aZ = Qf._GroundMeshParser(ZZ, fZ) : ZZ.type && "GoldbergMesh" === ZZ.type ? aZ = Qf._GoldbergMeshParser(ZZ, fZ) : ZZ.type && "GreasedLineMesh" === ZZ.type ? a … [truncated]
```

#### 1660. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23831` → after: `L23831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23831) · [Before (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23831)

```diff
-               St = (0, ot.b)("BABYLON.Animation");
+               sZ = (0, FZ.e)("BABYLON.Animation");
```

#### 1661. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23834` → after: `L23834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23834) · [Before (L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23834)

```diff
-           nt.d.ParseAnimationRanges(kt, tt, rt)
+           CZ.e.ParseAnimationRanges(aZ, ZZ, fZ)
```

#### 1662. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23844` → after: `L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23844) · [Before (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23844)

```diff
-             if (Bt.id && (St.id = Bt.id), Lt.d && (Bt.tags ? Lt.d.AddTagsTo(St, Bt.tags) : Lt.d.AddTagsTo(St, tt.tags)), St.position = dt.o.FromArray(Bt.position), void 0 !== Bt.metadata && (St.metadata = Bt.metadata), void 0 !== Bt.parentId && (St._waitingParentId = Bt.parentId) … [truncated]
+             if (QZ.id && (sZ.id = QZ.id), yZ.c && (QZ.tags ? yZ.c.AddTagsTo(sZ, QZ.tags) : yZ.c.AddTagsTo(sZ, ZZ.tags)), sZ.position = gZ.l.FromArray(QZ.position), void 0 !== QZ.metadata && (sZ.metadata = QZ.metadata), void 0 !== QZ.parentId && (sZ._waitingParentId = QZ.parentId) … [truncated]
```

#### 1663. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23847` → after: `L23847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23847) · [Before (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23847)

```diff
-                   kt = (0, ot.b)("BABYLON.Animation");
+                   aZ = (0, FZ.e)("BABYLON.Animation");
```

#### 1664. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23850` → after: `L23850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23850) · [Before (L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23850)

```diff
-               nt.d.ParseAnimationRanges(St, Bt, rt), Bt.autoAnimate && rt.beginAnimation(St, Bt.autoAnimateFrom, Bt.autoAnimateTo, Bt.autoAnimateLoop, Bt.autoAnimateSpeed || 1)
+               CZ.e.ParseAnimationRanges(sZ, QZ, fZ), QZ.autoAnimate && fZ.beginAnimation(sZ, QZ.autoAnimateFrom, QZ.autoAnimateTo, QZ.autoAnimateLoop, QZ.autoAnimateSpeed || 1)
```

#### 1665. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23855` → after: `L23855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23855) · [Before (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23855)

```diff
-           if (kt.thinInstanceEnablePicking = !!rt.enablePicking, rt.matrixData ? (kt.fT("matrix", new Float32Array(rt.matrixData), 16, !1), kt._thinInstanceDataStorage.matrixBufferSize = rt.matrixBufferSize, kt._thinInstanceDataStorage.instancesCount = rt.instancesCount) : kt._th … [truncated]
+           if (aZ.thinInstanceEnablePicking = !!fZ.enablePicking, fZ.matrixData ? (aZ.zD("matrix", new Float32Array(fZ.matrixData), 16, !1), aZ._thinInstanceDataStorage.matrixBufferSize = fZ.matrixBufferSize, aZ._thinInstanceDataStorage.instancesCount = fZ.instancesCount) : aZ._th … [truncated]
```

#### 1666. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23857` → after: `L23857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23857) · [Before (L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23857)

```diff
-             for (const tt in rt.data) kt.fT(tt, new Float32Array(rt.data[tt]), rt.strides[tt], !1), kt._userThinInstanceBuffersStorage.sizes[tt] = rt.sizes[tt]
+             for (const ZZ in fZ.data) aZ.zD(ZZ, new Float32Array(fZ.data[ZZ]), fZ.strides[ZZ], !1), aZ._userThinInstanceBuffersStorage.sizes[ZZ] = fZ.sizes[ZZ]
```

#### 1667. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23865` → after: `L23865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23865) · [Before (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23865)

```diff
-           const rt = this.getVerticesData(Ut.h.PositionKind);
+           const fZ = this.getVerticesData(KZ.f.PositionKind);
```

#### 1668. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23867` → after: `L23867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23867) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23867)

```diff
-           tt._sourcePositions = new Float32Array(rt), this.isVertexBufferUpdatable(Ut.h.PositionKind) || this.setVerticesData(Ut.h.PositionKind, rt, !0)
+           ZZ._sourcePositions = new Float32Array(fZ), this.isVertexBufferUpdatable(KZ.f.PositionKind) || this.setVerticesData(KZ.f.PositionKind, fZ, !0)
```

#### 1669. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23874` → after: `L23874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23874) · [Before (L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23874)

```diff
-           const rt = this.getVerticesData(Ut.h.NormalKind);
+           const fZ = this.getVerticesData(KZ.f.NormalKind);
```

#### 1670. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23876` → after: `L23876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23876) · [Before (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23876)

```diff
-           tt._sourceNormals = new Float32Array(rt), this.isVertexBufferUpdatable(Ut.h.NormalKind) || this.setVerticesData(Ut.h.NormalKind, rt, !0)
+           ZZ._sourceNormals = new Float32Array(fZ), this.isVertexBufferUpdatable(KZ.f.NormalKind) || this.setVerticesData(KZ.f.NormalKind, fZ, !0)
```

#### 1671. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23882-L23886` → after: `L23882-L23886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23882-L23886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23882-L23886) · [Before (L23882-L23886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23882-L23886)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.ert().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.ert().getFrameId(), !this.isVerticesDataPresent(Ut.h.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(Ut.h.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(Ut.h.MatricesWeightsKind)) return this;
-         const rt = this.isVerticesDataPresent(Ut.h.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.WfZ().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.WfZ().getFrameId(), !this.isVerticesDataPresent(KZ.f.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(KZ.f.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(KZ.f.MatricesWeightsKind)) return this;
+         const fZ = this.isVerticesDataPresent(KZ.f.NormalKind),
```

#### 1672. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23889-L23890` → after: `L23889-L23890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23889-L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23889-L23890) · [Before (L23889-L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23889-L23890)

```diff
-           const tt = this.vrt.slice();
-           this.setPositionsForCPUSkinning(), this.vrt = tt
+           const ZZ = this.LfZ.slice();
+           this.setPositionsForCPUSkinning(), this.LfZ = ZZ
```

#### 1673. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23893` → after: `L23893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23893) · [Before (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23893)

```diff
-         let kt = this.getVerticesData(Ut.h.PositionKind);
+         let aZ = this.getVerticesData(KZ.f.PositionKind);
```

#### 1674. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23896` → after: `L23896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23896) · [Before (L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23896)

```diff
-         let St = this.getVerticesData(Ut.h.NormalKind);
+         let sZ = this.getVerticesData(KZ.f.NormalKind);
```

#### 1675. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23901-L23902` → after: `L23901-L23902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23901-L23902) · [Before (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23901-L23902)

```diff
-         const Nt = this.getVerticesData(Ut.h.MatricesIndicesKind),
-           gt = this.getVerticesData(Ut.h.MatricesWeightsKind);
+         const GZ = this.getVerticesData(KZ.f.MatricesIndicesKind),
+           pZ = this.getVerticesData(KZ.f.MatricesWeightsKind);
```

#### 1676. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23905-L23906` → after: `L23905-L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23905-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23905-L23906) · [Before (L23905-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23905-L23906)

```diff
-           Yt = Lt ? this.getVerticesData(Ut.h.MatricesIndicesExtraKind) : null,
-           Dt = Lt ? this.getVerticesData(Ut.h.MatricesWeightsExtraKind) : null,
+           rZ = yZ ? this.getVerticesData(KZ.f.MatricesIndicesExtraKind) : null,
+           NZ = yZ ? this.getVerticesData(KZ.f.MatricesWeightsExtraKind) : null,
```

#### 1677. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23908-L23910` → after: `L23908-L23910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23908-L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23908-L23910) · [Before (L23908-L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23908-L23910)

```diff
-           nt = dt.o.Zero(),
-           Mt = new dt.b,
-           it = new dt.b;
+           CZ = gZ.l.Zero(),
+           vZ = new gZ.c,
+           uZ = new gZ.c;
```

#### 1678. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23914` → after: `L23914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23914) · [Before (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23914)

```diff
-           for (Wt = 0; Wt < 4; Wt++) tt = gt[ft + Wt], tt > 0 && (dt.b.FromFloat32ArrayToRefScaled(xt, Math.floor(16 * Nt[ft + Wt]), tt, it), Mt.addToSelf(it));
+           for (qZ = 0; qZ < 4; qZ++) ZZ = pZ[zZ + qZ], ZZ > 0 && (gZ.c.FromFloat32ArrayToRefScaled(IZ, Math.floor(16 * GZ[zZ + qZ]), ZZ, uZ), vZ.addToSelf(uZ));
```

#### 1679. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23916-L23917` → after: `L23916-L23917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23916-L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23916-L23917) · [Before (L23916-L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23916-L23917)

```diff
-             for (Wt = 0; Wt < 4; Wt++) tt = Dt[ft + Wt], tt > 0 && (dt.b.FromFloat32ArrayToRefScaled(xt, Math.floor(16 * Yt[ft + Wt]), tt, it), Mt.addToSelf(it));
-           dt.o.TransformCoordinatesFromFloatsToRef(Bt._sourcePositions[Ut], Bt._sourcePositions[Ut + 1], Bt._sourcePositions[Ut + 2], Mt, nt), nt.toArray(kt, Ut), rt && (dt.o.TransformNormalFromFloatsToRef(Bt._sourceNormals[Ut], Bt._sourceNormals[Ut + 1], Bt._sourceNormals[Ut + 2 … [truncated]
+             for (qZ = 0; qZ < 4; qZ++) ZZ = NZ[zZ + qZ], ZZ > 0 && (gZ.c.FromFloat32ArrayToRefScaled(IZ, Math.floor(16 * rZ[zZ + qZ]), ZZ, uZ), vZ.addToSelf(uZ));
+           gZ.l.TransformCoordinatesFromFloatsToRef(QZ._sourcePositions[KZ], QZ._sourcePositions[KZ + 1], QZ._sourcePositions[KZ + 2], vZ, CZ), CZ.toArray(aZ, KZ), fZ && (gZ.l.TransformNormalFromFloatsToRef(QZ._sourceNormals[KZ], QZ._sourceNormals[KZ + 1], QZ._sourceNormals[KZ + 2 … [truncated]
```

#### 1680. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23919` → after: `L23919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23919) · [Before (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23919)

```diff
-         return this.updateVerticesData(Ut.h.PositionKind, kt), rt && this.updateVerticesData(Ut.h.NormalKind, St), this
+         return this.updateVerticesData(KZ.f.PositionKind, aZ), fZ && this.updateVerticesData(KZ.f.NormalKind, sZ), this
```

#### 1681. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23932-L23933` → after: `L23932-L23933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23932-L23933) · [Before (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23932-L23933)

```diff
-           min: dt.o.Zero(),
-           max: dt.o.Zero()
+           min: gZ.l.Zero(),
+           max: gZ.l.Zero()
```

#### 1682. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23938` → after: `L23938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23938) · [Before (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23938)

```diff
-         return dt.o.Center(rt.min, rt.max)
+         return gZ.l.Center(fZ.min, fZ.max)
```

#### 1683. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23946` → after: `L23946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23946) · [Before (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23946)

```diff
-         return (0, Yt.j)(kr._MergeMeshesCoroutine(tt, rt, Bt, kt, St, Nt, !1))
+         return (0, rZ.k)(Qf._MergeMeshesCoroutine(ZZ, fZ, QZ, aZ, sZ, GZ, !1))
```

#### 1684. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23954` → after: `L23954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23954) · [Before (L23954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23954)

```diff
-         return await (0, Yt.g)(kr._MergeMeshesCoroutine(tt, rt, Bt, kt, St, Nt, !0), (0, Yt.c)())
+         return await (0, rZ.g)(Qf._MergeMeshesCoroutine(ZZ, fZ, QZ, aZ, sZ, GZ, !0), (0, rZ.b)())
```

#### 1685. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23967` → after: `L23967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23967) · [Before (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23967)

```diff
-             if (Bt += tt[rt].getTotalVertices(), Bt >= 65536) return Kt.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+             if (QZ += ZZ[fZ].getTotalVertices(), QZ >= 65536) return hZ.b.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
```

#### 1686. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23977-L23978` → after: `L23977-L23978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23977-L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23977-L23978) · [Before (L23977-L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23977-L23978)

```diff
-           if (Bt.isAnInstance) return Kt.d.Warn("Cannot merge instance meshes."), null;
-           if (nt !== Bt.sideOrientation) return Kt.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (QZ.isAnInstance) return hZ.b.Warn("Cannot merge instance meshes."), null;
+           if (CZ !== QZ.sideOrientation) return hZ.b.Warn("Cannot merge meshes with different sideOrientation values."), null;
```

#### 1687. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23986-L23988` → after: `L23986-L23988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23986-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23986-L23988) · [Before (L23986-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23986-L23988)

```diff
-                   for (let kt = 0; kt < Bt.vrt.length; kt++) dt.push(Dt.indexOf(rt.subMaterials[Bt.vrt[kt].materialIndex])), xt.push({
-                     start: tt + Bt.vrt[kt].indexStart,
-                     count: Bt.vrt[kt].indexCount
+                   for (let aZ = 0; aZ < QZ.LfZ.length; aZ++) gZ.push(NZ.indexOf(fZ.subMaterials[QZ.LfZ[aZ].materialIndex])), IZ.push({
+                     start: ZZ + QZ.LfZ[aZ].indexStart,
+                     count: QZ.LfZ[aZ].indexCount
```

#### 1688. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23992-L23994` → after: `L23992-L23994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23992-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23992-L23994) · [Before (L23992-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23992-L23994)

```diff
-                   for (let kt = 0; kt < Bt.vrt.length; kt++) dt.push(Dt.indexOf(rt)), xt.push({
-                     start: tt + Bt.vrt[kt].indexStart,
-                     count: Bt.vrt[kt].indexCount
+                   for (let aZ = 0; aZ < QZ.LfZ.length; aZ++) gZ.push(NZ.indexOf(fZ)), IZ.push({
+                     start: ZZ + QZ.LfZ[aZ].indexStart,
+                     count: QZ.LfZ[aZ].indexCount
```

#### 1689. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23998-L24000` → after: `L23998-L24000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23998-L24000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L23998-L24000) · [Before (L23998-L24000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L23998-L24000)

```diff
-                 for (let rt = 0; rt < Bt.vrt.length; rt++) dt.push(0), xt.push({
-                   start: tt + Bt.vrt[rt].indexStart,
-                   count: Bt.vrt[rt].indexCount
+                 for (let fZ = 0; fZ < QZ.LfZ.length; fZ++) gZ.push(0), IZ.push({
+                   start: ZZ + QZ.LfZ[fZ].indexStart,
+                   count: QZ.LfZ[fZ].indexCount
```

#### 1690. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24020` → after: `L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24020) · [Before (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24020)

```diff
-               vertexData: Mt.d.ExtractFromMesh(tt, !1, !1),
+               vertexData: vZ.b.ExtractFromMesh(ZZ, !1, !1),
```

#### 1691. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24035` → after: `L24035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24035) · [Before (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24035)

```diff
-         St || (St = new kr(Yt.name + "_merged", Yt.ert()));
+         sZ || (sZ = new Qf(rZ.name + "_merged", rZ.WfZ()));
```

#### 1692. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24042-L24043` → after: `L24042-L24043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24042-L24043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24042-L24043) · [Before (L24042-L24043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24042-L24043)

```diff
-           for (St.releaseSubMeshes(), rt = 0; rt < xt.length;) it.e.CreateFromIndices(0, xt[rt].start, xt[rt].count, St, void 0, !1), rt++;
-           for (const tt of St.vrt) tt.refreshBoundingInfo();
+           for (sZ.releaseSubMeshes(), fZ = 0; fZ < IZ.length;) uZ.d.CreateFromIndices(0, IZ[fZ].start, IZ[fZ].count, sZ, void 0, !1), fZ++;
+           for (const ZZ of sZ.LfZ) ZZ.refreshBoundingInfo();
```

#### 1693. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24047` → after: `L24047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24047) · [Before (L24047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24047)

```diff
-           const tt = new ct(Yt.name + "_merged", Yt.ert());
+           const ZZ = new LZ(rZ.name + "_merged", rZ.WfZ());
```

#### 1694. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24049` → after: `L24049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24049) · [Before (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24049)

```diff
-           for (let rt = 0; rt < St.vrt.length; rt++) St.vrt[rt].materialIndex = dt[rt];
+           for (let fZ = 0; fZ < sZ.LfZ.length; fZ++) sZ.LfZ[fZ].materialIndex = gZ[fZ];
```

#### 1695. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24068` → after: `L24068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24068) · [Before (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24068)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === jt.b.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === WZ.e.CounterClockWiseSideOrientation
```

#### 1696. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24071-L24072` → after: `L24071-L24072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24071-L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24071-L24072) · [Before (L24071-L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24071-L24072)

```diff
-         const rt = this.ert();
-         return rt.forcePointsCloud ? jt.b.PointFillMode : rt.forceWireframe ? jt.b.WireFrameFillMode : this.overrideRenderingFillMode ?? tt
+         const fZ = this.WfZ();
+         return fZ.forcePointsCloud ? WZ.e.PointFillMode : fZ.forceWireframe ? WZ.e.WireFrameFillMode : this.overrideRenderingFillMode ?? ZZ
```

#### 1697. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24153-L24154` → after: `L24153-L24154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24153-L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24153-L24154) · [Before (L24153-L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24153-L24154)

```diff
-     kr.FRONTSIDE = Mt.d.FRONTSIDE, kr.BACKSIDE = Mt.d.BACKSIDE, kr.DOUBLESIDE = Mt.d.DOUBLESIDE, kr.DEFAULTSIDE = Mt.d.DEFAULTSIDE, kr.NO_CAP = 0, kr.CAP_START = 1, kr.CAP_END = 2, kr.CAP_ALL = 3, kr.NO_FLIP = 0, kr.FLIP_TILE = 1, kr.ROTATE_TILE = 2, kr.FLIP_ROW = 3, kr.ROTATE_RO … [truncated]
-       throw (0, et.m)("GroundMesh")
+     Qf.FRONTSIDE = vZ.b.FRONTSIDE, Qf.BACKSIDE = vZ.b.BACKSIDE, Qf.DOUBLESIDE = vZ.b.DOUBLESIDE, Qf.DEFAULTSIDE = vZ.b.DEFAULTSIDE, Qf.NO_CAP = 0, Qf.CAP_START = 1, Qf.CAP_END = 2, Qf.CAP_ALL = 3, Qf.NO_FLIP = 0, Qf.FLIP_TILE = 1, Qf.ROTATE_TILE = 2, Qf.FLIP_ROW = 3, Qf.ROTATE_RO … [truncated]
+       throw (0, TZ.i)("GroundMesh")
```

#### 1698. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24156` → after: `L24156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24156) · [Before (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24156)

```diff
-       throw (0, et.m)("GoldbergMesh")
+       throw (0, TZ.i)("GoldbergMesh")
```

#### 1699. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24158` → after: `L24158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24158) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24158)

```diff
-       throw (0, et.m)("LinesMesh")
+       throw (0, TZ.i)("LinesMesh")
```

#### 1700. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24160` → after: `L24160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24160) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24160)

```diff
-       throw (0, et.m)("GreasedLineMesh")
+       throw (0, TZ.i)("GreasedLineMesh")
```

#### 1701. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24162` → after: `L24162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24162) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24162)

```diff
-       throw (0, et.m)("GreasedLineRibbonMesh")
+       throw (0, TZ.i)("GreasedLineRibbonMesh")
```

#### 1702. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24164` → after: `L24164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24164) · [Before (L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24164)

```diff
-       throw (0, et.m)("TrailMesh")
+       throw (0, TZ.i)("TrailMesh")
```

#### 1703. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24166` → after: `L24166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24166) · [Before (L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24166)

```diff
-       throw (0, et.m)("GaussianSplattingMesh")
+       throw (0, TZ.i)("GaussianSplattingMesh")
```

#### 1704. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24168` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24168) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24168)

```diff
-       throw (0, et.m)("GaussianSplattingPartProxyMesh")
+       throw (0, TZ.i)("GaussianSplattingPartProxyMesh")
```

#### 1705. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24170` → after: `L24170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24170) · [Before (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24170)

```diff
-       throw (0, et.m)("GaussianSplattingCompoundMesh")
+       throw (0, TZ.i)("GaussianSplattingCompoundMesh")
```

#### 1706. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24172` → after: `L24172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24172) · [Before (L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24172)

```diff
-     (bt = kr.prototype).registerInstancedBuffer ?? (bt.registerInstancedBuffer = (0, et.i)("Mesh", "registerInstancedBuffer")), (mt = kr.prototype).simplify ?? (mt.simplify = (0, et.i)("Mesh", "simplify")), (yt = kr.prototype).thinInstanceAdd ?? (yt.thinInstanceAdd = (0, et.i)("M … [truncated]
+     (eZ = Qf.prototype).registerInstancedBuffer ?? (eZ.registerInstancedBuffer = (0, TZ.g)("Mesh", "registerInstancedBuffer")), (MZ = Qf.prototype).simplify ?? (MZ.simplify = (0, TZ.g)("Mesh", "simplify")), (XZ = Qf.prototype).thinInstanceAdd ?? (XZ.thinInstanceAdd = (0, TZ.g)("M … [truncated]
```

#### 1707. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24174` → after: `L24174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24174) · [Before (L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24174)

```diff
-   43841: (tt, rt, Bt) => {
+   44338: (ZZ, fZ, QZ) => {
```

#### 1708. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24176` → after: `L24176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24176) · [Before (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24176)

```diff
-       d: () => Mt
+       b: () => vZ
```

#### 1709. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24178-L24187` → after: `L24178-L24187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24178-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24178-L24187) · [Before (L24178-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24178-L24187)

```diff
-     var kt = Bt(43543),
-       St = Bt(43504),
-       Nt = Bt(43657),
-       gt = Bt(43417),
-       Lt = Bt(43572),
-       Yt = Bt(43394),
-       Dt = Bt(43548),
-       dt = Bt(43835),
-       xt = Bt(43583),
-       nt = Bt(43760);
+     var aZ = QZ(44015),
+       sZ = QZ(43968),
+       GZ = QZ(44138),
+       pZ = QZ(43862),
+       yZ = QZ(44058),
+       rZ = QZ(43838),
+       NZ = QZ(44024),
+       gZ = QZ(44335),
+       IZ = QZ(44076),
+       CZ = QZ(44251);
```

#### 1710. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24194` → after: `L24194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24194) · [Before (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24194)

```diff
-           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, dt.d)(this._applyToCoroutine.bind(this)), this.uniqueId = tt._UniqueIdGenerator, tt._UniqueIdGenerator++
+           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, gZ.f)(this._applyToCoroutine.bind(this)), this.uniqueId = ZZ._UniqueIdGenerator, ZZ._UniqueIdGenerator++
```

#### 1711. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24197-L24198` → after: `L24197-L24198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24197-L24198) · [Before (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24197-L24198)

```diff
-           switch (tt.length || Yt.d.Warn(`Setting vertex data kind '${rt}' with an empty array`), rt) {
-             case Nt.h.PositionKind:
+           switch (ZZ.length || rZ.b.Warn(`Setting vertex data kind '${fZ}' with an empty array`), fZ) {
+             case GZ.f.PositionKind:
```

#### 1712. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24201` → after: `L24201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24201) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24201)

```diff
-             case Nt.h.NormalKind:
+             case GZ.f.NormalKind:
```

#### 1713. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24204` → after: `L24204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24204) · [Before (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24204)

```diff
-             case Nt.h.TangentKind:
+             case GZ.f.TangentKind:
```

#### 1714. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24207` → after: `L24207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24207) · [Before (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24207)

```diff
-             case Nt.h.UVKind:
+             case GZ.f.UVKind:
```

#### 1715. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24210` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24210) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24210)

```diff
-             case Nt.h.UV2Kind:
+             case GZ.f.UV2Kind:
```

#### 1716. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24213` → after: `L24213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24213) · [Before (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24213)

```diff
-             case Nt.h.UV3Kind:
+             case GZ.f.UV3Kind:
```

#### 1717. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24216` → after: `L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24216) · [Before (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24216)

```diff
-             case Nt.h.UV4Kind:
+             case GZ.f.UV4Kind:
```

#### 1718. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24219` → after: `L24219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24219) · [Before (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24219)

```diff
-             case Nt.h.UV5Kind:
+             case GZ.f.UV5Kind:
```

#### 1719. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24222` → after: `L24222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24222) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24222)

```diff
-             case Nt.h.UV6Kind:
+             case GZ.f.UV6Kind:
```

#### 1720. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24225` → after: `L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24225) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24225)

```diff
-             case Nt.h.ColorKind:
+             case GZ.f.ColorKind:
```

#### 1721. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24228` → after: `L24228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24228) · [Before (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24228)

```diff
-             case Nt.h.MatricesIndicesKind:
+             case GZ.f.MatricesIndicesKind:
```

#### 1722. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24231` → after: `L24231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24231) · [Before (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24231)

```diff
-             case Nt.h.MatricesWeightsKind:
+             case GZ.f.MatricesWeightsKind:
```

#### 1723. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24234` → after: `L24234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24234) · [Before (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24234)

```diff
-             case Nt.h.MatricesIndicesExtraKind:
+             case GZ.f.MatricesIndicesExtraKind:
```

#### 1724. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24237` → after: `L24237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24237) · [Before (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24237)

```diff
-             case Nt.h.MatricesWeightsExtraKind:
+             case GZ.f.MatricesWeightsExtraKind:
```

#### 1725. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24255` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24255) · [Before (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24255)

```diff
-           if (this.positions && (tt.setVerticesData(Nt.h.PositionKind, this.positions, rt), Bt && (yield)), this.normals && (tt.setVerticesData(Nt.h.NormalKind, this.normals, rt), Bt && (yield)), this.tangents && (tt.setVerticesData(Nt.h.TangentKind, this.tangents, rt), Bt && (yi … [truncated]
+           if (this.positions && (ZZ.setVerticesData(GZ.f.PositionKind, this.positions, fZ), QZ && (yield)), this.normals && (ZZ.setVerticesData(GZ.f.NormalKind, this.normals, fZ), QZ && (yield)), this.tangents && (ZZ.setVerticesData(GZ.f.TangentKind, this.tangents, fZ), QZ && (yi … [truncated]
```

#### 1726. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24257` → after: `L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24257) · [Before (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24257)

```diff
-             tt.setVerticesData(Nt.h.ColorKind, this.colors, rt, kt), this.hasVertexAlpha && void 0 !== tt.hasVertexAlpha && (tt.hasVertexAlpha = !0), Bt && (yield)
+             ZZ.setVerticesData(GZ.f.ColorKind, this.colors, fZ, aZ), this.hasVertexAlpha && void 0 !== ZZ.hasVertexAlpha && (ZZ.hasVertexAlpha = !0), QZ && (yield)
```

#### 1727. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24259` → after: `L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24259) · [Before (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24259)

```diff
-           if (this.matricesIndices && (tt.setVerticesData(Nt.h.MatricesIndicesKind, this.matricesIndices, rt), Bt && (yield)), this.matricesWeights && (tt.setVerticesData(Nt.h.MatricesWeightsKind, this.matricesWeights, rt), Bt && (yield)), this.matricesIndicesExtra && (tt.setVert … [truncated]
+           if (this.matricesIndices && (ZZ.setVerticesData(GZ.f.MatricesIndicesKind, this.matricesIndices, fZ), QZ && (yield)), this.matricesWeights && (ZZ.setVerticesData(GZ.f.MatricesWeightsKind, this.matricesWeights, fZ), QZ && (yield)), this.matricesIndicesExtra && (ZZ.setVert … [truncated]
```

#### 1728. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24261-L24262` → after: `L24261-L24262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24261-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24261-L24262) · [Before (L24261-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24261-L24262)

```diff
-             rt.vrt = [];
-             for (const tt of this.materialInfos) new nt.e(tt.materialIndex, tt.verticesStart, tt.verticesCount, tt.indexStart, tt.indexCount, rt)
+             fZ.LfZ = [];
+             for (const ZZ of this.materialInfos) new CZ.d(ZZ.materialIndex, ZZ.verticesStart, ZZ.verticesCount, ZZ.indexStart, ZZ.indexCount, fZ)
```

#### 1729. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24267` → after: `L24267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24267) · [Before (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24267)

```diff
-           return this.positions && tt.updateVerticesData(Nt.h.PositionKind, this.positions, rt, Bt), this.normals && tt.updateVerticesData(Nt.h.NormalKind, this.normals, rt, Bt), this.tangents && tt.updateVerticesData(Nt.h.TangentKind, this.tangents, rt, Bt), this.uvs && tt.updat … [truncated]
+           return this.positions && ZZ.updateVerticesData(GZ.f.PositionKind, this.positions, fZ, QZ), this.normals && ZZ.updateVerticesData(GZ.f.NormalKind, this.normals, fZ, QZ), this.tangents && ZZ.updateVerticesData(GZ.f.TangentKind, this.tangents, fZ, QZ), this.uvs && ZZ.updat … [truncated]
```

#### 1730. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24272-L24274` → after: `L24272-L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24272-L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24272-L24274) · [Before (L24272-L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24272-L24274)

```diff
-           const Nt = St.h.uF[0],
-             gt = St.h.uF[1];
-           for (let Lt = Bt; Lt < Bt + kt; Lt += 3) St.o.FromArrayToRef(tt, Lt, Nt), St.o.TransformCoordinatesToRef(Nt, rt, gt), tt[Lt] = gt.x, tt[Lt + 1] = gt.y, tt[Lt + 2] = gt.z
+           const GZ = sZ.h.lH[0],
+             pZ = sZ.h.lH[1];
+           for (let yZ = QZ; yZ < QZ + aZ; yZ += 3) sZ.l.FromArrayToRef(ZZ, yZ, GZ), sZ.l.TransformCoordinatesToRef(GZ, fZ, pZ), ZZ[yZ] = pZ.x, ZZ[yZ + 1] = pZ.y, ZZ[yZ + 2] = pZ.z
```

#### 1731. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24279-L24281` → after: `L24279-L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24279-L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24279-L24281) · [Before (L24279-L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24279-L24281)

```diff
-           const Nt = St.h.uF[0],
-             gt = St.h.uF[1];
-           for (let Lt = Bt; Lt < Bt + kt; Lt += 3) St.o.FromArrayToRef(tt, Lt, Nt), St.o.TransformNormalToRef(Nt, rt, gt), tt[Lt] = gt.x, tt[Lt + 1] = gt.y, tt[Lt + 2] = gt.z
+           const GZ = sZ.h.lH[0],
+             pZ = sZ.h.lH[1];
+           for (let yZ = QZ; yZ < QZ + aZ; yZ += 3) sZ.l.FromArrayToRef(ZZ, yZ, GZ), sZ.l.TransformNormalToRef(GZ, fZ, pZ), ZZ[yZ] = pZ.x, ZZ[yZ + 1] = pZ.y, ZZ[yZ + 2] = pZ.z
```

#### 1732. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24288` → after: `L24288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24288) · [Before (L24288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24288)

```diff
-           for (let Lt = Bt; Lt < Bt + kt; Lt += 4) St.p.FromArrayToRef(tt, Lt, Nt), St.p.TransformNormalToRef(Nt, rt, gt), tt[Lt] = gt.x, tt[Lt + 1] = gt.y, tt[Lt + 2] = gt.z, tt[Lt + 3] = gt.w
+           for (let yZ = QZ; yZ < QZ + aZ; yZ += 4) sZ.o.FromArrayToRef(ZZ, yZ, GZ), sZ.o.TransformNormalToRef(GZ, fZ, pZ), ZZ[yZ] = pZ.x, ZZ[yZ + 1] = pZ.y, ZZ[yZ + 2] = pZ.z, ZZ[yZ + 3] = pZ.w
```

#### 1733. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24326` → after: `L24326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24326) · [Before (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24326)

```diff
-           return (0, dt.j)(this._mergeCoroutine(void 0, Nt, rt, !1, Bt, kt, St))
+           return (0, gZ.k)(this._mergeCoroutine(void 0, GZ, fZ, !1, QZ, aZ, sZ))
```

#### 1734. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24398` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24398) · [Before (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24398)

```diff
-           return this.indices = nt, this.positions = tt._MergeElement(Nt.h.PositionKind, dt.positions, rt, Bt.map((tt => [tt.vertexData.positions, tt.transform]))), St && (yield), dt.normals && (this.normals = tt._MergeElement(Nt.h.NormalKind, dt.normals, rt, Bt.map((tt => [tt.ve … [truncated]
+           return this.indices = CZ, this.positions = ZZ._MergeElement(GZ.f.PositionKind, gZ.positions, fZ, QZ.map((ZZ => [ZZ.vertexData.positions, ZZ.transform]))), sZ && (yield), gZ.normals && (this.normals = ZZ._MergeElement(GZ.f.NormalKind, gZ.normals, fZ, QZ.map((ZZ => [ZZ.ve … [truncated]
```

#### 1735. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24405` → after: `L24405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24405) · [Before (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24405)

```diff
-             Yt = rt === Nt.h.PositionKind ? tt._TransformVector3Coordinates : rt === Nt.h.NormalKind ? tt._TransformVector3Normals : rt === Nt.h.TangentKind ? tt._TransformVector4Normals : () => {};
+             rZ = fZ === GZ.f.PositionKind ? ZZ._TransformVector3Coordinates : fZ === GZ.f.NormalKind ? ZZ._TransformVector3Normals : fZ === GZ.f.TangentKind ? ZZ._TransformVector4Normals : () => {};
```

#### 1736. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24425` → after: `L24425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24425) · [Before (L24425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24425)

```diff
-           if (!this.positions) throw new xt.h("Positions are required", xt.d.MeshInvalidPositionsError);
+           if (!this.positions) throw new IZ.d("Positions are required", IZ.c.MeshInvalidPositionsError);
```

#### 1737. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24427` → after: `L24427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24427) · [Before (L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24427)

```diff
-               const Bt = (0, Nt.e)(tt);
+               const QZ = (0, GZ.c)(ZZ);
```

#### 1738. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24431` → after: `L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24431) · [Before (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24431)

```diff
-             rt = tt(Nt.h.PositionKind, this.positions),
+             fZ = ZZ(GZ.f.PositionKind, this.positions),
```

#### 1739. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24436` → after: `L24436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24436) · [Before (L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24436)

```diff
-           this.normals && Bt(Nt.h.NormalKind, this.normals), this.tangents && Bt(Nt.h.TangentKind, this.tangents), this.uvs && Bt(Nt.h.UVKind, this.uvs), this.uvs2 && Bt(Nt.h.UV2Kind, this.uvs2), this.uvs3 && Bt(Nt.h.UV3Kind, this.uvs3), this.uvs4 && Bt(Nt.h.UV4Kind, this.uvs4),  … [truncated]
+           this.normals && QZ(GZ.f.NormalKind, this.normals), this.tangents && QZ(GZ.f.TangentKind, this.tangents), this.uvs && QZ(GZ.f.UVKind, this.uvs), this.uvs2 && QZ(GZ.f.UV2Kind, this.uvs2), this.uvs3 && QZ(GZ.f.UV3Kind, this.uvs3), this.uvs4 && QZ(GZ.f.UV4Kind, this.uvs4),  … [truncated]
```

#### 1740. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24467` → after: `L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24467) · [Before (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24467)

```diff
-           if (rt.isVerticesDataPresent(Nt.h.PositionKind) && (St.positions = rt.getVerticesData(Nt.h.PositionKind, Bt, kt)), rt.isVerticesDataPresent(Nt.h.NormalKind) && (St.normals = rt.getVerticesData(Nt.h.NormalKind, Bt, kt)), rt.isVerticesDataPresent(Nt.h.TangentKind) && (St. … [truncated]
+           if (fZ.isVerticesDataPresent(GZ.f.PositionKind) && (sZ.positions = fZ.getVerticesData(GZ.f.PositionKind, QZ, aZ)), fZ.isVerticesDataPresent(GZ.f.NormalKind) && (sZ.normals = fZ.getVerticesData(GZ.f.NormalKind, QZ, aZ)), fZ.isVerticesDataPresent(GZ.f.TangentKind) && (sZ. … [truncated]
```

#### 1741. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24469-L24470` → after: `L24469-L24470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24469-L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24469-L24470) · [Before (L24469-L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24469-L24470)

```diff
-               gt = tt.getVertexBuffer(Nt.h.ColorKind),
-               Lt = tt.getVerticesData(Nt.h.ColorKind, Bt, kt);
+               pZ = ZZ.getVertexBuffer(GZ.f.ColorKind),
+               yZ = ZZ.getVerticesData(GZ.f.ColorKind, QZ, aZ);
```

#### 1742. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24476` → after: `L24476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24476) · [Before (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24476)

```diff
-               if (4 !== gt.getSize()) throw new Error(`Unexpected number of color components: ${gt.getSize()}`);
+               if (4 !== pZ.getSize()) throw new Error(`Unexpected number of color components: ${pZ.getSize()}`);
```

#### 1743. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24480` → after: `L24480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24480) · [Before (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24480)

```diff
-           return rt.isVerticesDataPresent(Nt.h.MatricesIndicesKind) && (St.matricesIndices = rt.getVerticesData(Nt.h.MatricesIndicesKind, Bt, kt)), rt.isVerticesDataPresent(Nt.h.MatricesWeightsKind) && (St.matricesWeights = rt.getVerticesData(Nt.h.MatricesWeightsKind, Bt, kt)), r … [truncated]
+           return fZ.isVerticesDataPresent(GZ.f.MatricesIndicesKind) && (sZ.matricesIndices = fZ.getVerticesData(GZ.f.MatricesIndicesKind, QZ, aZ)), fZ.isVerticesDataPresent(GZ.f.MatricesWeightsKind) && (sZ.matricesWeights = fZ.getVerticesData(GZ.f.MatricesWeightsKind, QZ, aZ)), f … [truncated]
```

#### 1744. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24483` → after: `L24483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24483) · [Before (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24483)

```diff
-           throw (0, gt.m)("ribbonBuilder")
+           throw (0, pZ.i)("ribbonBuilder")
```

#### 1745. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24486` → after: `L24486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24486) · [Before (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24486)

```diff
-           throw (0, gt.m)("boxBuilder")
+           throw (0, pZ.i)("boxBuilder")
```

#### 1746. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24489` → after: `L24489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24489) · [Before (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24489)

```diff
-           throw (0, gt.m)("tiledBoxBuilder")
+           throw (0, pZ.i)("tiledBoxBuilder")
```

#### 1747. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24492` → after: `L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24492) · [Before (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24492)

```diff
-           throw (0, gt.m)("tiledPlaneBuilder")
+           throw (0, pZ.i)("tiledPlaneBuilder")
```

#### 1748. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24495` → after: `L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24495) · [Before (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24495)

```diff
-           throw (0, gt.m)("sphereBuilder")
+           throw (0, pZ.i)("sphereBuilder")
```

#### 1749. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24498` → after: `L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24498) · [Before (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24498)

```diff
-           throw (0, gt.m)("cylinderBuilder")
+           throw (0, pZ.i)("cylinderBuilder")
```

#### 1750. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24501` → after: `L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24501) · [Before (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24501)

```diff
-           throw (0, gt.m)("torusBuilder")
+           throw (0, pZ.i)("torusBuilder")
```

#### 1751. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24504)

```diff
-           throw (0, gt.m)("linesBuilder")
+           throw (0, pZ.i)("linesBuilder")
```

#### 1752. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24507` → after: `L24507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24507) · [Before (L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24507)

```diff
-           throw (0, gt.m)("linesBuilder")
+           throw (0, pZ.i)("linesBuilder")
```

#### 1753. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24510` → after: `L24510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24510) · [Before (L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24510)

```diff
-           throw (0, gt.m)("groundBuilder")
+           throw (0, pZ.i)("groundBuilder")
```

#### 1754. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24513` → after: `L24513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24513) · [Before (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24513)

```diff
-           throw (0, gt.m)("groundBuilder")
+           throw (0, pZ.i)("groundBuilder")
```

#### 1755. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24516` → after: `L24516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24516) · [Before (L24516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24516)

```diff
-           throw (0, gt.m)("groundBuilder")
+           throw (0, pZ.i)("groundBuilder")
```

#### 1756. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24519` → after: `L24519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24519) · [Before (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24519)

```diff
-           throw (0, gt.m)("planeBuilder")
+           throw (0, pZ.i)("planeBuilder")
```

#### 1757. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24522` → after: `L24522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24522) · [Before (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24522)

```diff
-           throw (0, gt.m)("discBuilder")
+           throw (0, pZ.i)("discBuilder")
```

#### 1758. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24525` → after: `L24525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24525) · [Before (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24525)

```diff
-           throw (0, gt.m)("polygonBuilder")
+           throw (0, pZ.i)("polygonBuilder")
```

#### 1759. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24528` → after: `L24528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24528) · [Before (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24528)

```diff
-           throw (0, gt.m)("icoSphereBuilder")
+           throw (0, pZ.i)("icoSphereBuilder")
```

#### 1760. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24531` → after: `L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24531) · [Before (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24531)

```diff
-           throw (0, gt.m)("polyhedronBuilder")
+           throw (0, pZ.i)("polyhedronBuilder")
```

#### 1761. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24534-L24535` → after: `L24534-L24535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24534-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24534-L24535) · [Before (L24534-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24534-L24535)

```diff
-           arguments.length > 0 && void 0 !== arguments[0] || St.o.Up();
-           throw (0, gt.m)("capsuleBuilder")
+           arguments.length > 0 && void 0 !== arguments[0] || sZ.l.Up();
+           throw (0, pZ.i)("capsuleBuilder")
```

#### 1762. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24538` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24538) · [Before (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24538)

```diff
-           throw (0, gt.m)("torusKnotBuilder")
+           throw (0, pZ.i)("torusKnotBuilder")
```

#### 1763. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24548` → after: `L24548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24548) · [Before (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24548)

```diff
-           kt && (jt = !!kt.facetNormals, Pt = !!kt.facetPositions, ct = !!kt.facetPartitioning, mt = !0 === kt.useRightHandedSystem ? -1 : 1, yt = kt.ratio || 0, bt = !!kt.depthSort, Ft = kt.distanceTo, bt && void 0 === Ft && (Ft = St.o.Zero()));
+           aZ && (WZ = !!aZ.facetNormals, SZ = !!aZ.facetPositions, LZ = !!aZ.facetPartitioning, MZ = !0 === aZ.useRightHandedSystem ? -1 : 1, XZ = aZ.ratio || 0, eZ = !!aZ.depthSort, dZ = aZ.distanceTo, eZ && void 0 === dZ && (dZ = sZ.l.Zero()));
```

#### 1764. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24577` → after: `L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24577) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24577)

```diff
-               tt.ind = 3 * Nt, tt.sqDistance = St.o.DistanceSquared(kt.facetPositions[Nt], Ft)
+               ZZ.ind = 3 * GZ, ZZ.sqDistance = sZ.l.DistanceSquared(aZ.facetPositions[GZ], dZ)
```

#### 1765. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24606` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24606) · [Before (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24606)

```diff
-               for (Lt = Lt || new St.p(0, 0, 1, 1), Yt = Yt || new St.p(0, 0, 1, 1), Mt = 0, xt = 0; xt < Ut / 2; xt++) gt[Mt] = Lt.x + (Lt.z - Lt.x) * gt[Mt], gt[Mt + 1] = Lt.y + (Lt.w - Lt.y) * gt[Mt + 1], gt[Mt + Ut] = Yt.x + (Yt.z - Yt.x) * gt[Mt + Ut], gt[Mt + Ut + 1] = Yt.y … [truncated]
+               for (yZ = yZ || new sZ.o(0, 0, 1, 1), rZ = rZ || new sZ.o(0, 0, 1, 1), vZ = 0, IZ = 0; IZ < KZ / 2; IZ++) pZ[vZ] = yZ.x + (yZ.z - yZ.x) * pZ[vZ], pZ[vZ + 1] = yZ.y + (yZ.w - yZ.y) * pZ[vZ + 1], pZ[vZ + KZ] = rZ.x + (rZ.z - rZ.x) * pZ[vZ + KZ], pZ[vZ + KZ + 1] = rZ.y … [truncated]
```

#### 1766. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24614` → after: `L24614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24614) · [Before (L24614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24614)

```diff
-           kt && Bt.set(kt, Nt.h.PositionKind);
+           aZ && QZ.set(aZ, GZ.f.PositionKind);
```

#### 1767. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24616` → after: `L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24616) · [Before (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24616)

```diff
-           St && Bt.set(St, Nt.h.NormalKind);
+           sZ && QZ.set(sZ, GZ.f.NormalKind);
```

#### 1768. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24618` → after: `L24618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24618) · [Before (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24618)

```diff
-           gt && Bt.set(gt, Nt.h.TangentKind);
+           pZ && QZ.set(pZ, GZ.f.TangentKind);
```

#### 1769. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24620` → after: `L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24620) · [Before (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24620)

```diff
-           Yt && Bt.set(Yt, Nt.h.UVKind);
+           rZ && QZ.set(rZ, GZ.f.UVKind);
```

#### 1770. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24622` → after: `L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24622) · [Before (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24622)

```diff
-           Dt && Bt.set(Dt, Nt.h.UV2Kind);
+           NZ && QZ.set(NZ, GZ.f.UV2Kind);
```

#### 1771. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24624` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24624) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24624)

```diff
-           dt && Bt.set(dt, Nt.h.UV3Kind);
+           gZ && QZ.set(gZ, GZ.f.UV3Kind);
```

#### 1772. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24626` → after: `L24626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24626) · [Before (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24626)

```diff
-           xt && Bt.set(xt, Nt.h.UV4Kind);
+           IZ && QZ.set(IZ, GZ.f.UV4Kind);
```

#### 1773. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24628` → after: `L24628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24628) · [Before (L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24628)

```diff
-           nt && Bt.set(nt, Nt.h.UV5Kind);
+           CZ && QZ.set(CZ, GZ.f.UV5Kind);
```

#### 1774. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24630` → after: `L24630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24630) · [Before (L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24630)

```diff
-           Mt && Bt.set(Mt, Nt.h.UV6Kind);
+           vZ && QZ.set(vZ, GZ.f.UV6Kind);
```

#### 1775. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24632` → after: `L24632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24632) · [Before (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24632)

```diff
-           it && (Bt.set(Lt.d.CheckColors4(it, kt.length / 3), Nt.h.ColorKind), void 0 !== rt.hasVertexAlpha && (Bt.hasVertexAlpha = rt.hasVertexAlpha));
+           uZ && (QZ.set(yZ.f.CheckColors4(uZ, aZ.length / 3), GZ.f.ColorKind), void 0 !== fZ.hasVertexAlpha && (QZ.hasVertexAlpha = fZ.hasVertexAlpha));
```

#### 1776. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24634` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24634) · [Before (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24634)

```diff
-           Wt && Bt.set(Wt, Nt.h.MatricesIndicesKind);
+           qZ && QZ.set(qZ, GZ.f.MatricesIndicesKind);
```

#### 1777. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24636` → after: `L24636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24636) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24636)

```diff
-           ft && Bt.set(ft, Nt.h.MatricesWeightsKind);
+           zZ && QZ.set(zZ, GZ.f.MatricesWeightsKind);
```

#### 1778. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24655` → after: `L24655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24655) · [Before (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24655)

```diff
-         rt = [Dt.g.filter((function() {
+         fZ = [NZ.h.filter((function() {
```

#### 1779. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24657` → after: `L24657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24657) · [Before (L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24657)

```diff
-         }))], Bt = [Dt.g.filter((function() {
+         }))], QZ = [NZ.h.filter((function() {
```

#### 1780. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24659` → after: `L24659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24659) · [Before (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24659)

```diff
-         }))], Mt = [Dt.g.filter((function() {
+         }))], vZ = [NZ.h.filter((function() {
```

#### 1781. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24661` → after: `L24661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24661) · [Before (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24661)

```diff
-         }))], it = [Dt.g.filter((function() {
+         }))], uZ = [NZ.h.filter((function() {
```

#### 1782. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24663` → after: `L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24663) · [Before (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24663)

```diff
-         }))], (0, kt.g)(tt, null, rt, {
+         }))], (0, aZ.h)(ZZ, null, fZ, {
```

#### 1783. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24673` → after: `L24673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24673) · [Before (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24673)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Bt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, QZ, {
```

#### 1784. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24683` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24683) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24683)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Mt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, vZ, {
```

#### 1785. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24693` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24693) · [Before (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24693)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, it, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, uZ, {
```

#### 1786. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24709` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24709) · [Before (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24709)

```diff
-       })(), tt.FRONTSIDE = ((0, kt.k)(tt, Wt), 0), tt.BACKSIDE = 1, tt.DOUBLESIDE = 2, tt.DEFAULTSIDE = 0, tt._UniqueIdGenerator = 0, tt
+       })(), ZZ.FRONTSIDE = ((0, aZ.i)(ZZ, qZ), 0), ZZ.BACKSIDE = 1, ZZ.DOUBLESIDE = 2, ZZ.DEFAULTSIDE = 0, ZZ._UniqueIdGenerator = 0, ZZ
```

#### 1787. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24712` → after: `L24712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24712) · [Before (L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24712)

```diff
-   43760: (tt, rt, Bt) => {
+   44251: (ZZ, fZ, QZ) => {
```

#### 1788. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24714` → after: `L24714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24714) · [Before (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24714)

```diff
-       e: () => dt
+       d: () => gZ
```

#### 1789. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24716` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24716) · [Before (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24716)

```diff
-     var kt = Bt(43657);
+     var aZ = QZ(44138);
```

#### 1790. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24722-L24725` → after: `L24722-L24725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24722-L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24722-L24725) · [Before (L24722-L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24722-L24725)

```diff
-     var Nt, gt = Bt(43763),
-       Lt = Bt(43766),
-       Yt = Bt(43768),
-       Dt = Bt(43417);
+     var GZ, pZ = QZ(44260),
+       yZ = QZ(44262),
+       rZ = QZ(44264),
+       NZ = QZ(43862);
```

#### 1791. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24738` → after: `L24738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24738) · [Before (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24738)

```diff
-         return !Bt && rt && (this._drawWrappers[tt] = Bt = new Yt.b(this._mesh.ert().eW())), Bt
+         return !QZ && fZ && (this._drawWrappers[ZZ] = QZ = new rZ.b(this._mesh.WfZ().qJ())), QZ
```

#### 1792. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24777` → after: `L24777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24777) · [Before (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24777)

```diff
-         this.materialIndex = tt, this.verticesStart = rt, this.verticesCount = Bt, this.indexStart = kt, this.indexCount = St, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+         this.materialIndex = ZZ, this.verticesStart = fZ, this.verticesCount = QZ, this.indexStart = aZ, this.indexCount = sZ, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 1793. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24801` → after: `L24801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24801) · [Before (L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24801)

```diff
-       dBt() {
+       YfZ() {
```

#### 1794. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24804` → after: `L24804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24804) · [Before (L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24804)

```diff
-         if (!rt) return tt && this._mesh.ert()._hasDefaultMaterial ? this._mesh.ert().defaultMaterial : null;
+         if (!fZ) return ZZ && this._mesh.WfZ()._hasDefaultMaterial ? this._mesh.WfZ().defaultMaterial : null;
```

#### 1795. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24817-L24818` → after: `L24817-L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24817-L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24817-L24818) · [Before (L24817-L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24817-L24818)

```diff
-         if (tt || (tt = this._renderingMesh.getVerticesData(kt.h.PositionKind)), !tt) return this._boundingInfo = this._mesh.getBoundingInfo(), this;
-         const rt = this._renderingMesh.YBt();
+         if (ZZ || (ZZ = this._renderingMesh.getVerticesData(aZ.f.PositionKind)), !ZZ) return this._boundingInfo = this._mesh.getBoundingInfo(), this;
+         const fZ = this._renderingMesh.VfZ();
```

#### 1796. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24827` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24827) · [Before (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24827)

```diff
-         return this._boundingInfo ? this._boundingInfo.reConstruct(Bt.minimum, Bt.maximum) : this._boundingInfo = new gt.d(Bt.minimum, Bt.maximum), this
+         return this._boundingInfo ? this._boundingInfo.reConstruct(QZ.minimum, QZ.maximum) : this._boundingInfo = new pZ.b(QZ.minimum, QZ.maximum), this
```

#### 1797. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24865` → after: `L24865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24865) · [Before (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24865)

```diff
-         const Nt = this.dBt();
+         const GZ = this.YfZ();
```

#### 1798. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24948` → after: `L24948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24948) · [Before (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24948)

```diff
-           Bt._boundingInfo = new gt.d(tt.minimum, tt.maximum)
+           QZ._boundingInfo = new pZ.b(ZZ.minimum, ZZ.maximum)
```

#### 1799. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24954-L24956` → after: `L24954-L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24954-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24954-L24956) · [Before (L24954-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24954-L24956)

```diff
-         this._linesIndexBuffer && (this._mesh.ert().eW()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const rt = this._mesh.vrt.indexOf(this);
-         this._mesh.vrt.splice(rt, 1), this.resetDrawCache(void 0, tt)
+         this._linesIndexBuffer && (this._mesh.WfZ().qJ()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const fZ = this._mesh.LfZ.indexOf(this);
+         this._mesh.LfZ.splice(fZ, 1), this.resetDrawCache(void 0, ZZ)
```

#### 1800. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24965` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24965) · [Before (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24965)

```diff
-         const Yt = (St || kt).YBt();
+         const rZ = (sZ || aZ).VfZ();
```

#### 1801. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24972` → after: `L24972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24972) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24972)

```diff
-     }(Nt = dt.prototype).projectToRef ?? (Nt.projectToRef = (0, Dt.i)("SubMesh", "projectToRef"))
+     }(GZ = gZ.prototype).projectToRef ?? (GZ.projectToRef = (0, NZ.g)("SubMesh", "projectToRef"))
```

#### 1802. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L24974-L24979` → after: `L24974-L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R24974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L24974-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L24974-L24979) · [Before (L24974-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L24974-L24979)

```diff
-   43869: (tt, rt, Bt) => {
-     var kt = Bt(43504),
-       St = Bt(43394),
-       Nt = Bt(43763),
-       gt = Bt(43828),
-       Lt = Bt(43657);
+   44371: (ZZ, fZ, QZ) => {
+     var aZ = QZ(43968),
+       sZ = QZ(43838),
+       GZ = QZ(44260),
+       pZ = QZ(44333),
+       yZ = QZ(44138);
```

#### 1803. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25002-L25003` → after: `L25002-L25003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25002-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25002-L25003) · [Before (L25002-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25002-L25003)

```diff
-       const gt = kt.h.uF[7],
-         Lt = kt.h.uF[8];
+       const pZ = aZ.h.lH[7],
+         yZ = aZ.h.lH[8];
```

#### 1804. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25006` → after: `L25006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25006) · [Before (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25006)

```diff
-           for (let dt = 0; dt < 2; ++dt) gt.set(Yt ? rt.x : tt.x, Dt ? rt.y : tt.y, dt ? rt.z : tt.z), kt.o.TransformCoordinatesToRef(gt, Bt, Lt), St.minimizeInPlace(Lt), Nt.maximizeInPlace(Lt)
+           for (let gZ = 0; gZ < 2; ++gZ) pZ.set(rZ ? fZ.x : ZZ.x, NZ ? fZ.y : ZZ.y, gZ ? fZ.z : ZZ.z), aZ.l.TransformCoordinatesToRef(pZ, QZ, yZ), sZ.minimizeInPlace(yZ), GZ.maximizeInPlace(yZ)
```

#### 1805. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25010-L25011` → after: `L25010-L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25010-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25010-L25011) · [Before (L25010-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25010-L25011)

```diff
-       const gt = kt.h.uF[7];
-       for (let Lt = 0; Lt < 3 * rt; Lt += 3) kt.o.TransformCoordinatesFromFloatsToRef(tt[Lt], tt[Lt + 1], tt[Lt + 2], Bt, gt), St.minimizeInPlace(gt), Nt.maximizeInPlace(gt)
+       const pZ = aZ.h.lH[7];
+       for (let yZ = 0; yZ < 3 * fZ; yZ += 3) aZ.l.TransformCoordinatesFromFloatsToRef(ZZ[yZ], ZZ[yZ + 1], ZZ[yZ + 2], QZ, pZ), sZ.minimizeInPlace(pZ), GZ.maximizeInPlace(pZ)
```

#### 1806. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25016` → after: `L25016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25016) · [Before (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25016)

```diff
-       if (!this.ert().eW().getCaps().instancedArrays) return St.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
+       if (!this.WfZ().qJ().getCaps().instancedArrays) return sZ.b.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
```

#### 1807. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25025` → after: `L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25025) · [Before (L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25025)

```diff
-       return this.thinInstanceAdd(kt.b.IdentityReadOnly, tt)
+       return this.thinInstanceAdd(aZ.c.IdentityReadOnly, ZZ)
```

#### 1808. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25027` → after: `L25027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25027) · [Before (L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25027)

```diff
-       tt === Lt.h.ColorKind && (tt = Lt.h.ColorInstanceKind), this.removeVerticesData(tt), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[tt] = rt, this._userThinInstanceBuffersStorage.sizes[tt] = rt * Math.max(32, this._thinInstanceDataSt … [truncated]
+       ZZ === yZ.f.ColorKind && (ZZ = yZ.f.ColorInstanceKind), this.removeVerticesData(ZZ), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ZZ] = fZ, this._userThinInstanceBuffersStorage.sizes[ZZ] = fZ * Math.max(32, this._thinInstanceDataSt … [truncated]
```

#### 1809. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25035` → after: `L25035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25035) · [Before (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25035)

```diff
-       return tt === Lt.h.ColorKind && (tt = Lt.h.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[tt] || rt >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(tt, 0), this._userThinInsta … [truncated]
+       return ZZ === yZ.f.ColorKind && (ZZ = yZ.f.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ZZ] || fZ >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ZZ, 0), this._userThinInsta … [truncated]
```

#### 1810. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25048` → after: `L25048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25048) · [Before (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25048)

```diff
-       const kt = new Lt.c(this.eW(), rt, !Bt, 16, !1, !0);
+       const aZ = new yZ.b(this.qJ(), fZ, !QZ, 16, !1, !0);
```

#### 1811. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25051` → after: `L25051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25051) · [Before (L25051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25051)

```diff
-     }, gt.c.prototype.fT = function(tt, rt) {
+     }, pZ.c.prototype.zD = function(ZZ, fZ) {
```

#### 1812. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25058` → after: `L25058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25058) · [Before (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25058)

```diff
-         const kt = new Lt.c(this.eW(), rt, !0, 16, !1, !0);
+         const aZ = new yZ.b(this.qJ(), fZ, !0, 16, !1, !0);
```

#### 1813. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25061` → after: `L25061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25061) · [Before (L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25061)

```diff
-       } else tt === Lt.h.ColorKind && (tt = Lt.h.ColorInstanceKind), null === rt ? this._userThinInstanceBuffersStorage?.data[tt] && (this.removeVerticesData(tt), delete this._userThinInstanceBuffersStorage.data[tt], delete this._userThinInstanceBuffersStorage.strides[tt], delete … [truncated]
+       } else ZZ === yZ.f.ColorKind && (ZZ = yZ.f.ColorInstanceKind), null === fZ ? this._userThinInstanceBuffersStorage?.data[ZZ] && (this.removeVerticesData(ZZ), delete this._userThinInstanceBuffersStorage.data[ZZ], delete this._userThinInstanceBuffersStorage.strides[ZZ], delete … [truncated]
```

#### 1814. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25063` → after: `L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25063) · [Before (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25063)

```diff
-       "matrix" === tt ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
+       "matrix" === ZZ ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ZZ), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
```

#### 1815. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25066` → after: `L25066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25066) · [Before (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25066)

```diff
-       else if (tt === Lt.h.ColorKind && (tt = Lt.h.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[tt]) {
+       else if (ZZ === yZ.f.ColorKind && (ZZ = yZ.f.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ZZ]) {
```

#### 1816. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25078` → after: `L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25078) · [Before (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25078)

```diff
-         for (let rt = 0; rt < this._thinInstanceDataStorage.instancesCount; ++rt) this._thinInstanceDataStorage.worldMatrices[rt] = kt.b.FromArray(tt, 16 * rt)
+         for (let fZ = 0; fZ < this._thinInstanceDataStorage.instancesCount; ++fZ) this._thinInstanceDataStorage.worldMatrices[fZ] = aZ.c.FromArray(ZZ, 16 * fZ)
```

#### 1817. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25098-L25103` → after: `L25098-L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25098-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25098-L25103) · [Before (L25098-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25098-L25103)

```diff
-               Kt = kt.h.uF[1],
-               Zt = kt.h.uF[2],
-               Xt = kt.h.uF[3],
-               Qt = kt.h.uF[4],
-               wt = kt.h.uF[5],
-               ht = kt.h.uF[6],
+               hZ = aZ.h.lH[1],
+               oZ = aZ.h.lH[2],
+               nZ = aZ.h.lH[3],
+               JZ = aZ.h.lH[4],
+               cZ = aZ.h.lH[5],
+               bZ = aZ.h.lH[6],
```

#### 1818. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25117` → after: `L25117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25117) · [Before (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25117)

```diff
-               }, null, Lt.h.PositionKind);
+               }, null, yZ.f.PositionKind);
```

#### 1819. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25119` → after: `L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25119) · [Before (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25119)

```diff
-               dt(St, Pt, wt, ht), xt(wt, ht, jt), Kt.minimizeInPlace(wt), Zt.maximizeInPlace(ht), kt.b.FromArrayToRef(it, 16 * Nt, Ot), jt ? nt(wt, ht, Ot, Xt, Qt) : Ut(St, Pt, Ot, Xt, Qt)
+               gZ(sZ, SZ, cZ, bZ), IZ(cZ, bZ, WZ), hZ.minimizeInPlace(cZ), oZ.maximizeInPlace(bZ), aZ.c.FromArrayToRef(uZ, 16 * GZ, AZ), WZ ? CZ(cZ, bZ, AZ, nZ, JZ) : KZ(sZ, SZ, AZ, nZ, JZ)
```

#### 1820. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25121` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25121) · [Before (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25121)

```diff
-             return !(!isFinite(Kt.x) || !isFinite(Xt.x)) && (tt.getBoundingInfo().reConstruct(Xt, Qt), tt.rawBoundingInfo = new Nt.d(Kt, Zt), function(tt, rt) {
+             return !(!isFinite(hZ.x) || !isFinite(nZ.x)) && (ZZ.getBoundingInfo().reConstruct(nZ, JZ), ZZ.rawBoundingInfo = new GZ.b(hZ, oZ), function(ZZ, fZ) {
```

#### 1821. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25133` → after: `L25133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25133) · [Before (L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25133)

```diff
-         this.rawBoundingInfo = new Nt.d(tt.minimum, tt.maximum)
+         this.rawBoundingInfo = new GZ.b(ZZ.minimum, ZZ.maximum)
```

#### 1822. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25139` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25139) · [Before (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25139)

```diff
-       kt.h.uF[0].setAll(Number.POSITIVE_INFINITY), kt.h.uF[1].setAll(Number.NEGATIVE_INFINITY);
+       aZ.h.lH[0].setAll(Number.POSITIVE_INFINITY), aZ.h.lH[1].setAll(Number.NEGATIVE_INFINITY);
```

#### 1823. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25141-L25142` → after: `L25141-L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25141-L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25141-L25142) · [Before (L25141-L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25141-L25142)

```diff
-         kt.b.FromArrayToRef(it, 16 * Nt, kt.h.Matrix[0]);
-         for (let tt = 0; tt < gt.length; ++tt) kt.o.TransformCoordinatesToRef(gt[tt], kt.h.Matrix[0], kt.h.uF[2]), kt.h.uF[0].minimizeInPlace(kt.h.uF[2]), kt.h.uF[1].maximizeInPlace(kt.h.uF[2])
+         aZ.c.FromArrayToRef(uZ, 16 * GZ, aZ.h.Matrix[0]);
+         for (let ZZ = 0; ZZ < pZ.length; ++ZZ) aZ.l.TransformCoordinatesToRef(pZ[ZZ], aZ.h.Matrix[0], aZ.h.lH[2]), aZ.h.lH[0].minimizeInPlace(aZ.h.lH[2]), aZ.h.lH[1].maximizeInPlace(aZ.h.lH[2])
```

#### 1824. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25144` → after: `L25144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25144) · [Before (L25144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25144)

```diff
-       Mt.reConstruct(kt.h.uF[0], kt.h.uF[1]), this._updateBoundingInfo()
+       vZ.reConstruct(aZ.h.lH[0], aZ.h.lH[1]), this._updateBoundingInfo()
```

#### 1825. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25147` → after: `L25147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25147) · [Before (L25147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25147)

```diff
-       "matrix" === tt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, rt)) : "previousMatrix" === tt ? this._scene.needsPreviousWorldMatr … [truncated]
+       "matrix" === ZZ ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, fZ)) : "previousMatrix" === ZZ ? this._scene.needsPreviousWorldMatr … [truncated]
```

#### 1826. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25150` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25150) · [Before (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25150)

```diff
-       tt === Lt.h.ColorKind && (tt = Lt.h.ColorInstanceKind);
+       ZZ === yZ.f.ColorKind && (ZZ = yZ.f.ColorInstanceKind);
```

#### 1827. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25164` → after: `L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25164) · [Before (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25164)

```diff
-         Bt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Nt, !1), this._thinInstanceDataStorage.matrixData = Nt, this._thinInstanceDataStorage.matrixBufferSize = Yt, this._scene … [truncated]
+         QZ ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", GZ, !1), this._thinInstanceDataStorage.matrixData = GZ, this._thinInstanceDataStorage.matrixBufferSize = rZ, this._scene … [truncated]
```

#### 1828. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25177` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25177) · [Before (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25177)

```diff
-   43859: (tt, rt, Bt) => {
+   44360: (ZZ, fZ, QZ) => {
```

#### 1829. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25179` → after: `L25179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25179) · [Before (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25179)

```diff
-       c: () => Mt
+       b: () => vZ
```

#### 1830. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25181-L25187` → after: `L25181-L25187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25181-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25181-L25187) · [Before (L25181-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25181-L25187)

```diff
-     var kt, St, Nt, gt, Lt = Bt(43543),
-       Yt = Bt(43548),
-       Dt = Bt(43558),
-       dt = Bt(43367),
-       xt = Bt(43504),
-       nt = Bt(43732),
-       Ut = Bt(43417);
+     var aZ, sZ, GZ, pZ, yZ = QZ(44015),
+       rZ = QZ(44024),
+       NZ = QZ(44045),
+       gZ = QZ(43819),
+       IZ = QZ(43968),
+       CZ = QZ(44209),
+       KZ = QZ(43862);
```

#### 1831. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25190` → after: `L25190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25190) · [Before (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25190)

```diff
-       let rt, Bt, kt, St, Nt, gt, Ut, Mt, it, Wt = nt.d,
+       let fZ, QZ, aZ, sZ, GZ, pZ, KZ, vZ, uZ, qZ = CZ.e,
```

#### 1832. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25224` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25224) · [Before (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25224)

```diff
-           super(rt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new xt.o(0, 0, 1), this._up = new xt.o(0, 1, 0), this._right = new xt.o(1, 0, 0), this._position = (0, Lt.k)(this, ft, xt.o.Zero()), this._rotation = ((0, Lt.k)(this, K … [truncated]
+           super(fZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new IZ.l(0, 0, 1), this._up = new IZ.l(0, 1, 0), this._right = new IZ.l(1, 0, 0), this._position = (0, yZ.i)(this, zZ, IZ.l.Zero()), this._rotation = ((0, yZ.i)(this, h … [truncated]
```

#### 1833. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25263` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25263) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25263)

```diff
-           return xt.o.TransformNormalFromFloatsToRef(0, 0, this.ert().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+           return IZ.l.TransformNormalFromFloatsToRef(0, 0, this.WfZ().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
```

#### 1834. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25266` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25266) · [Before (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25266)

```diff
-           return xt.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
+           return IZ.l.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
```

#### 1835. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25269` → after: `L25269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25269) · [Before (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25269)

```diff
-           return xt.o.TransformNormalFromFloatsToRef(this.ert().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
+           return IZ.l.TransformNormalFromFloatsToRef(this.WfZ().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
```

#### 1836. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25272` → after: `L25272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25272) · [Before (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25272)

```diff
-           return this._poseMatrix ? (this._poseMatrix.Htt(tt), this) : (this._poseMatrix = tt.clone(), this)
+           return this._poseMatrix ? (this._poseMatrix.MZZ(ZZ), this) : (this._poseMatrix = ZZ.clone(), this)
```

#### 1837. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25275` → after: `L25275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25275) · [Before (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25275)

```diff
-           return this._poseMatrix || (this._poseMatrix = xt.b.Identity()), this._poseMatrix
+           return this._poseMatrix || (this._poseMatrix = IZ.c.Identity()), this._poseMatrix
```

#### 1838. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25300` → after: `L25300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25300) · [Before (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25300)

```diff
-           return this._pivotMatrix.Htt(tt), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = rt, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatri … [truncated]
+           return this._pivotMatrix.MZZ(ZZ), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = fZ, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatri … [truncated]
```

#### 1839. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25316` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25316) · [Before (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25316)

```diff
-           return tt ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.setAll(0), this._rotationQuaternion = this._rotationQuaternion || xt.c.Identity(), tt.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatri … [truncated]
+           return ZZ ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.setAll(0), this._rotationQuaternion = this._rotationQuaternion || IZ.e.Identity(), ZZ.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatri … [truncated]
```

#### 1840. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25336` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25336) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25336)

```diff
-             this.parent.getWorldMatrix().invertToRef(tt), xt.o.TransformCoordinatesFromFloatsToRef(rt, Bt, kt, tt, this.position)
+             this.parent.getWorldMatrix().invertToRef(ZZ), IZ.l.TransformCoordinatesFromFloatsToRef(fZ, QZ, aZ, ZZ, this.position)
```

#### 1841. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25338` → after: `L25338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25338) · [Before (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25338)

```diff
-           return this._absolutePosition.Htt(tt), this
+           return this._absolutePosition.MZZ(ZZ), this
```

#### 1842. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25341` → after: `L25341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25341) · [Before (L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25341)

```diff
-           return this.computeWorldMatrix(), this.position = xt.o.TransformNormal(tt, this._localMatrix), this
+           return this.computeWorldMatrix(), this.position = IZ.l.TransformNormal(ZZ, this._localMatrix), this
```

#### 1843. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25346` → after: `L25346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25346) · [Before (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25346)

```diff
-           return this._localMatrix.invertToRef(tt), xt.o.TransformNormal(this.position, tt)
+           return this._localMatrix.invertToRef(ZZ), IZ.l.TransformNormal(this.position, ZZ)
```

#### 1844. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25349` → after: `L25349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25349) · [Before (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25349)

```diff
-           return this.computeWorldMatrix(!0), this.position = xt.o.TransformCoordinates(tt, this._localMatrix), this
+           return this.computeWorldMatrix(!0), this.position = IZ.l.TransformCoordinates(ZZ, this._localMatrix), this
```

#### 1845. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25366` → after: `L25366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25366) · [Before (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25366)

```diff
-               xt.c.FromEulerVectorToRef(this.rotation, tt);
+               IZ.e.FromEulerVectorToRef(this.rotation, ZZ);
```

#### 1846. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25374` → after: `L25374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25374) · [Before (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25374)

```diff
-           const rt = xt.o.Zero();
+           const fZ = IZ.l.Zero();
```

#### 1847. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25378` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25378) · [Before (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25378)

```diff
-           return xt.o.TransformNormalToRef(tt, this.getWorldMatrix(), rt), this
+           return IZ.l.TransformNormalToRef(ZZ, this.getWorldMatrix(), fZ), this
```

#### 1848. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25387` → after: `L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25387) · [Before (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25387)

```diff
-           return this.rotationQuaternion ? xt.c.RotationYawPitchRollToRef(St + rt, gt + Bt, kt, this.rotationQuaternion) : (this.rotation.x = gt + Bt, this.rotation.y = St + rt, this.rotation.z = kt), this
+           return this.rotationQuaternion ? IZ.e.RotationYawPitchRollToRef(sZ + fZ, pZ + QZ, aZ, this.rotationQuaternion) : (this.rotation.x = pZ + QZ, this.rotation.y = sZ + fZ, this.rotation.z = aZ), this
```

#### 1849. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25391` → after: `L25391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25391) · [Before (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25391)

```diff
-           0 == this.ert().getRenderId() && this.computeWorldMatrix(!0);
+           0 == this.WfZ().getRenderId() && this.computeWorldMatrix(!0);
```

#### 1850. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25395` → after: `L25395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25395) · [Before (L25395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25395)

```diff
-             Bt.invertToRef(rt), tt = xt.o.TransformCoordinates(tt, rt)
+             QZ.invertToRef(fZ), ZZ = IZ.l.TransformCoordinates(ZZ, fZ)
```

#### 1851. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25397` → after: `L25397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25397) · [Before (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25397)

```diff
-           return this.setPivotMatrix(xt.b.Translation(-tt.x, -tt.y, -tt.z), !0)
+           return this.setPivotMatrix(IZ.c.Translation(-ZZ.x, -ZZ.y, -ZZ.z), !0)
```

#### 1852. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25400` → after: `L25400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25400) · [Before (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25400)

```diff
-           const tt = xt.o.Zero();
+           const ZZ = IZ.l.Zero();
```

#### 1853. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25407` → after: `L25407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25407) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25407)

```diff
-           const tt = xt.o.Zero();
+           const ZZ = IZ.l.Zero();
```

#### 1854. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25411` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25411) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25411)

```diff
-           return this.getPivotPointToRef(tt), xt.o.TransformCoordinatesToRef(tt, this.getWorldMatrix(), tt), this
+           return this.getPivotPointToRef(ZZ), IZ.l.TransformCoordinatesToRef(ZZ, this.getWorldMatrix(), ZZ), this
```

#### 1855. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25424-L25425` → after: `L25424-L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25424-L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25424-L25425) · [Before (L25424-L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25424-L25425)

```diff
-             Nt = xt.h.uF[0],
-             gt = xt.h.uF[1],
+             GZ = IZ.h.lH[0],
+             pZ = IZ.h.lH[1],
```

#### 1856. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25427` → after: `L25427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25427) · [Before (L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25427)

```diff
-           xt.b.IdentityToRef(Lt);
+           IZ.c.IdentityToRef(yZ);
```

#### 1857. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25431` → after: `L25431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25431) · [Before (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25431)

```diff
-           return Dt || (Dt = tt._TmpRotation, xt.c.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Dt)), xt.b.ComposeToRef(this.tn, Dt, this.position, Yt), this.parent && Yt.multiplyToRef(this.parent.computeWorldMatrix(!0), Yt), rt && (rt.computeWo … [truncated]
+           return NZ || (NZ = ZZ._TmpRotation, IZ.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, NZ)), IZ.c.ComposeToRef(this.qC, NZ, this.position, rZ), this.parent && rZ.multiplyToRef(this.parent.computeWorldMatrix(!0), rZ), fZ && (fZ.computeWo … [truncated]
```

#### 1858. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25460` → after: `L25460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25460) · [Before (L25460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25460)

```diff
-               tt.invertToRef(kt), rt = xt.o.TransformNormal(rt, kt), tt.determinant() < 0 && (Bt *= -1)
+               ZZ.invertToRef(aZ), fZ = IZ.l.TransformNormal(fZ, aZ), ZZ.determinant() < 0 && (QZ *= -1)
```

#### 1859. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25462-L25463` → after: `L25462-L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25462-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25462-L25463) · [Before (L25462-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25462-L25463)

```diff
-             St = xt.c.RotationAxisToRef(rt, Bt, tt._RotationAxisCache), St.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
-           } else St = xt.c.RotationAxisToRef(rt, Bt, tt._RotationAxisCache), this.rotationQuaternion.multiplyToRef(St, this.rotationQuaternion);
+             sZ = IZ.e.RotationAxisToRef(fZ, QZ, ZZ._RotationAxisCache), sZ.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
+           } else sZ = IZ.e.RotationAxisToRef(fZ, QZ, ZZ._RotationAxisCache), this.rotationQuaternion.multiplyToRef(sZ, this.rotationQuaternion);
```

#### 1860. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25467-L25470` → after: `L25467-L25470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25467-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25467-L25470) · [Before (L25467-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25467-L25470)

```diff
-           rt.normalize(), this.rotationQuaternion || (this.rotationQuaternion = xt.c.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.setAll(0));
-           const kt = xt.h.uF[0],
-             St = xt.h.uF[1],
-             Nt = xt.h.uF[2],
+           fZ.normalize(), this.rotationQuaternion || (this.rotationQuaternion = IZ.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.setAll(0));
+           const aZ = IZ.h.lH[0],
+             sZ = IZ.h.lH[1],
+             GZ = IZ.h.lH[2],
```

#### 1861. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25476` → after: `L25476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25476) · [Before (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25476)

```diff
-           return tt.subtractToRef(this.position, kt), xt.b.TranslationToRef(kt.x, kt.y, kt.z, Lt), xt.b.TranslationToRef(-kt.x, -kt.y, -kt.z, Yt), xt.b.RotationAxisToRef(rt, Bt, Dt), Yt.multiplyToRef(Dt, dt), dt.multiplyToRef(Lt, dt), dt.decompose(St, gt, Nt), this.position.addIn … [truncated]
+           return ZZ.subtractToRef(this.position, aZ), IZ.c.TranslationToRef(aZ.x, aZ.y, aZ.z, yZ), IZ.c.TranslationToRef(-aZ.x, -aZ.y, -aZ.z, rZ), IZ.c.RotationAxisToRef(fZ, QZ, NZ), rZ.multiplyToRef(NZ, gZ), gZ.multiplyToRef(yZ, gZ), gZ.decompose(sZ, pZ, GZ), this.position.addIn … [truncated]
```

#### 1862. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25489` → after: `L25489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25489) · [Before (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25489)

```diff
-           this.rotationQuaternion ? kt = this.rotationQuaternion : (kt = xt.h.Quaternion[1], xt.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, kt));
+           this.rotationQuaternion ? aZ = this.rotationQuaternion : (aZ = IZ.h.Quaternion[1], IZ.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, aZ));
```

#### 1863. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25491` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25491) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25491)

```diff
-           return xt.c.RotationYawPitchRollToRef(rt, tt, Bt, St), kt.multiplyInPlace(St), this.rotationQuaternion || kt.toEulerAnglesToRef(this.rotation), this
+           return IZ.e.RotationYawPitchRollToRef(fZ, ZZ, QZ, sZ), aZ.multiplyInPlace(sZ), this.rotationQuaternion || aZ.toEulerAnglesToRef(this.rotation), this
```

#### 1864. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25503` → after: `L25503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25503) · [Before (L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25503)

```diff
-           const kt = this.ert().getRenderId();
+           const aZ = this.WfZ().getRenderId();
```

#### 1865. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25505` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25505) · [Before (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25505)

```diff
-           Bt = Bt || this.ert().activeCamera, this._updateCache();
+           QZ = QZ || this.WfZ().activeCamera, this._updateCache();
```

#### 1866. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25517` → after: `L25517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25517) · [Before (L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25517)

```diff
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(xt.c.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.copyFromFloats(0, 0, 0))
+               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(IZ.e.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.copyFromFloats(0, 0, 0))
```

#### 1867. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25519` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25519) · [Before (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25519)

```diff
-           } else Lt = tt._TmpRotation, xt.c.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Lt);
+           } else yZ = ZZ._TmpRotation, IZ.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, yZ);
```

#### 1868. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25522` → after: `L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25522) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25522)

```diff
-             xt.b.ScalingToRef(gt.x, gt.y, gt.z, tt);
+             IZ.c.ScalingToRef(pZ.x, pZ.y, pZ.z, ZZ);
```

#### 1869. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25525` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25525) · [Before (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25525)

```diff
-           } else xt.b.ComposeToRef(gt, Lt, Yt, this._localMatrix);
+           } else IZ.c.ComposeToRef(pZ, yZ, rZ, this._localMatrix);
```

#### 1870. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25531-L25533` → after: `L25531-L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25531-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25531-L25533) · [Before (L25531-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25531-L25533)

```diff
-               } else xt.h.Matrix[7].Htt(Nt.getWorldMatrix());
-               const rt = xt.h.uF[5],
-                 Bt = xt.h.uF[6],
+               } else IZ.h.Matrix[7].MZZ(GZ.getWorldMatrix());
+               const fZ = IZ.h.lH[5],
+                 QZ = IZ.h.lH[6],
```

#### 1871. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25535` → after: `L25535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25535) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25535)

```diff
-               xt.h.Matrix[7].decompose(Bt, kt, rt), xt.b.ScalingToRef(Bt.x, Bt.y, Bt.z, xt.h.Matrix[7]), xt.h.Matrix[7].setTranslation(rt), tt.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(kt, rt), this._localMatrix.setTranslation(rt)), this._local … [truncated]
+               IZ.h.Matrix[7].decompose(QZ, aZ, fZ), IZ.c.ScalingToRef(QZ.x, QZ.y, QZ.z, IZ.h.Matrix[7]), IZ.h.Matrix[7].setTranslation(fZ), ZZ.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(aZ, fZ), this._localMatrix.setTranslation(fZ)), this._local … [truncated]
```

#### 1872. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25541` → after: `L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25541) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25541)

```diff
-           } else this._worldMatrix.Htt(this._localMatrix);
+           } else this._worldMatrix.MZZ(this._localMatrix);
```

#### 1873. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25544` → after: `L25544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25544) · [Before (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25544)

```diff
-               const rt = xt.h.uF[0];
+               const fZ = IZ.h.lH[0];
```

#### 1874. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25548-L25549` → after: `L25548-L25549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25548-L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25548-L25549) · [Before (L25548-L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25548-L25549)

```diff
-               const St = xt.h.uF[1];
-               xt.o.TransformCoordinatesToRef(kt, xt.h.Matrix[1], St), St.normalize();
+               const sZ = IZ.h.lH[1];
+               IZ.l.TransformCoordinatesToRef(aZ, IZ.h.Matrix[1], sZ), sZ.normalize();
```

#### 1875. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25553-L25557` → after: `L25553-L25557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25553-L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25553-L25557) · [Before (L25553-L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25553-L25557)

```diff
-               if (xt.c.RotationYawPitchRollToRef(Nt, Lt, 0, xt.h.Quaternion[0]), (this.billboardMode & tt.BILLBOARDMODE_ALL) !== tt.BILLBOARDMODE_ALL) {
-                 const rt = xt.h.uF[1];
-                 xt.h.Quaternion[0].toEulerAnglesToRef(rt), (this.billboardMode & tt.BILLBOARDMODE_X) !== tt.BILLBOARDMODE_X && (rt.x = 0), (this.billboardMode & tt.BILLBOARDMODE_Y) !== tt.BILLBOARDMODE_Y && (rt.y = 0), (this.billboardMode & tt.BILLBOARDMODE_Z) !== tt.BILLBOARDMOD … [truncated]
-               } else xt.b.FromQuaternionToRef(xt.h.Quaternion[0], xt.h.Matrix[0]);
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xt.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xt.h.uF[0])
+               if (IZ.e.RotationYawPitchRollToRef(GZ, yZ, 0, IZ.h.Quaternion[0]), (this.billboardMode & ZZ.BILLBOARDMODE_ALL) !== ZZ.BILLBOARDMODE_ALL) {
+                 const fZ = IZ.h.lH[1];
+                 IZ.h.Quaternion[0].toEulerAnglesToRef(fZ), (this.billboardMode & ZZ.BILLBOARDMODE_X) !== ZZ.BILLBOARDMODE_X && (fZ.x = 0), (this.billboardMode & ZZ.BILLBOARDMODE_Y) !== ZZ.BILLBOARDMODE_Y && (fZ.y = 0), (this.billboardMode & ZZ.BILLBOARDMODE_Z) !== ZZ.BILLBOARDMOD … [truncated]
+               } else IZ.c.FromQuaternionToRef(IZ.h.Quaternion[0], IZ.h.Matrix[0]);
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(IZ.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(IZ.h.lH[0])
```

#### 1876. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25559-L25561` → after: `L25559-L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25559-L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25559-L25561) · [Before (L25559-L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25559-L25561)

```diff
-               const rt = xt.h.uF[0];
-               this._worldMatrix.getTranslationToRef(rt), xt.h.Matrix[1].Htt(Bt.getViewMatrix());
-               const kt = this.ert().useRightHandedSystem;
+               const fZ = IZ.h.lH[0];
+               this._worldMatrix.getTranslationToRef(fZ), IZ.h.Matrix[1].MZZ(QZ.getViewMatrix());
+               const aZ = this.WfZ().useRightHandedSystem;
```

#### 1877. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25564-L25565` → after: `L25564-L25565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25564-L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25564-L25565) · [Before (L25564-L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25564-L25565)

```diff
-                 const rt = xt.h.uF[1];
-                 xt.h.Quaternion[0].toEulerAnglesToRef(rt), (this.billboardMode & tt.BILLBOARDMODE_X) !== tt.BILLBOARDMODE_X && (rt.x = 0), (this.billboardMode & tt.BILLBOARDMODE_Y) !== tt.BILLBOARDMODE_Y && (rt.y = 0), (this.billboardMode & tt.BILLBOARDMODE_Z) !== tt.BILLBOARDMOD … [truncated]
+                 const fZ = IZ.h.lH[1];
+                 IZ.h.Quaternion[0].toEulerAnglesToRef(fZ), (this.billboardMode & ZZ.BILLBOARDMODE_X) !== ZZ.BILLBOARDMODE_X && (fZ.x = 0), (this.billboardMode & ZZ.BILLBOARDMODE_Y) !== ZZ.BILLBOARDMODE_Y && (fZ.y = 0), (this.billboardMode & ZZ.BILLBOARDMODE_Z) !== ZZ.BILLBOARDMOD … [truncated]
```

#### 1878. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25567-L25568` → after: `L25567-L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25567-L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25567-L25568) · [Before (L25567-L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25567-L25568)

```diff
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xt.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xt.h.uF[0])
-             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Nt && Nt._nonUniformScaling ? this._updateNonUniformScalingState(Nt._nonUniformScaling) : this._up … [truncated]
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(IZ.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(IZ.h.lH[0])
+             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : GZ && GZ._nonUniformScaling ? this._updateNonUniformScalingState(GZ._nonUniformScaling) : this._up … [truncated]
```

#### 1879. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25581` → after: `L25581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25581) · [Before (L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25581)

```diff
-                 tt.decompose(Bt.tn, rt, Bt.position), Bt.rotationQuaternion ? Bt.rotationQuaternion.Htt(rt) : rt.toEulerAnglesToRef(Bt.rotation)
+                 ZZ.decompose(QZ.qC, fZ, QZ.position), QZ.rotationQuaternion ? QZ.rotationQuaternion.MZZ(fZ) : fZ.toEulerAnglesToRef(QZ.rotation)
```

#### 1880. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25585` → after: `L25585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25585) · [Before (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25585)

```diff
-           this.tn.copyFromFloats(1, 1, 1), this.position.copyFromFloats(0, 0, 0), this.rotation.copyFromFloats(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = xt.c.Identity()), this._worldMatrix = xt.b.Identity()
+           this.qC.copyFromFloats(1, 1, 1), this.position.copyFromFloats(0, 0, 0), this.rotation.copyFromFloats(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = IZ.e.Identity()), this._worldMatrix = IZ.c.Identity()
```

#### 1881. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25596` → after: `L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25596) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25596)

```diff
-           return tt || (tt = this.ert().activeCamera), xt.o.TransformCoordinates(this.getAbsolutePosition(), tt.getViewMatrix())
+           return ZZ || (ZZ = this.WfZ().activeCamera), IZ.l.TransformCoordinates(this.getAbsolutePosition(), ZZ.getViewMatrix())
```

#### 1882. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25600` → after: `L25600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25600) · [Before (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25600)

```diff
-           return tt || (tt = this.ert().activeCamera), this.getAbsolutePosition().subtract(tt.globalPosition).length()
+           return ZZ || (ZZ = this.WfZ().activeCamera), this.getAbsolutePosition().subtract(ZZ.globalPosition).length()
```

#### 1883. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25603` → after: `L25603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25603) · [Before (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25603)

```diff
-           const St = Dt.c.Clone((() => new tt(rt, this.ert())), this);
+           const sZ = NZ.b.Clone((() => new ZZ(fZ, this.WfZ())), this);
```

#### 1884. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25614-L25615` → after: `L25614-L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25614-L25615) · [Before (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25614-L25615)

```diff
-           const rt = Dt.c.Serialize(this, tt);
-           return rt.type = this.getClassName(), rt.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(rt), rt.localMatrix = this.getPivotMatrix().ort(), rt.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (rt.freezeWorldMatrix = !0), Dt.c.AppendSeri … [truncated]
+           const fZ = NZ.b.Serialize(this, ZZ);
+           return fZ.type = this.getClassName(), fZ.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(fZ), fZ.localMatrix = this.getPivotMatrix().AfZ(), fZ.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (fZ.freezeWorldMatrix = !0), NZ.b.AppendSeri … [truncated]
```

#### 1885. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25623` → after: `L25623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25623) · [Before (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25623)

```diff
-           if (this.ert().stopAnimation(this), this.ert().removeTransformNode(this), this._parentContainer) {
+           if (this.WfZ().stopAnimation(this), this.WfZ().removeTransformNode(this), this._parentContainer) {
```

#### 1886. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25645` → after: `L25645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25645) · [Before (L25645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25645)

```diff
-           return this.tn.scaleInPlace(Yt), rt && (this.rotationQuaternion && St ? this.rotationQuaternion.Htt(St) : this.rotation && kt && this.rotation.Htt(kt)), this
+           return this.qC.scaleInPlace(rZ), fZ && (this.rotationQuaternion && sZ ? this.rotationQuaternion.MZZ(sZ) : this.rotation && aZ && this.rotation.MZZ(aZ)), this
```

#### 1887. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25652` → after: `L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25652) · [Before (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25652)

```diff
-         rt = [(0, Yt.C)("position")], Bt = [(0, Yt.C)("rotation")], kt = [(0, Yt.w)("rotationQuaternion")], St = [(0, Yt.C)("tn")], Nt = [(0, Yt.G)("billboardMode")], gt = [(0, Yt.G)()], Ut = [(0, Yt.G)("infiniteDistance")], Mt = [(0, Yt.G)()], it = [(0, Yt.G)()], (0, Lt.g)(null, … [truncated]
+         fZ = [(0, rZ.A)("position")], QZ = [(0, rZ.A)("rotation")], aZ = [(0, rZ.x)("rotationQuaternion")], sZ = [(0, rZ.A)("qC")], GZ = [(0, rZ.B)("billboardMode")], pZ = [(0, rZ.B)()], KZ = [(0, rZ.B)("infiniteDistance")], vZ = [(0, rZ.B)()], uZ = [(0, rZ.B)()], (0, yZ.h)(null, … [truncated]
```

#### 1888. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25665` → after: `L25665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25665) · [Before (L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25665)

```diff
-         }, ft, Kt), (0, Lt.g)(null, null, Bt, {
+         }, zZ, hZ), (0, yZ.h)(null, null, QZ, {
```

#### 1889. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25678` → after: `L25678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25678) · [Before (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25678)

```diff
-         }, Zt, Xt), (0, Lt.g)(null, null, kt, {
+         }, oZ, nZ), (0, yZ.h)(null, null, aZ, {
```

#### 1890. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25691` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25691) · [Before (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25691)

```diff
-         }, Qt, wt), (0, Lt.g)(null, null, St, {
+         }, JZ, cZ), (0, yZ.h)(null, null, sZ, {
```

#### 1891. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25704` → after: `L25704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25704) · [Before (L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25704)

```diff
-         }, ht, Ot), (0, Lt.g)(null, null, Nt, {
+         }, bZ, AZ), (0, yZ.h)(null, null, GZ, {
```

#### 1892. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25717` → after: `L25717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25717) · [Before (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25717)

```diff
-         }, jt, Pt), (0, Lt.g)(null, null, gt, {
+         }, WZ, SZ), (0, yZ.h)(null, null, pZ, {
```

#### 1893. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25730` → after: `L25730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25730) · [Before (L25730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25730)

```diff
-         }, ct, bt), (0, Lt.g)(null, null, Ut, {
+         }, LZ, eZ), (0, yZ.h)(null, null, KZ, {
```

#### 1894. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25743` → after: `L25743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25743) · [Before (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25743)

```diff
-         }, mt, yt), (0, Lt.g)(null, null, Mt, {
+         }, MZ, XZ), (0, yZ.h)(null, null, vZ, {
```

#### 1895. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25756` → after: `L25756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25756) · [Before (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25756)

```diff
-         }, Ft, pt), (0, Lt.g)(null, null, it, {
+         }, dZ, EZ), (0, yZ.h)(null, null, uZ, {
```

#### 1896. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25775` → after: `L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25775) · [Before (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25775)

```diff
-       })(), tt.BILLBOARDMODE_NONE = 0, tt.BILLBOARDMODE_X = 1, tt.BILLBOARDMODE_Y = 2, tt.BILLBOARDMODE_Z = 4, tt.BILLBOARDMODE_ALL = 7, tt.BILLBOARDMODE_USE_POSITION = 128, tt.BillboardUseParentOrientation = !1, tt._TmpRotation = xt.c.Zero(), tt._TmpScaling = xt.o.Zero(), tt._Tm … [truncated]
+       })(), ZZ.BILLBOARDMODE_NONE = 0, ZZ.BILLBOARDMODE_X = 1, ZZ.BILLBOARDMODE_Y = 2, ZZ.BILLBOARDMODE_Z = 4, ZZ.BILLBOARDMODE_ALL = 7, ZZ.BILLBOARDMODE_USE_POSITION = 128, ZZ.BillboardUseParentOrientation = !1, ZZ._TmpRotation = IZ.e.Zero(), ZZ._TmpScaling = IZ.l.Zero(), ZZ._Tm … [truncated]
```

#### 1897. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25777` → after: `L25777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25777) · [Before (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25777)

```diff
-     (kt = Mt.prototype).UBt ?? (kt.UBt = (0, Ut.i)("TransformNode", "UBt")), (St = Mt.prototype).applyImpulse ?? (St.applyImpulse = (0, Ut.i)("TransformNode", "applyImpulse")), (Nt = Mt.prototype).applyAngularImpulse ?? (Nt.applyAngularImpulse = (0, Ut.i)("TransformNode", "applyA … [truncated]
+     (aZ = vZ.prototype).TfZ ?? (aZ.TfZ = (0, KZ.g)("TransformNode", "TfZ")), (sZ = vZ.prototype).applyImpulse ?? (sZ.applyImpulse = (0, KZ.g)("TransformNode", "applyImpulse")), (GZ = vZ.prototype).applyAngularImpulse ?? (GZ.applyAngularImpulse = (0, KZ.g)("TransformNode", "applyA … [truncated]
```

#### 1898. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25779` → after: `L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25779) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25779)

```diff
-   43511: (tt, rt, Bt) => {
+   43986: (ZZ, fZ, QZ) => {
```

#### 1899. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25790` → after: `L25790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25790) · [Before (L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25790)

```diff
-       e: () => kt,
+       c: () => aZ,
```

#### 1900. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25792` → after: `L25792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25792) · [Before (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25792)

```diff
-       i: () => gt
+       k: () => pZ
```

#### 1901. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25817` → after: `L25817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25817) · [Before (L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25817)

```diff
-   43835: (tt, rt, Bt) => {
+   44335: (ZZ, fZ, QZ) => {
```

#### 1902. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25870-L25871` → after: `L25870-L25871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25870-L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25870-L25871) · [Before (L25870-L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25870-L25871)

```diff
-       c: () => St,
-       d: () => Yt,
+       b: () => sZ,
+       f: () => rZ,
```

#### 1903. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25873` → after: `L25873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25873) · [Before (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25873)

```diff
-       j: () => gt
+       k: () => pZ
```

#### 1904. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25876` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25876) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25876)

```diff
-   43551: (tt, rt, Bt) => {
+   44030: (ZZ, fZ, QZ) => {
```

#### 1905. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25878-L25879` → after: `L25878-L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25878-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25878-L25879) · [Before (L25878-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25878-L25879)

```diff
-       c: () => Yt,
-       g: () => Dt
+       d: () => rZ,
+       f: () => NZ
```

#### 1906. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25897` → after: `L25897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25897) · [Before (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25897)

```diff
-       return "function" === typeof tt ? tt : tt?.constructor
+       return "function" === typeof ZZ ? ZZ : ZZ?.constructor
```

#### 1907. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25901` → after: `L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25901) · [Before (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25901)

```diff
-       if (!tt) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(gt)}) polyfill must run before decorated classes are evaluated.`);
+       if (!ZZ) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(pZ)}) polyfill must run before decorated classes are evaluated.`);
```

#### 1908. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25922` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25922) · [Before (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25922)

```diff
-   43548: (tt, rt, Bt) => {
+   44024: (ZZ, fZ, QZ) => {
```

#### 1909. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25924-L25925` → after: `L25924-L25925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25924-L25925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25924-L25925) · [Before (L25924-L25925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25924-L25925)

```diff
-       C: () => dt,
-       G: () => gt,
+       A: () => gZ,
+       B: () => pZ,
```

#### 1910. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25927-L25928` → after: `L25927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25927) · [Before (L25927-L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25927-L25928)

```diff
-       g: () => Wt,
-       i: () => nt,
+       h: () => qZ,
```

#### 1911. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25930-L25934` → after: `L25929-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25929-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25929-L25934) · [Before (L25930-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25930-L25934)

```diff
-       n: () => Ut,
-       r: () => Dt,
-       s: () => xt,
-       w: () => Mt,
-       z: () => Lt
+       l: () => rZ,
+       o: () => KZ,
+       p: () => NZ,
+       t: () => IZ,
+       x: () => vZ,
+       y: () => yZ
```

#### 1912. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25936` → after: `L25936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25936) · [Before (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25936)

```diff
-     var kt = Bt(43551);
+     var aZ = QZ(44030);
```

#### 1913. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25942` → after: `L25942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25942) · [Before (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L25942)

```diff
-           gt = (0, kt.c)(St.metadata);
+           pZ = (0, aZ.d)(sZ.metadata);
```

#### 1914. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26031` → after: `L26031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26031) · [Before (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26031)

```diff
-   43558: (tt, rt, Bt) => {
+   44045: (ZZ, fZ, QZ) => {
```

#### 1915. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26033` → after: `L26033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26033) · [Before (L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26033)

```diff
-       c: () => Dt
+       b: () => NZ
```

#### 1916. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26035-L26039` → after: `L26035-L26039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26035-L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26035-L26039) · [Before (L26035-L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26035-L26039)

```diff
-     var kt = Bt(43417),
-       St = Bt(43564),
-       Nt = Bt(43572),
-       gt = Bt(43504),
-       Lt = Bt(43551);
+     var aZ = QZ(43862),
+       sZ = QZ(44049),
+       GZ = QZ(44058),
+       pZ = QZ(43968),
+       yZ = QZ(44030);
```

#### 1917. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26043-L26044` → after: `L26043-L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26043-L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26043-L26044) · [Before (L26043-L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26043-L26044)

```diff
-       St.d && St.d.HasTags(rt) && St.d.AddTagsTo(Nt, St.d.GetTags(rt, !0));
-       const gt = (0, Lt.g)(Nt),
+       sZ.c && sZ.c.HasTags(fZ) && sZ.c.AddTagsTo(GZ, sZ.c.GetTags(fZ, !0));
+       const pZ = (0, yZ.f)(GZ),
```

#### 1918. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26058` → after: `L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26058) · [Before (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26058)

```diff
-             kt.cloneTexturesOnlyOnce && Yt[Lt.uniqueId] ? Nt[St] = Yt[Lt.uniqueId] : (Nt[St] = Bt || Lt.isRenderTarget ? Lt : Lt.clone(), Yt[Lt.uniqueId] = Nt[St]);
+             aZ.cloneTexturesOnlyOnce && rZ[yZ.uniqueId] ? GZ[sZ] = rZ[yZ.uniqueId] : (GZ[sZ] = QZ || yZ.isRenderTarget ? yZ : yZ.clone(), rZ[yZ.uniqueId] = GZ[sZ]);
```

#### 1919. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26069` → after: `L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26069) · [Before (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26069)

```diff
-             Nt[St] = Bt ? Lt : Lt.clone()
+             GZ[sZ] = QZ ? yZ : yZ.clone()
```

#### 1920. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26085-L26086` → after: `L26085-L26086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26085-L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26085-L26086) · [Before (L26085-L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26085-L26086)

```diff
-         rt || (rt = {}), St.d && (rt.tags = St.d.GetTags(tt));
-         const Bt = (0, Lt.g)(tt);
+         fZ || (fZ = {}), sZ.c && (fZ.tags = sZ.c.GetTags(ZZ));
+         const QZ = (0, yZ.f)(ZZ);
```

#### 1921. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26109` → after: `L26109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26109) · [Before (L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26109)

```diff
-               rt[Nt] = Lt.ort();
+               fZ[GZ] = yZ.AfZ();
```

#### 1922. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26120` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26120) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26120)

```diff
-         const St = (0, Lt.g)(rt);
+         const sZ = (0, yZ.f)(fZ);
```

#### 1923. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26141` → after: `L26141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26141) · [Before (L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26141)

```diff
-                 tt[Lt] = gt.k.FromArray(dt);
+                 ZZ[yZ] = pZ.j.FromArray(gZ);
```

#### 1924. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26144` → after: `L26144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26144) · [Before (L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26144)

```diff
-                 tt[Lt] = gt.o.FromArray(dt);
+                 ZZ[yZ] = pZ.l.FromArray(gZ);
```

#### 1925. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26153` → after: `L26153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26153) · [Before (L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26153)

```diff
-                 tt[Lt] = Nt.d.FromArray(dt);
+                 ZZ[yZ] = GZ.f.FromArray(gZ);
```

#### 1926. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26159` → after: `L26159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26159) · [Before (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26159)

```diff
-                 tt[Lt] = gt.c.FromArray(dt);
+                 ZZ[yZ] = pZ.e.FromArray(gZ);
```

#### 1927. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26165` → after: `L26165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26165) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26165)

```diff
-                 tt[Lt] = gt.b.FromArray(dt);
+                 ZZ[yZ] = pZ.c.FromArray(gZ);
```

#### 1928. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26168` → after: `L26168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26168) · [Before (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26168)

```diff
-                 tt[Lt] = gt.p.FromArray(dt)
+                 ZZ[yZ] = pZ.o.FromArray(gZ)
```

#### 1929. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26176` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26176) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26176)

```diff
-         return St.d && St.d.AddTagsTo(Nt, rt.tags), Dt.ParseProperties(rt, Nt, Bt, kt), Nt
+         return sZ.c && sZ.c.AddTagsTo(GZ, fZ.tags), NZ.ParseProperties(fZ, GZ, QZ, aZ), GZ
```

#### 1930. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26186` → after: `L26186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26186) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26186)

```diff
-       throw (0, kt.m)("ImageProcessingConfiguration")
+       throw (0, aZ.i)("ImageProcessingConfiguration")
```

#### 1931. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26188` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26188) · [Before (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26188)

```diff
-       throw (0, kt.m)("FresnelParameters")
+       throw (0, aZ.i)("FresnelParameters")
```

#### 1932. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26190` → after: `L26190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26190) · [Before (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26190)

```diff
-       throw (0, kt.m)("ColorCurves")
+       throw (0, aZ.i)("ColorCurves")
```

#### 1933. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26192` → after: `L26192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26192) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26192)

```diff
-       throw (0, kt.m)("Texture")
+       throw (0, aZ.i)("Texture")
```

#### 1934. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26195` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26195) · [Before (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26195)

```diff
-   43624: (tt, rt, Bt) => {
+   44109: (ZZ, fZ, QZ) => {
```

#### 1935. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26197` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26197) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26197)

```diff
-       e: () => Nt
+       b: () => GZ
```

#### 1936. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26199` → after: `L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26199) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26199)

```diff
-     var kt = Bt(43394);
+     var aZ = QZ(43838);
```

#### 1937. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26232` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26232) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26232)

```diff
-             kt.d.Warn(Yt.message)
+             aZ.b.Warn(rZ.message)
```

#### 1938. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26238` → after: `L26238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26238) · [Before (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26238)

```diff
-   43417: (tt, rt, Bt) => {
+   43862: (ZZ, fZ, QZ) => {
```

#### 1939. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26241-L26243` → after: `L26241-L26243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26241-L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26241-L26243) · [Before (L26241-L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26241-L26243)

```diff
-       h: () => dt,
-       i: () => Yt,
-       m: () => St
+       e: () => gZ,
+       g: () => rZ,
+       i: () => sZ
```

#### 1940. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26248` → after: `L26248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26248) · [Before (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26248)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !kt[tt]) return kt[tt] = !0, `${tt} needs to be imported before as it contains a side-effect required by your code.`
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !aZ[ZZ]) return aZ[ZZ] = !0, `${ZZ} needs to be imported before as it contains a side-effect required by your code.`
```

#### 1941. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26258-L26259` → after: `L26258-L26259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26258-L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26258-L26259) · [Before (L26258-L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26258-L26259)

```diff
-           const Bt = `${tt}.${rt}`;
-           Nt[Bt] || (Nt[Bt] = !0, console.warn(`[Babylon.js] ${Bt}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+           const QZ = `${ZZ}.${fZ}`;
+           GZ[QZ] || (GZ[QZ] = !0, console.warn(`[Babylon.js] ${QZ}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```

#### 1942. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26285` → after: `L26285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26285) · [Before (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26285)

```diff
-   43404: (tt, rt, Bt) => {
+   43852: (ZZ, fZ, QZ) => {
```

#### 1943. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26306` → after: `L26306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26306) · [Before (L26306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26306)

```diff
-       h: () => Nt,
+       f: () => GZ,
```

#### 1944. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26308` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26308) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26308)

```diff
-       m: () => kt
+       k: () => aZ
```

#### 1945. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26311` → after: `L26311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26311) · [Before (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26311)

```diff
-   43583: (tt, rt, Bt) => {
+   44076: (ZZ, fZ, QZ) => {
```

#### 1946. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26314-L26315` → after: `L26314-L26315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26314-L26315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26314-L26315) · [Before (L26314-L26315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26314-L26315)

```diff
-       d: () => St,
-       h: () => Nt
+       c: () => sZ,
+       d: () => GZ
```

#### 1947. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26334` → after: `L26334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26334) · [Before (L26334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26334)

```diff
-   43575: (tt, rt, Bt) => {
+   44064: (ZZ, fZ, QZ) => {
```

#### 1948. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26336-L26337` → after: `L26336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26336) · [Before (L26336-L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26336-L26337)

```diff
-       d: () => mt,
-       f: () => Zt,
+       e: () => MZ,
```

#### 1949. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26340-L26341` → after: `L26339-L26340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26339-L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26339-L26340) · [Before (L26340-L26341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26340-L26341)

```diff
-       j: () => wt,
-       l: () => ht,
+       k: () => AZ,
+       m: () => cZ,
```

#### 1950. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26343-L26344` → after: `L26342-L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26342-L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26342-L26344) · [Before (L26343-L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26343-L26344)

```diff
-       q: () => jt,
-       r: () => Xt
+       r: () => iZ,
+       u: () => WZ,
+       x: () => nZ
```

#### 1951. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26346-L26348` → after: `L26346-L26348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26346-L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26346-L26348) · [Before (L26346-L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26346-L26348)

```diff
-     var kt = Bt(43581),
-       St = Bt(43404),
-       Nt = Bt(43367);
+     var aZ = QZ(44068),
+       sZ = QZ(43852),
+       GZ = QZ(43819);
```

#### 1952. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26351-L26358` → after: `L26351-L26358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26351-L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26351-L26358) · [Before (L26351-L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26351-L26358)

```diff
-     var Lt = Bt(43583),
-       Yt = Bt(43591),
-       Dt = Bt(43372),
-       dt = Bt(43410),
-       xt = Bt(43421),
-       nt = Bt(43394),
-       Ut = Bt(43430),
-       Mt = Bt(43596);
+     var yZ = QZ(44076),
+       rZ = QZ(44082),
+       NZ = QZ(43821),
+       gZ = QZ(43860),
+       IZ = QZ(43868),
+       CZ = QZ(43838),
+       KZ = QZ(43875),
+       vZ = QZ(44086);
```

#### 1953. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26360` → after: `L26360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26360) · [Before (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26360)

```diff
-     class Wt extends Lt.h {
+     class qZ extends yZ.d {
```

#### 1954. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26362` → after: `L26362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26362) · [Before (L26362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26362)

```diff
-         super(tt, Lt.d.LoadFileError), this.name = "LoadFileError", Lt.b._setPrototypeOf(this, Wt.prototype), rt instanceof kt.e ? this.request = rt : this.file = rt
+         super(ZZ, yZ.c.LoadFileError), this.name = "LoadFileError", yZ.b._setPrototypeOf(this, qZ.prototype), fZ instanceof aZ.e ? this.request = fZ : this.file = fZ
```

#### 1955. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26365` → after: `L26365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26365) · [Before (L26365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26365)

```diff
-     class ft extends Lt.h {
+     class zZ extends yZ.d {
```

#### 1956. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26367` → after: `L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26367) · [Before (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26367)

```diff
-         super(tt, Lt.d.RequestFileError), this.request = rt, this.name = "RequestFileError", Lt.b._setPrototypeOf(this, ft.prototype)
+         super(ZZ, yZ.c.RequestFileError), this.request = fZ, this.name = "RequestFileError", yZ.b._setPrototypeOf(this, zZ.prototype)
```

#### 1957. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26370` → after: `L26370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26370) · [Before (L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26370)

```diff
-     class Kt extends Lt.h {
+     class hZ extends yZ.d {
```

#### 1958. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26372` → after: `L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26372) · [Before (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26372)

```diff
-         super(tt, Lt.d.ReadFileError), this.file = rt, this.name = "ReadFileError", Lt.b._setPrototypeOf(this, Kt.prototype)
+         super(ZZ, yZ.c.ReadFileError), this.file = fZ, this.name = "ReadFileError", yZ.b._setPrototypeOf(this, hZ.prototype)
```

#### 1959. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26404` → after: `L26404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26404) · [Before (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26404)

```diff
-           xt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Dt.c.LastCreatedEngine;
+           IZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : NZ.e.LastCreatedEngine;
```

#### 1960. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26410` → after: `L26410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26410) · [Before (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26410)

```diff
-             const rt = tt instanceof ArrayBuffer ? tt : (0, Mt.j)(tt);
+             const fZ = ZZ instanceof ArrayBuffer ? ZZ : (0, vZ.i)(ZZ);
```

#### 1961. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26427` → after: `L26427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26427) · [Before (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26427)

```diff
-             rt = tt instanceof ArrayBuffer ? tt : (0, Mt.j)(tt), Nt = URL.createObjectURL(new Blob([rt], {
+             fZ = ZZ instanceof ArrayBuffer ? ZZ : (0, vZ.i)(ZZ), GZ = URL.createObjectURL(new Blob([fZ], {
```

#### 1962. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26430` → after: `L26430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26430) · [Before (L26430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26430)

```diff
-           } else Nt = `data:${Lt};base64,` + (0, Yt.i)(tt);
+           } else GZ = `data:${yZ};base64,` + (0, rZ.i)(ZZ);
```

#### 1963. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26435` → after: `L26435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26435) · [Before (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26435)

```diff
-             Bt(`Error while trying to load image: ${0===kt.indexOf("http")||kt.length<=128?kt:kt.slice(0,128)+"..."}`, rt)
+             QZ(`Error while trying to load image: ${0===aZ.indexOf("http")||aZ.length<=128?aZ:aZ.slice(0,128)+"..."}`, fZ)
```

#### 1964. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26482-L26483` → after: `L26482-L26483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26482-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26482-L26483) · [Before (L26482-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26482-L26483)

```diff
-             const rt = new Error(`CSP violation of policy ${tt.effectiveDirective} ${tt.blockedURI}. Current policy is ${tt.originalPolicy}`);
-             Dt.c.UseFallbackTexture = !1, Ut(rt), nt && it.src && URL.revokeObjectURL(it.src), it.src = ""
+             const fZ = new Error(`CSP violation of policy ${ZZ.effectiveDirective} ${ZZ.blockedURI}. Current policy is ${ZZ.originalPolicy}`);
+             NZ.e.UseFallbackTexture = !1, KZ(fZ), CZ && uZ.src && URL.revokeObjectURL(uZ.src), uZ.src = ""
```

#### 1965. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26491` → after: `L26491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26491) · [Before (L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26491)

```diff
-             Kt || wt || !kt.e.IsCustomRequestAvailable ? it.src = Nt : Ot(Nt, ((tt, rt, Bt) => {
+             hZ || cZ || !aZ.e.IsCustomRequestAvailable ? uZ.src = GZ : AZ(GZ, ((ZZ, fZ, QZ) => {
```

#### 1966. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26493` → after: `L26493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26493) · [Before (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26493)

```diff
-                   type: !Lt && Bt ? Bt : Lt
+                   type: !yZ && QZ ? QZ : yZ
```

#### 1967. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26530` → after: `L26530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26530) · [Before (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26530)

```diff
-             onCompleteObservable: new Nt.c,
+             onCompleteObservable: new GZ.e,
```

#### 1968. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26534` → after: `L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26534) · [Before (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26534)

```diff
-           St(new Kt(`Unable to read ${tt.name}`, tt))
+           sZ(new hZ(`Unable to read ${ZZ.name}`, ZZ))
```

#### 1969. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26556` → after: `L26556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26556) · [Before (L26556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26556)

```diff
-             onCompleteObservable: new Nt.c,
+             onCompleteObservable: new GZ.e,
```

#### 1970. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26563` → after: `L26563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26563) · [Before (L26563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26563)

```diff
-             Yt ? Yt(void 0, Lt) : nt.d.Error(Lt.message || "Failed to parse the Data URL")
+             rZ ? rZ(void 0, yZ) : CZ.b.Error(yZ.message || "Failed to parse the Data URL")
```

#### 1971. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26565` → after: `L26565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26565) · [Before (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26565)

```diff
-           return Ut.b.SetImmediate((() => {
+           return KZ.c.SetImmediate((() => {
```

#### 1972. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26576` → after: `L26576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26576) · [Before (L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26576)

```diff
-         null !== gt && (gt ?? (gt = Dt.c.LastCreatedScene?.offlineProvider)), tt = Zt.CleanUrl(tt), tt = Zt.PreprocessUrl(tt);
+         null !== pZ && (pZ ?? (pZ = NZ.e.LastCreatedScene?.offlineProvider)), ZZ = oZ.CleanUrl(ZZ), ZZ = oZ.PreprocessUrl(ZZ);
```

#### 1973. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26580` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26580) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26580)

```diff
-             onCompleteObservable: new Nt.c,
+             onCompleteObservable: new GZ.e,
```

#### 1974. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26597` → after: `L26597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26597) · [Before (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26597)

```diff
-                 Yt && Nt ? Yt(new ft(rt, Nt)) : nt.d.Error(rt)
+                 rZ && GZ ? rZ(new zZ(fZ, GZ)) : CZ.b.Error(fZ)
```

#### 1975. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26608` → after: `L26608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26608) · [Before (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26608)

```diff
-                       if (tt && Nt.removeEventListener("readystatechange", tt), Nt.status >= 200 && Nt.status < 300 || 0 === Nt.status && (!(0, St.m)() || Pt())) {
+                       if (ZZ && GZ.removeEventListener("readystatechange", ZZ), GZ.status >= 200 && GZ.status < 300 || 0 === GZ.status && (!(0, sZ.k)() || SZ())) {
```

#### 1976. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26662` → after: `L26662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26662) · [Before (L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26662)

```diff
-       return (0, Yt.e)(tt.split(",")[1])
+       return (0, rZ.d)(ZZ.split(",")[1])
```

#### 1977. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26714` → after: `L26714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26714) · [Before (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26714)

```diff
-       st || (st = !0, pt(mt, yt, Zt, ct, Pt, Ot, wt, ht, jt, Xt), dt.b.loadFile = Ot, dt.b.loadImage = wt, xt.p.loadFile = Ot)
+       tZ || (tZ = !0, EZ(MZ, XZ, oZ, LZ, SZ, AZ, cZ, bZ, WZ, nZ), gZ.d.loadFile = AZ, gZ.d.loadImage = cZ, IZ.k.loadFile = AZ)
```

#### 1978. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26717` → after: `L26717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26717) · [Before (L26717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26717)

```diff
-   43555: (tt, rt, Bt) => {
+   44039: (ZZ, fZ, QZ) => {
```

#### 1979. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26721` → after: `L26721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26721) · [Before (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26721)

```diff
-         return ("x" === tt ? rt : 3 & rt | 8).toString(16)
+         return ("x" === ZZ ? fZ : 3 & fZ | 8).toString(16)
```

#### 1980. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L26725` → after: `L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L26725) · [Before (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L26725)

```diff
-       c: () => kt
+       e: () => aZ
```
