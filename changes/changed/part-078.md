# Changed — Bundle Modifications Report (Part 078 / 173)

- **Updated at**: `2026-12-04T02:09 JST`
- **Part**: `78 / 173` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 077](part-077.md) · [Part 079 →](part-079.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (868 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 363. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3522-L3523` → after: `L3522-L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3522-L3523) · [Before (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3522-L3523)

```diff
-             const gU = tU.uL();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, gU.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), gU.wipeCaches(), tU.VY(this), this._parentContainer) {
+             const TI = WI.iJ();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, TI.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), TI.wipeCaches(), WI.lG(this), this._parentContainer) {
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3528)

```diff
-               for (uU = 0; uU < tU.bJ.length; uU++) tU.bJ[uU].emitter === this && (tU.bJ[uU].dispose(), uU--);
+               for (RI = 0; RI < WI.uZ.length; RI++) WI.uZ[RI].emitter === this && (WI.uZ[RI].dispose(), RI--);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3533-L3534` → after: `L3533-L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3533-L3534) · [Before (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3533-L3534)

```diff
-             UU.facetNormals || (UU.facetNormals = []), UU.facetPositions || (UU.facetPositions = []), UU.facetPartitioning || (UU.facetPartitioning = new Array), UU.facetNb = this.WpU().length / 3 | 0, UU.partitioningSubdivisions = UU.partitioningSubdivisions ? UU.partitioningSub … [truncated]
-             for (let uU = 0; uU < UU.facetNb; uU++) UU.facetNormals[uU] = gU.p.Zero(), UU.facetPositions[uU] = gU.p.Zero();
+             II.facetNormals || (II.facetNormals = []), II.facetPositions || (II.facetPositions = []), II.facetPartitioning || (II.facetPartitioning = new Array), II.facetNb = this.ceI().length / 3 | 0, II.partitioningSubdivisions = II.partitioningSubdivisions ? II.partitioningSub … [truncated]
+             for (let RI = 0; RI < II.facetNb; RI++) II.facetNormals[RI] = TI.n.Zero(), II.facetPositions[RI] = TI.n.Zero();
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3540-L3543` → after: `L3540-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3540-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3540-L3543) · [Before (L3540-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3540-L3543)

```diff
-             const uU = this.getVerticesData(pU.n.PositionKind),
-               FU = this.WpU(),
-               tU = this.getVerticesData(pU.n.NormalKind)?.slice(),
-               aU = this.nD();
+             const RI = this.getVerticesData(eI.i.PositionKind),
+               sI = this.ceI(),
+               WI = this.getVerticesData(eI.i.NormalKind)?.slice(),
+               QI = this.kN();
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3558-L3559` → after: `L3558-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3558-L3559) · [Before (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3558-L3559)

```diff
-                 const uU = this.vY().activeCamera;
-                 UU.facetDepthSortFrom = uU ? uU.position : gU.p.Zero()
+                 const RI = this.rU().activeCamera;
+                 II.facetDepthSortFrom = RI ? RI.position : TI.n.Zero()
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3569)

```diff
-               UU.invertedMatrix = gU.e.Identity(), UU.facetDepthSortOrigin = gU.p.Zero()
+               II.invertedMatrix = TI.c.Identity(), II.facetDepthSortOrigin = TI.n.Zero()
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3571` → after: `L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3571) · [Before (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3571)

```diff
-             UU.bbSize.x = aU.maximum.x - aU.minimum.x > vU.d ? aU.maximum.x - aU.minimum.x : vU.d, UU.bbSize.y = aU.maximum.y - aU.minimum.y > vU.d ? aU.maximum.y - aU.minimum.y : vU.d, UU.bbSize.z = aU.maximum.z - aU.minimum.z > vU.d ? aU.maximum.z - aU.minimum.z : vU.d;
+             II.bbSize.x = QI.maximum.x - QI.minimum.x > bI.c ? QI.maximum.x - QI.minimum.x : bI.c, II.bbSize.y = QI.maximum.y - QI.minimum.y > bI.c ? QI.maximum.y - QI.minimum.y : bI.c, II.bbSize.z = QI.maximum.z - QI.minimum.z > bI.c ? QI.maximum.z - QI.minimum.z : bI.c;
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3573` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3573) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3573)

```diff
-             if (NU = NU > UU.bbSize.z ? NU : UU.bbSize.z, UU.subDiv.max = UU.partitioningSubdivisions, UU.subDiv.X = Math.floor(UU.subDiv.max * UU.bbSize.x / NU), UU.subDiv.Y = Math.floor(UU.subDiv.max * UU.bbSize.y / NU), UU.subDiv.Z = Math.floor(UU.subDiv.max * UU.bbSize.z / NU … [truncated]
+             if (MI = MI > II.bbSize.z ? MI : II.bbSize.z, II.subDiv.max = II.partitioningSubdivisions, II.subDiv.X = Math.floor(II.subDiv.max * II.bbSize.x / MI), II.subDiv.Y = Math.floor(II.subDiv.max * II.bbSize.y / MI), II.subDiv.Z = Math.floor(II.subDiv.max * II.bbSize.z / MI … [truncated]
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3597` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3597) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3597)

```diff
-             const uU = gU.p.Zero();
+             const RI = TI.n.Zero();
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3603` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3603) · [Before (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3603)

```diff
-             return gU.p.TransformCoordinatesToRef(FU, tU, uU), this
+             return TI.n.TransformCoordinatesToRef(sI, WI, RI), this
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3606` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3606) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3606)

```diff
-             const uU = gU.p.Zero();
+             const RI = TI.n.Zero();
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3611` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3611) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3611)

```diff
-             return gU.p.TransformNormalToRef(FU, this.getWorldMatrix(), uU), this
+             return TI.n.TransformNormalToRef(sI, this.getWorldMatrix(), RI), this
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3614)

```diff
-             const tU = this.nD(),
+             const WI = this.kN(),
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3625` → after: `L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3625) · [Before (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3625)

```diff
-               NU = gU.m.Matrix[5];
+               MI = TI.i.Matrix[5];
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3627-L3628` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3627-L3628) · [Before (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3627-L3628)

```diff
-             const dU = gU.m.tL[8];
-             gU.p.TransformCoordinatesFromFloatsToRef(UU, uU, FU, NU, dU);
+             const OI = TI.i.VJ[8];
+             TI.n.TransformCoordinatesFromFloatsToRef(II, RI, sI, MI, OI);
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3630)

```diff
-             return tU && gU.p.TransformCoordinatesFromFloatsToRef(tU.x, tU.y, tU.z, nU, tU), AU
+             return WI && TI.n.TransformCoordinatesFromFloatsToRef(WI.x, WI.y, WI.z, gI, WI), lI
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3655-L3656` → after: `L3655-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3655-L3656) · [Before (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3655-L3656)

```diff
-             const uU = this.getVerticesData(pU.n.PositionKind),
-               FU = this.WpU();
+             const RI = this.getVerticesData(eI.i.PositionKind),
+               sI = this.ceI();
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3658-L3660` → after: `L3658-L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3658-L3660) · [Before (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3658-L3660)

```diff
-             return tU = this.isVerticesDataPresent(pU.n.NormalKind) ? this.getVerticesData(pU.n.NormalKind) : [], nU.e.ComputeNormals(uU, FU, tU, {
-               useRightHandedSystem: this.vY().useRightHandedSystem
-             }), this.setVerticesData(pU.n.NormalKind, tU, UU), this
+             return WI = this.isVerticesDataPresent(eI.i.NormalKind) ? this.getVerticesData(eI.i.NormalKind) : [], gI.e.ComputeNormals(RI, sI, WI, {
+               useRightHandedSystem: this.rU().useRightHandedSystem
+             }), this.setVerticesData(eI.i.NormalKind, WI, II), this
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3663)

```diff
-             const UU = this.WpU();
+             const II = this.ceI();
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3667` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3667) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3667)

```diff
-             } = await FU.e(704).then((() => FU(57627)));
+             } = await sI.e(704).then((() => sI(57430)));
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3671-L3674` → after: `L3671-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3671-L3674) · [Before (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3671-L3674)

```diff
-             uU || (uU = iU.c.Y);
-             const FU = gU.m.tL[0],
-               tU = gU.m.tL[1];
-             return gU.p.CrossToRef(uU, UU, tU), gU.p.CrossToRef(UU, tU, FU), this.rotationQuaternion ? gU.h.RotationQuaternionFromAxisToRef(FU, UU, tU, this.rotationQuaternion) : gU.p.RotationFromAxisToRef(FU, UU, tU, this.rotation), this
+             RI || (RI = xI.b.Y);
+             const sI = TI.i.VJ[0],
+               WI = TI.i.VJ[1];
+             return TI.n.CrossToRef(RI, II, WI), TI.n.CrossToRef(II, WI, sI), this.rotationQuaternion ? TI.d.RotationQuaternionFromAxisToRef(sI, II, WI, this.rotationQuaternion) : TI.n.RotationFromAxisToRef(sI, II, WI, this.rotation), this
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3680` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3680) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3680)

```diff
-             throw (0, eU.i)("EdgesRenderer")
+             throw (0, XI.l)("EdgesRenderer")
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3683` → after: `L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3683) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3683)

```diff
-             throw (0, eU.i)("EdgesRenderer")
+             throw (0, XI.l)("EdgesRenderer")
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3686)

```diff
-             return this._scene.bJ.filter((UU => UU.emitter === this))
+             return this._scene.uZ.filter((II => II.emitter === this))
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3690` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3690) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3690)

```diff
-           uU = [GU.i.filter((function() {
+           RI = [HI.f.filter((function() {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3692` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3692) · [Before (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3692)

```diff
-           }))], (0, tU.j)(UU, null, uU, {
+           }))], (0, WI.k)(II, null, RI, {
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3713-L3714` → after: `L3713-L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3713-L3714) · [Before (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3713-L3714)

```diff
-       ZU || (ZU = !0, (0, hU.f)("BABYLON.AbstractMesh", SU))
-     }(KU = SU.prototype).createOrUpdateSubmeshesOctree ?? (KU.createOrUpdateSubmeshesOctree = (0, eU.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (xU = SU.prototype).getPhysicsImpostor ?? (xU.getPhysicsImpostor = (0, eU.g)("AbstractMesh", "getPhysicsImpostor")), (LU = SU … [truncated]
+       LI || (LI = !0, (0, vI.e)("BABYLON.AbstractMesh", ZI))
+     }(zI = ZI.prototype).createOrUpdateSubmeshesOctree ?? (zI.createOrUpdateSubmeshesOctree = (0, XI.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (JI = ZI.prototype).getPhysicsImpostor ?? (JI.getPhysicsImpostor = (0, XI.h)("AbstractMesh", "getPhysicsImpostor")), (qI = ZI … [truncated]
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3716` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3716) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3716)

```diff
-   44194: (UU, uU, FU) => {
+   44061: (II, RI, sI) => {
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3718` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3718) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3718)

```diff
-       b: () => bU
+       d: () => wI
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3720-L3733` → after: `L3720-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3720-L3733) · [Before (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3720-L3733)

```diff
-     var tU = FU(40401),
-       aU = FU(40516),
-       gU = FU(44188),
-       pU = FU(43903),
-       nU = FU(44068),
-       NU = FU(44199),
-       dU = FU(44078),
-       AU = FU(43859),
-       oU = FU(42047),
-       WU = FU(43797),
-       KU = FU(44086),
-       xU = FU(40425),
-       LU = FU(44207),
-       eU = FU(43825);
+     var WI = sI(40244),
+       QI = sI(40354),
+       TI = sI(44057),
+       eI = sI(43774),
+       gI = sI(43939),
+       MI = sI(44069),
+       OI = sI(43951),
+       lI = sI(43721),
+       AI = sI(41907),
+       cI = sI(43652),
+       zI = sI(43959),
+       JI = sI(40261),
+       qI = sI(44076),
+       XI = sI(43690);
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3739` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3739) · [Before (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3739)

```diff
-         this._boundingBias ? this._boundingBias.XM(UU) : this._boundingBias = UU.clone(), this._updateBoundingInfo(!0, null)
+         this._boundingBias ? this._boundingBias.VV(II) : this._boundingBias = II.clone(), this._updateBoundingInfo(!0, null)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3742)

```diff
-         const uU = new bU(bU.RandomId(), UU.vY());
+         const RI = new wI(wI.RandomId(), II.rU());
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3753-L3755` → after: `L3753-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3753-L3755) · [Before (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3753-L3755)

```diff
-           minimum: new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-           maximum: new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
-         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = uU || xU.e.LastCreatedScene, this._scene && (this.id = UU, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
+           minimum: new WI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new WI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = RI || JI.e.LastCreatedScene, this._scene && (this.id = II, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3789` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3789) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3789)

```diff
-         const aU = new pU.n(this._engine, uU, UU, {
+         const QI = new eI.i(this._engine, RI, II, {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3807` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3807) · [Before (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3807)

```diff
-         if (aU === pU.n.PositionKind) {
+         if (QI === eI.i.PositionKind) {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3809-L3810` → after: `L3809-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3809-L3810) · [Before (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3809-L3810)

```diff
-           const FU = this._extend && this._extend.minimum || new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-             aU = this._extend && this._extend.maximum || new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
+           const sI = this._extend && this._extend.minimum || new WI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+             QI = this._extend && this._extend.maximum || new WI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3826` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3826) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3826)

```diff
-         tU && (tU.update(uU), UU === pU.n.PositionKind && this._updateBoundingInfo(FU, uU), this._notifyUpdate(UU))
+         WI && (WI.update(RI), II === eI.i.PositionKind && this._updateBoundingInfo(sI, RI), this._notifyUpdate(II))
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3832-L3833` → after: `L3832-L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3832-L3833) · [Before (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3832-L3833)

```diff
-             uU.hasBoundingInfo ? uU.nD().reConstruct(this._extend.minimum, this._extend.maximum) : uU.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
-             const UU = uU.LJ;
+             RI.hasBoundingInfo ? RI.kN().reConstruct(this._extend.minimum, this._extend.maximum) : RI.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
+             const II = RI.HZ;
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3860` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3860) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3860)

```diff
-         tU && (0, eU.g)(tU, FU.getSize(), FU.type, FU.byteOffset, FU.byteStride, FU.normalized, this._totalVertices, uU[UU])
+         WI && (0, XI.d)(WI, sI.getSize(), sI.type, sI.byteOffset, sI.byteStride, sI.normalized, this._totalVertices, RI[II])
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3910` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3910) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3910)

```diff
-       WpU(UU, uU) {
+       ceI(II, RI) {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3940-L3941)

```diff
-           if (!UU && (UU = this.getVerticesData(pU.n.PositionKind), !UU)) return;
-           this._extend = (0, KU.f)(UU, 0, this._totalVertices, this.boundingBias, 3)
+           if (!II && (II = this.getVerticesData(eI.i.PositionKind), !II)) return;
+           this._extend = (0, zI.h)(II, 0, this._totalVertices, this.boundingBias, 3)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3947` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3947) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3947)

```diff
-           FU._buffer.getBuffer() || FU.create(), uU === pU.n.PositionKind && (this._extend || this._updateExtend(), UU.buildBoundingInfo(this._extend.minimum, this._extend.maximum), UU._createGlobalSubMesh(UU.isUnIndexed), UU._updateBoundingInfo())
+           sI._buffer.getBuffer() || sI.create(), RI === eI.i.PositionKind && (this._extend || this._updateExtend(), II.buildBoundingInfo(this._extend.minimum, this._extend.maximum), II._createGlobalSubMesh(II.isUnIndexed), II._updateBoundingInfo())
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3968` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3968) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3968)

```diff
-             UU.removePendingData(this), UU.uZ || oU.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${FU}`)
+             II.removePendingData(this), II.rC || AI.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${sI}`)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3973` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3973) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3973)

```diff
-         const UU = this.WpU(!1);
+         const II = this.ceI(!1);
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3981)

```diff
-         const uU = this.getVerticesData(pU.n.PositionKind, !1);
+         const RI = this.getVerticesData(eI.i.PositionKind, !1);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3984)

```diff
-           this.setVerticesData(pU.n.PositionKind, uU, !1)
+           this.setVerticesData(eI.i.PositionKind, RI, !1)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3986` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3986) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3986)

```diff
-         const FU = this.getVerticesData(pU.n.NormalKind, !1);
+         const sI = this.getVerticesData(eI.i.NormalKind, !1);
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3989)

```diff
-           this.setVerticesData(pU.n.NormalKind, FU, !1)
+           this.setVerticesData(eI.i.NormalKind, sI, !1)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3997` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3997) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3997)

```diff
-         const UU = this.getVerticesData(pU.n.PositionKind);
+         const II = this.getVerticesData(eI.i.PositionKind);
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L3999` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L3999) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L3999)

```diff
-         for (let uU = 3 * this._positionsCache.length, FU = this._positionsCache.length; uU < UU.length; uU += 3, ++FU) this._positionsCache[FU] = tU.p.FromArray(UU, uU);
+         for (let RI = 3 * this._positionsCache.length, sI = this._positionsCache.length; RI < II.length; RI += 3, ++sI) this._positionsCache[sI] = WI.n.FromArray(II, RI);
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4030)

```diff
-           FU = this.WpU(void 0, !0);
+           sI = this.ceI(void 0, !0);
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4051-L4052` → after: `L4051-L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4051-L4052) · [Before (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4051-L4052)

```diff
-           const KU = (0, eU.x)(FU, nU, NU, dU, AU, WU, !0),
-             xU = new pU.n(this._engine, KU, tU, {
+           const zI = (0, XI.p)(sI, gI, MI, OI, lI, cI, !0),
+             JI = new eI.i(this._engine, zI, WI, {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4070` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4070) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4070)

```diff
-         return UU.id = this.id, UU.uniqueId = this.uniqueId, UU.updatable = this._updatable, WU.d && WU.d.HasTags(this) && (UU.tags = WU.d.GetTags(this)), UU
+         return II.id = this.id, II.uniqueId = this.uniqueId, II.updatable = this._updatable, cI.b && cI.b.HasTags(this) && (II.tags = cI.b.GetTags(this)), II
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4073` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4073) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4073)

```diff
-         return Array.isArray(UU) ? UU : Array.prototype.slice.call(UU)
+         return Array.isArray(II) ? II : Array.prototype.slice.call(II)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4081` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4081) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4081)

```diff
-         return this.isVerticesDataPresent(pU.n.PositionKind) && (UU.positions = this._toNumberArray(this.getVerticesData(pU.n.PositionKind)), this.isVertexBufferUpdatable(pU.n.PositionKind) && (UU.positionsUpdatable = !0)), this.isVerticesDataPresent(pU.n.NormalKind) && (UU.norma … [truncated]
+         return this.isVerticesDataPresent(eI.i.PositionKind) && (II.positions = this._toNumberArray(this.getVerticesData(eI.i.PositionKind)), this.isVertexBufferUpdatable(eI.i.PositionKind) && (II.positionsUpdatable = !0)), this.isVerticesDataPresent(eI.i.NormalKind) && (II.norma … [truncated]
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4088` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4088) · [Before (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4088)

```diff
-         return AU.i.RandomId()
+         return lI.j.RandomId()
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4096` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4096) · [Before (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4096)

```diff
-         const FU = uU.vY(),
+         const sI = RI.rU(),
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4106` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4106) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4106)

```diff
-             uU.setVerticesData(pU.n.PositionKind, tU, !1)
+             RI.setVerticesData(eI.i.PositionKind, WI, !1)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4110` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4110) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4110)

```diff
-             uU.setVerticesData(pU.n.NormalKind, tU, !1)
+             RI.setVerticesData(eI.i.NormalKind, WI, !1)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4114` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4114) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4114)

```diff
-             uU.setVerticesData(pU.n.TangentKind, tU, !1)
+             RI.setVerticesData(eI.i.TangentKind, WI, !1)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4118` → after: `L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4118) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4118)

```diff
-             if (LU.d)
+             if (qI.e)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4120` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4120) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4120)

```diff
-             uU.setVerticesData(pU.n.UVKind, tU, !1)
+             RI.setVerticesData(eI.i.UVKind, WI, !1)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4124` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4124) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4124)

```diff
-             if (LU.d)
+             if (qI.e)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4126` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4126) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4126)

```diff
-             uU.setVerticesData(pU.n.UV2Kind, tU, !1)
+             RI.setVerticesData(eI.i.UV2Kind, WI, !1)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4130` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4130) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4130)

```diff
-             if (LU.d)
+             if (qI.e)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4132` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4132) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4132)

```diff
-             uU.setVerticesData(pU.n.UV3Kind, tU, !1)
+             RI.setVerticesData(eI.i.UV3Kind, WI, !1)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4136` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4136) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4136)

```diff
-             if (LU.d)
+             if (qI.e)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4138` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4138) · [Before (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4138)

```diff
-             uU.setVerticesData(pU.n.UV4Kind, tU, !1)
+             RI.setVerticesData(eI.i.UV4Kind, WI, !1)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4142` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4142) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4142)

```diff
-             if (LU.d)
+             if (qI.e)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4144` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4144) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4144)

```diff
-             uU.setVerticesData(pU.n.UV5Kind, tU, !1)
+             RI.setVerticesData(eI.i.UV5Kind, WI, !1)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4148` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4148) · [Before (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4148)

```diff
-             if (LU.d)
+             if (qI.e)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4150` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4150) · [Before (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4150)

```diff
-             uU.setVerticesData(pU.n.UV6Kind, tU, !1)
+             RI.setVerticesData(eI.i.UV6Kind, WI, !1)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4154` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4154) · [Before (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4154)

```diff
-             uU.setVerticesData(pU.n.ColorKind, tU, !1, FU.colorsAttrDesc.stride)
+             RI.setVerticesData(eI.i.ColorKind, WI, !1, sI.colorsAttrDesc.stride)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4163` → after: `L4163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4163) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4163)

```diff
-             uU.setVerticesData(pU.n.MatricesIndicesKind, aU, !1)
+             RI.setVerticesData(eI.i.MatricesIndicesKind, QI, !1)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4172` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4172) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4172)

```diff
-             uU.setVerticesData(pU.n.MatricesIndicesExtraKind, aU, !1)
+             RI.setVerticesData(eI.i.MatricesIndicesExtraKind, QI, !1)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4176` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4176) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4176)

```diff
-             uU.setVerticesData(pU.n.MatricesWeightsKind, tU, !1)
+             RI.setVerticesData(eI.i.MatricesWeightsKind, WI, !1)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4184` → after: `L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4184) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4184)

```diff
-             uU.LJ = [];
+             RI.HZ = [];
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4191) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4191)

```diff
-               nU.e.AddToMesh(FU, aU, gU, pU, NU, uU)
+               gI.b.AddToMesh(sI, QI, TI, eI, MI, RI)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4195-L4196` → after: `L4195-L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4195-L4196) · [Before (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4195-L4196)

```diff
-           if (uU.setVerticesData(pU.n.PositionKind, UU.positions, UU.positions._updatable || UU.positionsUpdatable), uU.setVerticesData(pU.n.NormalKind, UU.normals, UU.normals._updatable || UU.normalsUpdatable), UU.tangents && uU.setVerticesData(pU.n.TangentKind, UU.tangents, UU. … [truncated]
-             if (UU.matricesIndices._isExpanded || UU.matricesIndicesExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExpanded, uU.setVerticesData(pU.n.MatricesIndicesKind, UU.matricesIndices, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable);
+           if (RI.setVerticesData(eI.i.PositionKind, II.positions, II.positions._updatable || II.positionsUpdatable), RI.setVerticesData(eI.i.NormalKind, II.normals, II.normals._updatable || II.normalsUpdatable), II.tangents && RI.setVerticesData(eI.i.TangentKind, II.tangents, II. … [truncated]
+             if (II.matricesIndices._isExpanded || II.matricesIndicesExpanded) delete II.matricesIndices._isExpanded, delete II.matricesIndicesExpanded, RI.setVerticesData(eI.i.MatricesIndicesKind, II.matricesIndices, II.matricesIndices._updatable || II.matricesIndicesUpdatable);
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4203` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4203) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4203)

```diff
-               uU.setVerticesData(pU.n.MatricesIndicesKind, FU, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable)
+               RI.setVerticesData(eI.i.MatricesIndicesKind, sI, II.matricesIndices._updatable || II.matricesIndicesUpdatable)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4205` → after: `L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4205) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4205)

```diff
-             if (UU.matricesIndicesExtraExpanded || UU.matricesIndicesExtra._isExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExtraExpanded, uU.setVerticesData(pU.n.MatricesIndicesExtraKind, UU.matricesIndicesExtra, UU.matricesIndicesExtra._updatable ||  … [truncated]
+             if (II.matricesIndicesExtraExpanded || II.matricesIndicesExtra._isExpanded) delete II.matricesIndices._isExpanded, delete II.matricesIndicesExtraExpanded, RI.setVerticesData(eI.i.MatricesIndicesExtraKind, II.matricesIndicesExtra, II.matricesIndicesExtra._updatable ||  … [truncated]
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4212-L4213` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4212-L4213) · [Before (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4212-L4213)

```diff
-               uU.setVerticesData(pU.n.MatricesIndicesExtraKind, FU, UU.matricesIndicesExtra._updatable || UU.matricesIndicesExtraUpdatable)
-             } UU.matricesWeights && (bU._CleanMatricesWeights(UU, uU), uU.setVerticesData(pU.n.MatricesWeightsKind, UU.matricesWeights, UU.matricesWeights._updatable)), UU.matricesWeightsExtra && uU.setVerticesData(pU.n.MatricesWeightsExtraKind, UU.matricesWeightsExtra, UU.matric … [truncated]
+               RI.setVerticesData(eI.i.MatricesIndicesExtraKind, sI, II.matricesIndicesExtra._updatable || II.matricesIndicesExtraUpdatable)
+             } II.matricesWeights && (wI._CleanMatricesWeights(II, RI), RI.setVerticesData(eI.i.MatricesWeightsKind, II.matricesWeights, II.matricesWeights._updatable)), II.matricesWeightsExtra && RI.setVerticesData(eI.i.MatricesWeightsExtraKind, II.matricesWeightsExtra, II.matric … [truncated]
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4215-L4219` → after: `L4215-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4215-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4215-L4219) · [Before (L4215-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4215-L4219)

```diff
-         if (UU.LJ) {
-           uU.LJ = [];
-           for (let FU = 0; FU < UU.LJ.length; FU++) {
-             const tU = UU.LJ[FU];
-             nU.e.AddToMesh(tU.materialIndex, tU.verticesStart, tU.verticesCount, tU.indexStart, tU.indexCount, uU)
+         if (II.HZ) {
+           RI.HZ = [];
+           for (let sI = 0; sI < II.HZ.length; sI++) {
+             const WI = II.HZ[sI];
+             gI.b.AddToMesh(WI.materialIndex, WI.verticesStart, WI.verticesCount, WI.indexStart, WI.indexCount, RI)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4226` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4226) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4226)

```diff
-         if (!NU.c.CleanBoneMatrixWeights) return;
+         if (!MI.b.CleanBoneMatrixWeights) return;
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4230` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4230) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4230)

```diff
-           const FU = uU.vY().getLastSkeletonById(UU.skeletonId);
+           const sI = RI.rU().getLastSkeletonById(II.skeletonId);
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4234-L4235` → after: `L4234-L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4234-L4235) · [Before (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4234-L4235)

```diff
-         const aU = uU.getVerticesData(pU.n.MatricesIndicesKind),
-           gU = uU.getVerticesData(pU.n.MatricesIndicesExtraKind),
+         const QI = RI.getVerticesData(eI.i.MatricesIndicesKind),
+           TI = RI.getVerticesData(eI.i.MatricesIndicesExtraKind),
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4259` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4259) · [Before (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4259)

```diff
-         uU.setVerticesData(pU.n.MatricesIndicesKind, aU), UU.matricesWeightsExtra && uU.setVerticesData(pU.n.MatricesIndicesExtraKind, gU)
+         RI.setVerticesData(eI.i.MatricesIndicesKind, QI), II.matricesWeightsExtra && RI.setVerticesData(eI.i.MatricesIndicesExtraKind, TI)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4263` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4263) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4263)

```diff
-         return aU._loadedUniqueId = UU.uniqueId, WU.d && WU.d.AddTagsTo(aU, UU.tags), UU.delayLoadingFile ? (aU.delayLoadState = 4, aU.delayLoadingFile = FU + UU.delayLoadingFile, aU._boundingInfo = new dU.e(tU.p.FromArray(UU.boundingBoxMinimum), tU.p.FromArray(UU.boundingBoxMaxi … [truncated]
+         return QI._loadedUniqueId = II.uniqueId, cI.b && cI.b.AddTagsTo(QI, II.tags), II.delayLoadingFile ? (QI.delayLoadState = 4, QI.delayLoadingFile = sI + II.delayLoadingFile, QI._boundingInfo = new OI.e(WI.n.FromArray(II.boundingBoxMinimum), WI.n.FromArray(II.boundingBoxMaxi … [truncated]
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4267) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4267)

```diff
-   44247: (UU, uU, FU) => {
+   44112: (II, RI, sI) => {
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4269-L4270` → after: `L4269-L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4269-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4269-L4270) · [Before (L4269-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4269-L4270)

```diff
-       e: () => oU,
-       g: () => xU
+       c: () => AI,
+       f: () => JI
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4272-L4280` → after: `L4272-L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4272-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4272-L4280) · [Before (L4272-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4272-L4280)

```diff
-     var tU = FU(40401),
-       aU = FU(42047),
-       gU = FU(44211),
-       pU = FU(44183),
-       nU = FU(42042),
-       NU = FU(44219),
-       dU = FU(43903),
-       AU = FU(40440);
-     class oU extends gU.d {
+     var WI = sI(40244),
+       QI = sI(41907),
+       TI = sI(44083),
+       eI = sI(44045),
+       gI = sI(41901),
+       MI = sI(44092),
+       OI = sI(43774),
+       lI = sI(40277);
+     class AI extends TI.b {
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4282)

```diff
-         super(UU, uU.vY()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, uU.hFU(this), this._sourceMesh = uU, this._unIndexed = uU._unIndexed, this.position.XM(uU.position), this.rotation.XM(uU.rotation), this.Qo.XM(uU.Qo), uU.rotationQuaternion && (this … [truncated]
+         super(II, RI.rU()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, RI.rsI(this), this._sourceMesh = RI, this._unIndexed = RI._unIndexed, this.position.VV(RI.position), this.rotation.VV(RI.rotation), this.KA.VV(RI.KA), RI.rotationQuaternion && (this … [truncated]
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4286)

```diff
-           const UU = uU.nD();
+           const II = RI.kN();
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4342` → after: `L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4342) · [Before (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4342)

```diff
-       get rdU() {
+       get FOI() {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4365` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4365) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4365)

```diff
-         return this.rdU && this.rdU.setVerticesData(UU, uU, FU, tU), this.rdU
+         return this.FOI && this.FOI.setVerticesData(II, RI, sI, WI), this.FOI
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4368` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4368) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4368)

```diff
-         return this.rdU && this.rdU.updateVerticesData(UU, uU, FU, tU), this.rdU
+         return this.FOI && this.FOI.updateVerticesData(II, RI, sI, WI), this.FOI
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4372` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4372) · [Before (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4372)

```diff
-         return this.rdU && this.rdU.setIndices(UU, uU), this.rdU
+         return this.FOI && this.FOI.setIndices(II, RI), this.FOI
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4377-L4378` → after: `L4377-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4377-L4378) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4377-L4378)

```diff
-       WpU() {
-         return this._sourceMesh.WpU()
+       ceI() {
+         return this._sourceMesh.ceI()
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4386-L4387` → after: `L4386-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4386-L4387) · [Before (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4386-L4387)

```diff
-         if (this.hasBoundingInfo && this.nD().isLocked) return this;
-         UU = "object" === typeof uU ? uU : {
+         if (this.hasBoundingInfo && this.kN().isLocked) return this;
+         II = "object" === typeof RI ? RI : {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4392` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4392) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4392)

```diff
-         return this._refreshBoundingInfo(this._sourceMesh._getData(UU, null, dU.n.PositionKind), tU), this
+         return this._refreshBoundingInfo(this._sourceMesh._getData(II, null, OI.i.PositionKind), WI), this
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4398` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4398) · [Before (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4398)

```diff
-         if (super._activate(UU, uU), this._sourceMesh.LJ || aU.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+         if (super._activate(II, RI), this._sourceMesh.HZ || QI.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4410-L4411` → after: `L4410-L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4410-L4411) · [Before (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4410-L4411)

```diff
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== NU.e.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new tU.e);
+         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== MI.g.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
+           this._billboardWorldMatrix || (this._billboardWorldMatrix = new WI.c);
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4413) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4413)

```diff
-           return this._currentLOD._masterMesh = this, tU.m.tL[7].XM(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.XM(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.XM(tU.m.tL[7]), this._currentLOD._masterMesh = … [truncated]
+           return this._currentLOD._masterMesh = this, WI.i.VJ[7].VV(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.VV(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.VV(WI.i.VJ[7]), this._currentLOD._masterMesh = … [truncated]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4422` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4422) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4422)

```diff
-         const uU = this.rdU.getLODLevels();
+         const RI = this.FOI.getLODLevels();
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4424-L4426` → after: `L4424-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4424-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4424-L4426) · [Before (L4424-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4424-L4426)

```diff
-           const uU = this.nD();
-           this._currentLOD = this.rdU.getLOD(UU, uU.KdU)
-         } else this._currentLOD = this.rdU;
+           const RI = this.kN();
+           this._currentLOD = this.FOI.getLOD(II, RI.zOI)
+         } else this._currentLOD = this.FOI;
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4430)

```diff
-         return this.rdU._preActivateForIntermediateRendering(UU)
+         return this.FOI._preActivateForIntermediateRendering(II)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4433-L4434` → after: `L4433-L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4433-L4434) · [Before (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4433-L4434)

```diff
-         if (this.releaseSubMeshes(), this._sourceMesh.LJ)
-           for (let UU = 0; UU < this._sourceMesh.LJ.length; UU++) this._sourceMesh.LJ[UU].clone(this, this._sourceMesh);
+         if (this.releaseSubMeshes(), this._sourceMesh.HZ)
+           for (let II = 0; II < this._sourceMesh.HZ.length; II++) this._sourceMesh.HZ[II].clone(this, this._sourceMesh);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4441) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4441)

```diff
-         return this.hasBoundingInfo ? this.nD().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+         return this.hasBoundingInfo ? this.kN().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4447-L4449` → after: `L4447-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4447-L4449) · [Before (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4447-L4449)

```diff
-         if (nU.e.DeepCopy(this, tU, ["name", "LJ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "rdU", "JY", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "QdU", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
-           for (let aU = 0; aU < this.vY().meshes.length; aU++) {
-             const UU = this.vY().meshes[aU];
+         if (gI.c.DeepCopy(this, WI, ["name", "HZ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "FOI", "PU", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "COI", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
+           for (let QI = 0; QI < this.rU().meshes.length; QI++) {
+             const II = this.rU().meshes[QI];
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4456)

```diff
-         this._sourceMesh.yFU(this), super.dispose(UU, uU)
+         this._sourceMesh.jsI(this), super.dispose(II, RI)
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4482)

```diff
-       WU || (WU = !0, pU.e._instancedMeshFactory = (UU, uU) => {
+       cI || (cI = !0, eI.d._instancedMeshFactory = (II, RI) => {
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4484-L4486` → after: `L4484-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4484-L4486) · [Before (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4484-L4486)

```diff
-         if (uU.pD) {
-           FU.pD = {};
-           for (const UU in uU.pD) FU.pD[UU] = uU.pD[UU]
+         if (RI.lN) {
+           sI.lN = {};
+           for (const II in RI.lN) sI.lN[II] = RI.lN[II]
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4489-L4492` → after: `L4489-L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4489-L4492) · [Before (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4489-L4492)

```diff
-       }, pU.e.prototype.VV = function(UU, uU) {
-         if (!this.pD) {
-           this.pD = {};
-           for (const UU of this.instances) UU.pD = {}
+       }, eI.d.prototype.hG = function(II, RI) {
+         if (!this.lN) {
+           this.lN = {};
+           for (const II of this.instances) II.lN = {}
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4499-L4500` → after: `L4499-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4499-L4500) · [Before (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4499-L4500)

```diff
-           vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
-         }), this.pD[UU] = null, this._userInstancedBuffersStorage.strides[UU] = uU;
+           vertexArrayObjects: this.iJ().getCaps().vertexArrayObject ? {} : void 0
+         }), this.lN[II] = null, this._userInstancedBuffersStorage.strides[II] = RI;
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4507) · [Before (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4507)

```diff
-         for (const tU of this.instances) tU.pD[UU] = null;
+         for (const WI of this.instances) WI.lN[II] = null;
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4509) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4509)

```diff
-       }, pU.e.prototype._processInstancedBuffers = function(UU, uU) {
+       }, eI.d.prototype._processInstancedBuffers = function(II, RI) {
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4524-L4525` → after: `L4524-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4524-L4525) · [Before (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4524-L4525)

```diff
-         uU && (KU(this.pD, nU, NU, pU, AU), AU += tU);
-         for (let dU = 0; dU < aU; dU++) KU(UU[dU].pD, nU, NU, pU, AU), AU += tU;
+         RI && (zI(this.lN, gI, MI, eI, lI), lI += WI);
+         for (let OI = 0; OI < QI; OI++) zI(II[OI].lN, gI, MI, eI, lI), lI += WI;
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4534` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4534) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4534)

```diff
-         const eU = new dU.d(this.uL(), pU, !0, tU, !1, !0);
+         const XI = new OI.c(this.iJ(), eI, !0, WI, !1, !0);
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4544` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4544) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4544)

```diff
-       }, pU.e.prototype._invalidateInstanceVertexArrayObject = function() {
+       }, eI.d.prototype._invalidateInstanceVertexArrayObject = function() {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4546` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4546) · [Before (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4546)

```diff
-           for (const UU in this._userInstancedBuffersStorage.vertexArrayObjects) this.uL().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[UU]);
+           for (const II in this._userInstancedBuffersStorage.vertexArrayObjects) this.iJ().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[II]);
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4549) · [Before (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4549)

```diff
-       }, pU.e.prototype._disposeInstanceSpecificData = function() {
+       }, eI.d.prototype._disposeInstanceSpecificData = function() {
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4552` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4552) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4552)

```diff
-         for (const uU in this.pD) this._userInstancedBuffersStorage.vertexBuffers[uU] && this._userInstancedBuffersStorage.vertexBuffers[uU].dispose();
+         for (const RI in this.lN) this._userInstancedBuffersStorage.vertexBuffers[RI] && this._userInstancedBuffersStorage.vertexBuffers[RI].dispose();
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4558-L4559` → after: `L4558-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4558-L4559) · [Before (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4558-L4559)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.pD = {}
-       }, (0, AU.f)("BABYLON.InstancedMesh", oU))
+         this._invalidateInstanceVertexArrayObject(), this.lN = {}
+       }, (0, lI.e)("BABYLON.InstancedMesh", AI))
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4562)

```diff
-   44183: (UU, uU, FU) => {
+   44045: (II, RI, sI) => {
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4564-L4565` → after: `L4564-L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4564-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4564-L4565) · [Before (L4564-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4564-L4565)

```diff
-       e: () => YU,
-       h: () => DU,
+       d: () => PI,
+       f: () => hI,
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4568` → after: `L4568-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4568-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4568-L4576) · [Before (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4568)

```diff
-     var tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU = FU(40427),
+     var WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI = sI(40266),
+       EI = sI(43721),
+       kI = sI(43673),
+       bI = sI(41901),
+       xI = sI(43652),
+       SI = sI(44049),
+       HI = sI(43853),
+       pI = sI(40244),
+       vI = sI(40354),
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4570-L4591` → after: `L4578-L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4578-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4578-L4591) · [Before (L4570-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4570-L4591)

```diff
-       CU = FU(43811),
-       vU = FU(42042),
-       iU = FU(43797),
-       sU = FU(44185),
-       GU = FU(43972),
-       PU = FU(40401),
-       hU = FU(40516),
-       EU = FU(43979),
-       yU = FU(43903),
-       cU = FU(44188),
-       zU = FU(44194),
-       JU = FU(44211),
-       SU = FU(44068),
-       ZU = FU(44063),
-       jU = FU(44148),
-       QU = FU(44227),
- ... (6 more removed lines; see GitHub link above)
+       rI = sI(43774),
+       dI = sI(44057),
+       jI = sI(44061),
+       nI = sI(44083),
+       ZI = sI(43939),
+       LI = sI(43932),
+       CI = sI(44025),
+       FI = sI(44098),
+       iI = sI(44069),
+       mI = sI(43645),
+       VI = sI(41907),
+       DI = sI(40277),
+       BI = sI(43516),
+       tI = sI(43805);
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4630` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4630) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4630)

```diff
-     class YU extends JU.d {
+     class PI extends nI.b {
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4644` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4644) · [Before (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4644)

```diff
-         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== UU && (UU && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(yU.n.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== II && (II && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(rI.i.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4647` → after: `L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4647) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4647)

```diff
-         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new bU.c), this._internalMeshDataInfo._onBeforeRenderObservable
+         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new wI.d), this._internalMeshDataInfo._onBeforeRenderObservable
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4650` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4650) · [Before (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4650)

```diff
-         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new bU.c), this._internalMeshDataInfo._onBeforeBindObservable
+         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new wI.d), this._internalMeshDataInfo._onBeforeBindObservable
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4653` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4653) · [Before (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4653)

```diff
-         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new bU.c), this._internalMeshDataInfo._onAfterRenderObservable
+         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new wI.d), this._internalMeshDataInfo._onAfterRenderObservable
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4656` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4656) · [Before (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4656)

```diff
-         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new bU.c), this._internalMeshDataInfo._onBetweenPassObservable
+         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new wI.d), this._internalMeshDataInfo._onBetweenPassObservable
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4659` → after: `L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4659) · [Before (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4659)

```diff
-         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new bU.c), this._internalMeshDataInfo._onBeforeDrawObservable
+         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new wI.d), this._internalMeshDataInfo._onBeforeDrawObservable
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4664` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4664) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4664)

```diff
-       get QdU() {
+       get COI() {
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4744-L4745` → after: `L4744-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4744-L4745) · [Before (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4744-L4745)

```diff
-         const aU = this.vY();
-         if (UU._geometry && UU._geometry.applyToMesh(this), vU.e.DeepCopy(UU, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "QdU", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+         const QI = this.rU();
+         if (II._geometry && II._geometry.applyToMesh(this), bI.c.DeepCopy(II, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "COI", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4749) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4749)

```diff
-         if (UU.metadata && UU.metadata.clone ? this.metadata = UU.metadata.clone() : this.metadata = UU.metadata, this._internalMetadata = UU._internalMetadata, this.meshBlendingTag = UU.meshBlendingTag, iU.d && iU.d.HasTags(UU) && iU.d.AddTagsTo(this, iU.d.GetTags(UU, !0)), this … [truncated]
+         if (II.metadata && II.metadata.clone ? this.metadata = II.metadata.clone() : this.metadata = II.metadata, this._internalMetadata = II._internalMetadata, this.meshBlendingTag = II.meshBlendingTag, xI.b && xI.b.HasTags(II) && xI.b.AddTagsTo(this, xI.b.GetTags(II, !0)), this … [truncated]
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4756` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4756) · [Before (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4756)

```diff
-         if (UU.morphTargetManager && (this.morphTargetManager = UU.morphTargetManager), (0, MU.b)(aU.getPhysicsEngine)) {
+         if (II.morphTargetManager && (this.morphTargetManager = II.morphTargetManager), (0, BI.c)(QI.getPhysicsEngine)) {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4764-L4765` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4764-L4765) · [Before (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4764-L4765)

```diff
-         for (let gU = 0; gU < aU.bJ.length; gU++) {
-           const uU = aU.bJ[gU];
+         for (let TI = 0; TI < QI.uZ.length; TI++) {
+           const RI = QI.uZ[TI];
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4768` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4768) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4768)

```diff
-         if (this.skeleton = UU.skeleton, tU && (UU._thinInstanceDataStorage.matrixData ? (this.IFU("matrix", new Float32Array(UU._thinInstanceDataStorage.matrixData), 16, !UU._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = UU … [truncated]
+         if (this.skeleton = II.skeleton, WI && (II._thinInstanceDataStorage.matrixData ? (this.DsI("matrix", new Float32Array(II._thinInstanceDataStorage.matrixData), 16, !II._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = II … [truncated]
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4770` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4770) · [Before (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4770)

```diff
-           for (const UU in uU.data) this.IFU(UU, new Float32Array(uU.data[UU]), uU.strides[UU], !uU.vertexBuffers?.[UU]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[UU] = uU.sizes[UU]
+           for (const II in RI.data) this.DsI(II, new Float32Array(RI.data[II]), RI.strides[II], !RI.vertexBuffers?.[II]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[II] = RI.sizes[II]
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4780` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4780) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4780)

```diff
-         super(UU, FU), this._internalMeshDataInfo = new mU, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new HU, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+         super(II, sI), this._internalMeshDataInfo = new aI, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new NI, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4788)

```diff
-         aU && this._copySource(aU, gU, pU, nU), null !== uU && (this.parent = uU), this._instanceDataStorage.hardwareInstancedRendering = this.uL().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = UU => {
+         QI && this._copySource(QI, TI, eI, gI), null !== RI && (this.parent = RI), this._instanceDataStorage.hardwareInstancedRendering = this.iJ().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = II => {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4792)

```diff
-         }, this.onMeshReadyObservable = new bU.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), aU && aU.onClonedObservable.notifyObservers(this)
+         }, this.onMeshReadyObservable = new wI.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), QI && QI.onClonedObservable.notifyObservers(this)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4799-L4800` → after: `L4799-L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4799-L4800) · [Before (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4799-L4800)

```diff
-         tU.parent = UU || this.parent, tU.position = this.position.clone(), tU.Qo = this.Qo.clone(), this.rotationQuaternion ? tU.rotationQuaternion = this.rotationQuaternion.clone() : tU.rotation = this.rotation.clone(), FU && FU(this, tU);
-         for (const aU of this.getChildTransformNodes(!0)) "InstancedMesh" === aU.getClassName() && "Mesh" === tU.getClassName() && aU.rdU === this ? aU.instantiateHierarchy(tU, {
+         WI.parent = II || this.parent, WI.position = this.position.clone(), WI.KA = this.KA.clone(), this.rotationQuaternion ? WI.rotationQuaternion = this.rotationQuaternion.clone() : WI.rotation = this.rotation.clone(), sI && sI(this, WI);
+         for (const QI of this.getChildTransformNodes(!0)) "InstancedMesh" === QI.getClassName() && "Mesh" === WI.getClassName() && QI.FOI === this ? QI.instantiateHierarchy(WI, {
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4818-L4819)

```diff
-             const UU = this.WpU(),
-               FU = this.getVerticesData(yU.n.PositionKind);
+             const II = this.ceI(),
+               sI = this.getVerticesData(rI.i.PositionKind);
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4836` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4836) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4836)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((uU, FU) => uU.distanceOrScreenCoverage < FU.distanceOrScreenCoverage ? UU : uU.distanceOrScreenCoverage > FU.distanceOrScreenCoverage ? -UU : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((RI, sI) => RI.distanceOrScreenCoverage < sI.distanceOrScreenCoverage ? II : RI.distanceOrScreenCoverage > sI.distanceOrScreenCoverage ? -II : 0))
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4859` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4859) · [Before (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4859)

```diff
-         const tU = uU || this.nD().KdU,
+         const WI = RI || this.kN().zOI,
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4925-L4926` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4925-L4926) · [Before (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4925-L4926)

```diff
-       WpU(UU, uU) {
-         return this._geometry ? this._geometry.WpU(UU, uU) : []
+       ceI(II, RI) {
+         return this._geometry ? this._geometry.ceI(II, RI) : []
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4936` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4936) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4936)

```diff
-         if (!this.LJ || 0 === this.LJ.length) return !0;
+         if (!this.HZ || 0 === this.HZ.length) return !0;
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4938-L4939` → after: `L4938-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4938-L4939) · [Before (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4938-L4939)

```diff
-         const FU = this.uL(),
-           tU = this.vY(),
+         const sI = this.iJ(),
+           WI = this.rU(),
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4945-L4946` → after: `L4945-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4945-L4946) · [Before (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4945-L4946)

```diff
-             for (const nU of this.LJ) {
-               const UU = nU.pL();
+             for (const gI of this.HZ) {
+               const II = gI.tJ();
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4963-L4964` → after: `L4963-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4963-L4964) · [Before (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4963-L4964)

```diff
-                 for (const uU of this.LJ)
-                   if (!UU.isReady(uU, aU, uU.pL()?.needAlphaBlendingForMesh(this) ?? !1)) return FU.currentRenderPassId = pU, !1
+                 for (const RI of this.HZ)
+                   if (!II.isReady(RI, QI, RI.tJ()?.needAlphaBlendingForMesh(this) ?? !1)) return sI.currentRenderPassId = eI, !1
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4994` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L4994) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L4994)

```diff
-           uU = this.vY().getRenderId();
+           RI = this.rU().getRenderId();
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5010` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5010) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5010)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.gL || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.BJ || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5018-L5019` → after: `L5018-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5018-L5019) · [Before (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5018-L5019)

```diff
-         if (this.hasBoundingInfo && this.nD().isLocked) return this;
-         UU = "object" === typeof uU ? uU : {
+         if (this.hasBoundingInfo && this.kN().isLocked) return this;
+         II = "object" === typeof RI ? RI : {
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5024)

```diff
-         return this._refreshBoundingInfo(this._getData(UU, null, yU.n.PositionKind), tU), this
+         return this._refreshBoundingInfo(this._getData(II, null, rI.i.PositionKind), WI), this
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5028-L5030` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5028-L5030) · [Before (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5028-L5030)

```diff
-         if (!uU || !this.WpU()) return null;
-         if (this.LJ && this.LJ.length > 0) {
-           const FU = this.WpU();
+         if (!RI || !this.ceI()) return null;
+         if (this.HZ && this.HZ.length > 0) {
+           const sI = this.ceI();
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5036)

```diff
-             for (const UU of this.LJ) {
+             for (const II of this.HZ) {
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5046` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5046) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5046)

```diff
-           if (!aU) return this.LJ[0]
+           if (!QI) return this.HZ[0]
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5048)

```diff
-         return this.releaseSubMeshes(), new SU.e(0, 0, uU, 0, this.getTotalIndices() || (this.isUnIndexed ? uU : 0), this)
+         return this.releaseSubMeshes(), new ZI.b(0, 0, RI, 0, this.getTotalIndices() || (this.isUnIndexed ? RI : 0), this)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5057)

```diff
-         for (let aU = 0; aU < UU && !(tU >= uU); aU++) SU.e.CreateFromIndices(0, tU, tU + FU >= uU ? uU - tU : FU, this, void 0, !1), tU += FU;
+         for (let QI = 0; QI < II && !(WI >= RI); QI++) ZI.b.CreateFromIndices(0, WI, WI + sI >= RI ? RI - WI : sI, this, void 0, !1), WI += sI;
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5067-L5068` → after: `L5067-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5067-L5068) · [Before (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5067-L5068)

```diff
-           const aU = this.vY();
-           new zU.b(zU.b.RandomId(), aU, tU, FU, this)
+           const QI = this.rU();
+           new jI.d(jI.d.RandomId(), QI, WI, sI, this)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5083)

```diff
-         return this._geometry || (this._geometry = zU.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(UU, FU, uU), this
+         return this._geometry || (this._geometry = jI.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(II, sI, RI), this
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5090)

```diff
-         const FU = this.getVerticesData(yU.n.PositionKind);
+         const sI = this.getVerticesData(rI.i.PositionKind);
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5092-L5094` → after: `L5092-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5092-L5094) · [Before (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5092-L5094)

```diff
-         if (UU(FU), this.updateVerticesData(yU.n.PositionKind, FU, !1, !1), uU) {
-           const UU = this.WpU(),
-             uU = this.getVerticesData(yU.n.NormalKind);
+         if (II(sI), this.updateVerticesData(rI.i.PositionKind, sI, !1, !1), RI) {
+           const II = this.ceI(),
+             RI = this.getVerticesData(rI.i.NormalKind);
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5096)

```diff
-           cU.e.ComputeNormals(FU, UU, uU), this.updateVerticesData(yU.n.NormalKind, uU, !1, !1)
+           dI.e.ComputeNormals(sI, II, RI), this.updateVerticesData(rI.i.NormalKind, RI, !1, !1)
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5104)

```diff
-           uU = this._geometry.copy(zU.b.RandomId());
+           RI = this._geometry.copy(jI.d.RandomId());
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5110) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5110)

```diff
-         aU || (aU = new zU.b(zU.b.RandomId(), this.vY(), void 0, void 0, this)), aU.setIndexBuffer(UU, uU, FU, tU)
+         QI || (QI = new jI.d(jI.d.RandomId(), this.rU(), void 0, void 0, this)), QI.setIndexBuffer(II, RI, sI, WI)
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5120-L5121` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5120-L5121) · [Before (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5120-L5121)

```diff
-           const aU = this.vY();
-           new zU.b(zU.b.RandomId(), aU, tU, FU, this, uU)
+           const QI = this.rU();
+           new jI.d(jI.d.RandomId(), QI, WI, sI, this, RI)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5135)

```diff
-         const aU = this.vY().uL();
+         const QI = this.rU().iJ();
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5138` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5138) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5138)

```diff
-           if (this._getRenderingFillMode(FU) === ZU.c.WireFrameFillMode) gU = UU._getLinesIndexBuffer(this.WpU(), aU);
+           if (this._getRenderingFillMode(sI) === LI.d.WireFrameFillMode) TI = II._getLinesIndexBuffer(this.ceI(), QI);
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5141)

```diff
-           case ZU.c.PointFillMode:
+           case LI.d.PointFillMode:
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5144-L5145` → after: `L5144-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5144-L5145) · [Before (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5144-L5145)

```diff
-           case ZU.c.WireFrameFillMode:
-             gU = UU._getLinesIndexBuffer(this.WpU(), aU);
+           case LI.d.WireFrameFillMode:
+             TI = II._getLinesIndexBuffer(this.ceI(), QI);
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5148)

```diff
-           case ZU.c.TriangleFillMode:
+           case LI.d.TriangleFillMode:
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5168` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5168) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5168)

```diff
-         const tU = this.vY().uL(),
+         const WI = this.rU().iJ(),
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5171) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5171)

```diff
-         return this._unIndexed && uU !== ZU.c.WireFrameFillMode || uU == ZU.c.PointFillMode ? tU.drawArraysType(uU, UU.verticesStart, UU.verticesCount, this.forcedInstanceCount || FU) : uU == ZU.c.WireFrameFillMode ? tU.drawElementsType(uU, 0, UU._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && RI !== LI.d.WireFrameFillMode || RI == LI.d.PointFillMode ? WI.drawArraysType(RI, II.verticesStart, II.verticesCount, this.forcedInstanceCount || sI) : RI == LI.d.WireFrameFillMode ? WI.drawElementsType(RI, 0, II._linesIndexCount, this.forcedInst … [truncated]
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5192)

```diff
-         const tU = this.vY(),
+         const WI = this.rU(),
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5220-L5221` → after: `L5220-L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5220-L5221) · [Before (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5220-L5221)

```diff
-             this._scene.needsPreviousWorldMatrices && (dU.masterMeshPreviousWorldMatrix ? (dU.masterMeshPreviousWorldMatrix.copyToArray(NU.instancesPreviousData, WU), dU.masterMeshPreviousWorldMatrix.XM(uU)) : (dU.masterMeshPreviousWorldMatrix = uU.clone(), dU.masterMeshPreviousW … [truncated]
-             const UU = uU.opU();
+             this._scene.needsPreviousWorldMatrices && (OI.masterMeshPreviousWorldMatrix ? (OI.masterMeshPreviousWorldMatrix.copyToArray(MI.instancesPreviousData, cI), OI.masterMeshPreviousWorldMatrix.VV(RI)) : (OI.masterMeshPreviousWorldMatrix = RI.clone(), OI.masterMeshPreviousW … [truncated]
+             const II = RI.AeI();
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5225) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5225)

```diff
-             if (YU.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && UU.pL()?.needAlphaBlendingForMesh(UU.getRenderingMesh())) {
+             if (PI.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && II.tJ()?.needAlphaBlendingForMesh(II.getRenderingMesh())) {
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5229)

```diff
-                 FU._distanceToCamera = PU.p.Distance(FU.nD().KdU.centerWorld, UU)
+                 sI._distanceToCamera = pI.n.Distance(sI.kN().zOI.centerWorld, II)
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5236-L5237` → after: `L5236-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5236-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5236-L5237) · [Before (L5236-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5236-L5237)

```diff
-               FU.copyToArray(NU.instancesData, WU), this._scene.needsPreviousWorldMatrices && (uU._previousWorldMatrix ? (uU._previousWorldMatrix.copyToArray(NU.instancesPreviousData, WU), uU._previousWorldMatrix.XM(FU)) : (uU._previousWorldMatrix = FU.clone(), uU._previousWorldM … [truncated]
-               const tU = FU.opU();
+               sI.copyToArray(MI.instancesData, cI), this._scene.needsPreviousWorldMatrices && (RI._previousWorldMatrix ? (RI._previousWorldMatrix.copyToArray(MI.instancesPreviousData, cI), RI._previousWorldMatrix.VV(sI)) : (RI._previousWorldMatrix = sI.clone(), RI._previousWorldM … [truncated]
+               const WI = sI.AeI();
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5244)

```diff
-           if (AU && AU.dispose(), oU && oU.dispose(), AU = new yU.d(tU, NU.instancesData, !0, 16, !1, !0), NU.instancesBuffer = AU, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (lI && lI.dispose(), AI && AI.dispose(), lI = new rI.c(WI, MI.instancesData, !0, 16, !1, !0), MI.instancesBuffer = lI, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5249)

```diff
-               vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.iJ().getCaps().vertexArrayObject ? {} : void 0
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5256)

```diff
-           UU.world0 = AU.createVertexBuffer("world0", 0, 4), UU.world1 = AU.createVertexBuffer("world1", 4, 4), UU.world2 = AU.createVertexBuffer("world2", 8, 4), UU.world3 = AU.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (oU = new yU.d(tU, NU.i … [truncated]
+           II.world0 = lI.createVertexBuffer("world0", 0, 4), II.world1 = lI.createVertexBuffer("world1", 4, 4), II.world2 = lI.createVertexBuffer("world2", 8, 4), II.world3 = lI.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (AI = new rI.c(WI, MI.i … [truncated]
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5258)

```diff
-         this._processInstancedBuffers(pU, xU), gU && void 0 !== aU && (this.vY()._activeIndices.addCount(UU.indexCount * KU, !1), tU._currentDrawContext && (tU._currentDrawContext.useInstancing = !0), this._bind(UU, gU, aU), this._draw(UU, aU, KU)), !this._scene.needsPreviousWorl … [truncated]
+         this._processInstancedBuffers(eI, JI), TI && void 0 !== QI && (this.rU()._activeIndices.addCount(II.indexCount * zI, !1), WI._currentDrawContext && (WI._currentDrawContext.useInstancing = !0), this._bind(II, TI, QI), this._draw(II, QI, zI)), !this._scene.needsPreviousWorl … [truncated]
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5271)

```diff
-         this.vY()._activeIndices.addCount(UU.indexCount * aU, !1), tU._currentDrawContext && (tU._currentDrawContext.useInstancing = !0), this._bind(UU, FU, uU), this._draw(UU, uU, aU), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         this.rU()._activeIndices.addCount(II.indexCount * QI, !1), WI._currentDrawContext && (WI._currentDrawContext.useInstancing = !0), this._bind(II, sI, RI), this._draw(II, RI, QI), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5275-L5276` → after: `L5275-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5275-L5276) · [Before (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5275-L5276)

```diff
-         const NU = this.vY(),
-           dU = NU.uL();
+         const MI = this.rU(),
+           OI = MI.iJ();
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5327-L5328` → after: `L5327-L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5327-L5328) · [Before (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5327-L5328)

```diff
-         if (this.LJ) {
-           for (let UU = 0; UU < this.LJ.length; UU++) this._getInstancesRenderList(UU);
+         if (this.HZ) {
+           for (let II = 0; II < this.HZ.length; II++) this._getInstancesRenderList(II);
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5341` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5341) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5341)

```diff
-         const gU = this._scene.uL(),
+         const TI = this._scene.iJ(),
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5345-L5346` → after: `L5345-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5345-L5346) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5345-L5346)

```diff
-           for (let nU = 0; nU < this.LJ.length; nU++) {
-             const UU = this.LJ[nU];
+           for (let gI = 0; gI < this.HZ.length; gI++) {
+             const II = this.HZ[gI];
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5352-L5353` → after: `L5352-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5352-L5353) · [Before (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5352-L5353)

```diff
-         if (!this.LJ) return this;
-         for (const UU of this.LJ) this.render(UU, !1);
+         if (!this.HZ) return this;
+         for (const II of this.HZ) this.render(II, !1);
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5357-L5358` → after: `L5357-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5357-L5358) · [Before (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5357-L5358)

```diff
-         const tU = this.vY(),
-           aU = tU.uL();
+         const WI = this.rU(),
+           QI = WI.iJ();
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5373)

```diff
-           xU = UU.pL();
+           JI = II.tJ();
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5389` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5389) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5389)

```diff
-               aU.setAlphaMode(void 0 !== FU ? FU : 2, !1, uU)
+               QI.setAlphaMode(void 0 !== sI ? sI : 2, !1, RI)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5403)

```diff
-           qU = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), UU < 0 && (qU = qU === ZU.c.ClockWiseSideOrientation ? ZU.c.CounterClockWiseSideOrientation : ZU.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = qU
+           EI = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), II < 0 && (EI = EI === LI.d.ClockWiseSideOrientation ? LI.d.CounterClockWiseSideOrientation : LI.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = EI
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5413` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5413) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5413)

```diff
-           jU.d._BindAttachmentsForEffect(aU, eU) && (!vU.backFaceCulling && vU.separateCullingPass && (aU.setState(!0, vU.zOffset, !1, !CU, vU.cullBackFaces, vU.stencil, vU.zOffsetUnits), this._processRendering(this, UU, eU, iU, NU, WU, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           CI.c._BindAttachmentsForEffect(QI, XI) && (!bI.backFaceCulling && bI.separateCullingPass && (QI.setState(!0, bI.zOffset, !1, !kI, bI.cullBackFaces, bI.stencil, bI.zOffsetUnits), this._processRendering(this, II, XI, xI, MI, cI, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5415)

```diff
-           jU.d._RestoreAttachments(aU)
+           CI.c._RestoreAttachments(QI)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5427)

```diff
-         const aU = UU.pL();
+         const QI = II.tJ();
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5438)

```diff
-         if (void 0 !== dU && dU !== JU.d.OCCLUSION_TYPE_NONE || !aU._canBindRunFollower(FU, tU, this, UU, pU)) return !1;
+         if (void 0 !== OI && OI !== nI.b.OCCLUSION_TYPE_NONE || !QI._canBindRunFollower(sI, WI, this, II, eI)) return !1;
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5453)

```diff
-               tU.setAlphaMode(void 0 !== UU ? UU : 2, !1, LU)
+               WI.setAlphaMode(void 0 !== II ? II : 2, !1, qI)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5458` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5458) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5458)

```diff
-           UU < 0 && (uU = uU === ZU.c.ClockWiseSideOrientation ? ZU.c.CounterClockWiseSideOrientation : ZU.c.ClockWiseSideOrientation), NU._effectiveSideOrientation = uU
+           II < 0 && (RI = RI === LI.d.ClockWiseSideOrientation ? LI.d.CounterClockWiseSideOrientation : LI.d.ClockWiseSideOrientation), MI._effectiveSideOrientation = RI
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5465)

```diff
-         this.isVerticesDataPresent(yU.n.MatricesWeightsKind) && (this.isVerticesDataPresent(yU.n.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(rI.i.MatricesWeightsKind) && (this.isVerticesDataPresent(rI.i.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5468)

```diff
-         const UU = this.getVerticesData(yU.n.MatricesWeightsKind),
+         const II = this.getVerticesData(rI.i.MatricesWeightsKind),
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5478)

```diff
-         this.setVerticesData(yU.n.MatricesWeightsKind, UU)
+         this.setVerticesData(rI.i.MatricesWeightsKind, II)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5481-L5482` → after: `L5481-L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5481-L5482) · [Before (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5481-L5482)

```diff
-         const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
-           uU = this.getVerticesData(yU.n.MatricesWeightsKind),
+         const II = this.getVerticesData(rI.i.MatricesWeightsExtraKind),
+           RI = this.getVerticesData(rI.i.MatricesWeightsKind),
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5492)

```diff
-         this.setVerticesData(yU.n.MatricesWeightsKind, uU), this.setVerticesData(yU.n.MatricesWeightsKind, UU)
+         this.setVerticesData(rI.i.MatricesWeightsKind, RI), this.setVerticesData(rI.i.MatricesWeightsKind, II)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5495-L5496` → after: `L5495-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5495-L5496) · [Before (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5495-L5496)

```diff
-         const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
-           uU = this.getVerticesData(yU.n.MatricesWeightsKind);
+         const II = this.getVerticesData(rI.i.MatricesWeightsExtraKind),
+           RI = this.getVerticesData(rI.i.MatricesWeightsKind);
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5500)

```diff
-           bo: "not skinned"
+           cA: "not skinned"
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5527-L5528` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5527-L5528) · [Before (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5527-L5528)

```diff
-           AU = this.getVerticesData(yU.n.MatricesIndicesKind),
-           oU = this.getVerticesData(yU.n.MatricesIndicesExtraKind);
+           lI = this.getVerticesData(rI.i.MatricesIndicesKind),
+           AI = this.getVerticesData(rI.i.MatricesIndicesExtraKind);
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5538)

```diff
-           bo: "Number of Weights = " + FU / 4 + "\nMaximum influences = " + gU + "\nMissing Weights = " + aU + "\nNot Sorted = " + tU + "\nNot Normalized = " + pU + "\nWeightCounts = [" + NU + "]\nNumber of bones = " + dU + "\nBad Bone Indices = " + WU
+           cA: "Number of Weights = " + sI / 4 + "\nMaximum influences = " + TI + "\nMissing Weights = " + QI + "\nNot Sorted = " + WI + "\nNot Normalized = " + eI + "\nWeightCounts = [" + MI + "]\nNumber of bones = " + OI + "\nBad Bone Indices = " + cI
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5542) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5542)

```diff
-         const UU = this.vY();
+         const II = this.rU();
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5555)

```diff
-             UU.removePendingData(this), UU.uZ || kU.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${FU}`)
+             II.removePendingData(this), II.rC || VI.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${sI}`)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5563` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5563) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5563)

```diff
-         const uU = this.vY().materials;
+         const RI = this.rU().materials;
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5567)

```diff
-         const tU = this.vY().multiMaterials;
+         const WI = this.rU().multiMaterials;
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5577-L5578` → after: `L5577-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5577-L5578) · [Before (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5577-L5578)

```diff
-         if (!this.isVerticesDataPresent(yU.n.PositionKind)) return this;
-         const uU = this.LJ.splice(0);
+         if (!this.isVerticesDataPresent(rI.i.PositionKind)) return this;
+         const RI = this.HZ.splice(0);
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5580-L5581` → after: `L5580-L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5580-L5581) · [Before (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5580-L5581)

```diff
-         let FU = this.getVerticesData(yU.n.PositionKind);
-         const tU = PU.p.Zero();
+         let sI = this.getVerticesData(rI.i.PositionKind);
+         const WI = pI.n.Zero();
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5583-L5586` → after: `L5583-L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5583-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5583-L5586) · [Before (L5583-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5583-L5586)

```diff
-         for (aU = 0; aU < FU.length; aU += 3) PU.p.TransformCoordinatesFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).toArray(FU, aU);
-         if (this.setVerticesData(yU.n.PositionKind, FU, this.getVertexBuffer(yU.n.PositionKind).isUpdatable()), this.isVerticesDataPresent(yU.n.NormalKind)) {
-           for (FU = this.getVerticesData(yU.n.NormalKind), aU = 0; aU < FU.length; aU += 3) PU.p.TransformNormalFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).normalize().toArray(FU, aU);
-           this.setVerticesData(yU.n.NormalKind, FU, this.getVertexBuffer(yU.n.NormalKind).isUpdatable())
+         for (QI = 0; QI < sI.length; QI += 3) pI.n.TransformCoordinatesFromFloatsToRef(sI[QI], sI[QI + 1], sI[QI + 2], II, WI).toArray(sI, QI);
+         if (this.setVerticesData(rI.i.PositionKind, sI, this.getVertexBuffer(rI.i.PositionKind).isUpdatable()), this.isVerticesDataPresent(rI.i.NormalKind)) {
+           for (sI = this.getVerticesData(rI.i.NormalKind), QI = 0; QI < sI.length; QI += 3) pI.n.TransformNormalFromFloatsToRef(sI[QI], sI[QI + 1], sI[QI + 2], II, WI).normalize().toArray(sI, QI);
+           this.setVerticesData(rI.i.NormalKind, sI, this.getVertexBuffer(rI.i.NormalKind).isUpdatable())
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5588-L5590` → after: `L5588-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5588-L5590) · [Before (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5588-L5590)

```diff
-         if (this.isVerticesDataPresent(yU.n.TangentKind)) {
-           for (FU = this.getVerticesData(yU.n.TangentKind), aU = 0; aU < FU.length; aU += 4) PU.p.TransformNormalFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).normalize().toArray(FU, aU);
-           this.setVerticesData(yU.n.TangentKind, FU, this.getVertexBuffer(yU.n.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(rI.i.TangentKind)) {
+           for (sI = this.getVerticesData(rI.i.TangentKind), QI = 0; QI < sI.length; QI += 4) pI.n.TransformNormalFromFloatsToRef(sI[QI], sI[QI + 1], sI[QI + 2], II, WI).normalize().toArray(sI, QI);
+           this.setVerticesData(rI.i.TangentKind, sI, this.getVertexBuffer(rI.i.TangentKind).isUpdatable())
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5592)

```diff
-         return UU.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.LJ = uU, this
+         return II.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.HZ = RI, this
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5614` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5614) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5614)

```diff
-           return wU.source = this, wU.doNotCloneChildren = FU.doNotCloneChildren, wU.clonePhysicsImpostor = FU.clonePhysicsImpostor, wU.cloneThinInstances = FU.cloneThinInstances, new YU(UU, this.vY(), wU)
+           return oI.source = this, oI.doNotCloneChildren = sI.doNotCloneChildren, oI.clonePhysicsImpostor = sI.clonePhysicsImpostor, oI.cloneThinInstances = sI.cloneThinInstances, new PI(II, this.rU(), oI)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5616)

```diff
-         return new YU(UU, this.vY(), uU, this, FU, tU)
+         return new PI(II, this.rU(), RI, this, sI, WI)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5630` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5630) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5630)

```diff
-           const UU = this.vY().meshes;
+           const II = this.rU().meshes;
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5644-L5645` → after: `L5644-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5644-L5645) · [Before (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5644-L5645)

```diff
-         const NU = this.vY();
-         return (0, CU.o)(UU, (UU => {
+         const MI = this.rU();
+         return (0, kI.l)(II, (II => {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5648)

```diff
-             dU = this.uL().createCanvas(nU, NU).getContext("2d");
+             OI = this.iJ().createCanvas(gI, MI).getContext("2d");
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5656-L5663` → after: `L5656-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5656-L5663) · [Before (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5656-L5663)

```diff
-         if (!this.isVerticesDataPresent(yU.n.PositionKind) || !this.isVerticesDataPresent(yU.n.NormalKind) || !this.isVerticesDataPresent(yU.n.UVKind)) return kU.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const NU = this.getVerticesData(yU.n.PositionKind, !0, !0),
-           dU = this.getVerticesData(yU.n.NormalKind),
-           AU = this.getVerticesData(yU.n.UVKind);
-         let oU = PU.p.Zero();
-         const WU = PU.p.Zero(),
-           KU = PU.n.Zero();
-         gU = gU || PU.n.Zero(), pU = pU || new PU.n(1, 1);
+         if (!this.isVerticesDataPresent(rI.i.PositionKind) || !this.isVerticesDataPresent(rI.i.NormalKind) || !this.isVerticesDataPresent(rI.i.UVKind)) return VI.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const MI = this.getVerticesData(rI.i.PositionKind, !0, !0),
+           OI = this.getVerticesData(rI.i.NormalKind),
+           lI = this.getVerticesData(rI.i.UVKind);
+         let AI = pI.n.Zero();
+         const cI = pI.n.Zero(),
+           zI = pI.j.Zero();
+         TI = TI || pI.j.Zero(), eI = eI || new pI.j(1, 1);
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5665` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5665) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5665)

```diff
-           PU.p.FromArrayToRef(NU, xU, oU), PU.p.FromArrayToRef(dU, xU, WU), PU.n.FromArrayToRef(AU, xU / 3 * 2, KU);
+           pI.n.FromArrayToRef(MI, JI, AI), pI.n.FromArrayToRef(OI, JI, cI), pI.j.FromArrayToRef(lI, JI / 3 * 2, zI);
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5670)

```diff
-         return cU.e.ComputeNormals(NU, this.WpU(), dU), nU ? (this.setVerticesData(yU.n.PositionKind, NU), this.setVerticesData(yU.n.NormalKind, dU), this.setVerticesData(yU.n.UVKind, AU)) : (this.updateVerticesData(yU.n.PositionKind, NU), this.updateVerticesData(yU.n.NormalKind, … [truncated]
+         return dI.e.ComputeNormals(MI, this.ceI(), OI), gI ? (this.setVerticesData(rI.i.PositionKind, MI), this.setVerticesData(rI.i.NormalKind, OI), this.setVerticesData(rI.i.UVKind, lI)) : (this.updateVerticesData(rI.i.PositionKind, MI), this.updateVerticesData(rI.i.NormalKind, … [truncated]
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5677-L5679` → after: `L5677-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5677-L5679) · [Before (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5677-L5679)

```diff
-           const pU = PU.p.FromArray(uU, 3 * UU[gU]),
-             nU = PU.p.FromArray(uU, 3 * UU[gU + 1]),
-             NU = PU.p.FromArray(uU, 3 * UU[gU + 2]),
+           const eI = pI.n.FromArray(RI, 3 * II[TI]),
+             gI = pI.n.FromArray(RI, 3 * II[TI + 1]),
+             MI = pI.n.FromArray(RI, 3 * II[TI + 2]),
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5682` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5682) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5682)

```diff
-             oU = PU.p.Normalize(PU.p.Cross(dU, AU));
+             AI = pI.n.Normalize(pI.n.Cross(OI, lI));
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5691)

```diff
-           FU = this.WpU(!1, !0),
+           sI = this.ceI(!1, !0),
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5700-L5701` → after: `L5700-L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5700-L5701) · [Before (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5700-L5701)

```diff
-           gU = this.nD(),
-           pU = this.geometry ? this.LJ.slice(0) : [];
+           TI = this.kN(),
+           eI = this.geometry ? this.HZ.slice(0) : [];
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5706-L5708` → after: `L5706-L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5706-L5708) · [Before (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5706-L5708)

```diff
-           if (UU && nU === yU.n.NormalKind) {
-             const UU = this._getFlattenedNormals(FU, tU[yU.n.PositionKind]);
-             this.setVerticesData(yU.n.NormalKind, UU, uU.isUpdatable(), gU)
+           if (II && gI === rI.i.NormalKind) {
+             const II = this._getFlattenedNormals(sI, WI[rI.i.PositionKind]);
+             this.setVerticesData(rI.i.NormalKind, II, RI.isUpdatable(), TI)
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5715)

```diff
-             tU.MdU(aU(gU, 3));
+             WI.DOI(QI(TI, 3));
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5730-L5731` → after: `L5730-L5731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5730-L5731) · [Before (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5730-L5731)

```diff
-           const UU = nU.nD();
-           SU.e.AddToMesh(nU.materialIndex, nU.indexStart, nU.indexCount, nU.indexStart, nU.indexCount, this).setBoundingInfo(UU)
+           const II = gI.kN();
+           ZI.b.AddToMesh(gI.materialIndex, gI.indexStart, gI.indexCount, gI.indexStart, gI.indexCount, this).setBoundingInfo(II)
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5745)

```diff
-         if (UU && this.isVerticesDataPresent(yU.n.NormalKind) && uU.normals) {
+         if (II && this.isVerticesDataPresent(rI.i.NormalKind) && RI.normals) {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5747` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5747) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5747)

```diff
-           this.setVerticesData(yU.n.NormalKind, uU.normals, this.isVertexBufferUpdatable(yU.n.NormalKind))
+           this.setVerticesData(rI.i.NormalKind, RI.normals, this.isVertexBufferUpdatable(rI.i.NormalKind))
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5752` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5752) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5752)

```diff
-           this.setIndices(uU.indices, null, this.isVertexBufferUpdatable(yU.n.PositionKind), !0)
+           this.setIndices(RI.indices, null, this.isVertexBufferUpdatable(rI.i.PositionKind), !0)
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5769-L5771` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5769-L5771) · [Before (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5769-L5771)

```diff
-           const AU = new PU.p(0, 0, 0),
-             oU = new PU.p(0, 0, 0),
-             WU = new PU.n(0, 0),
+           const lI = new pI.n(0, 0, 0),
+             AI = new pI.n(0, 0, 0),
+             cI = new pI.j(0, 0),
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5797` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5797) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5797)

```diff
-           uU.indices = KU, uU.applyToMesh(this, this.isVertexBufferUpdatable(yU.n.PositionKind))
+           RI.indices = zI, RI.applyToMesh(this, this.isVertexBufferUpdatable(rI.i.PositionKind))
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5851` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5851) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5851)

```diff
-           cU.e.ComputeNormals(dU, AU, sU), UU.positions = dU, UU.indices = AU, UU.normals = sU, null !== uU && void 0 !== uU && (UU.uvs = oU), null !== aU && void 0 !== aU && (UU.colors = WU), null !== gU && void 0 !== gU && (UU.matricesIndices = KU), null !== pU && void 0 !== pU … [truncated]
+           dI.e.ComputeNormals(OI, lI, SI), II.positions = OI, II.indices = lI, II.normals = SI, null !== RI && void 0 !== RI && (II.uvs = AI), null !== QI && void 0 !== QI && (II.colors = cI), null !== TI && void 0 !== TI && (II.matricesIndices = zI), null !== eI && void 0 !== eI … [truncated]
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5855` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5855) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5855)

```diff
-         throw (0, MU.i)("InstancedMesh")
+         throw (0, BI.l)("InstancedMesh")
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5858) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5858)

```diff
-         throw (0, MU.i)("PhysicsImpostor")
+         throw (0, BI.l)("PhysicsImpostor")
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5871-L5872` → after: `L5871-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5871-L5872) · [Before (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5871-L5872)

```diff
-         const uU = this.WpU(),
-           FU = this.getVerticesData(yU.n.PositionKind);
+         const RI = this.ceI(),
+           sI = this.getVerticesData(rI.i.PositionKind);
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5875` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5875) · [Before (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5875)

```diff
-         for (let gU = 0; gU < FU.length; gU += 3) tU.push(PU.p.FromArray(FU, gU));
+         for (let TI = 0; TI < sI.length; TI += 3) WI.push(pI.n.FromArray(sI, TI));
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5877` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5877) · [Before (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5877)

```diff
-         return qU.d.SyncAsyncForLoop(tU.length, 40, (UU => {
+         return EI.c.SyncAsyncForLoop(WI.length, 40, (II => {
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5889-L5890` → after: `L5889-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5889-L5890) · [Before (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5889-L5890)

```diff
-           const FU = this.LJ.slice(0);
-           this.setIndices(uU), this.LJ = FU, UU && UU(this)
+           const sI = this.HZ.slice(0);
+           this.setIndices(RI), this.HZ = sI, II && II(this)
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5895)

```diff
-         UU.name = this.name, UU.id = this.id, UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), iU.d && iU.d.HasTags(this) && (UU.tags = iU.d.GetTags(this)), UU.position = this.position.opU(), this.rotationQuaternion ? UU.rotationQuaternion = this.rotationQuaternion.opU … [truncated]
+         II.name = this.name, II.id = this.id, II.uniqueId = this.uniqueId, II.type = this.getClassName(), xI.b && xI.b.HasTags(this) && (II.tags = xI.b.GetTags(this)), II.position = this.position.AeI(), this.rotationQuaternion ? II.rotationQuaternion = this.rotationQuaternion.AeI … [truncated]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5897-L5901` → after: `L5897-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5897-L5901) · [Before (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5897-L5901)

```diff
-         if (uU && this.LJ) {
-           UU.geometryUniqueId = uU.uniqueId, UU.geometryId = uU.id, UU.LJ = [];
-           for (let uU = 0; uU < this.LJ.length; uU++) {
-             const FU = this.LJ[uU];
-             UU.LJ.push({
+         if (RI && this.HZ) {
+           II.geometryUniqueId = RI.uniqueId, II.geometryId = RI.id, II.HZ = [];
+           for (let RI = 0; RI < this.HZ.length; RI++) {
+             const sI = this.HZ[RI];
+             II.HZ.push({
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5910` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5910) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5910)

```diff
-         if (this.material ? this.material.doNotSerialize || (UU.materialUniqueId = this.material.uniqueId, UU.materialId = this.material.id) : (this.material = null, UU.materialUniqueId = this._scene.defaultMaterial.uniqueId, UU.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (II.materialUniqueId = this.material.uniqueId, II.materialId = this.material.id) : (this.material = null, II.materialUniqueId = this._scene.defaultMaterial.uniqueId, II.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5912` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5912) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5912)

```diff
-           uU && (UU.physicsMass = uU.getParam("YA"), UU.physicsFriction = uU.getParam("friction"), UU.physicsRestitution = uU.getParam("YA"), UU.physicsImpostor = uU.type)
+           RI && (II.physicsMass = RI.getParam("yl"), II.physicsFriction = RI.getParam("friction"), II.physicsRestitution = RI.getParam("yl"), II.physicsImpostor = RI.type)
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5923` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5923) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5923)

```diff
-             oe: uU.oe,
+             uq: RI.uq,
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5925-L5926` → after: `L5925-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5925-L5926) · [Before (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5925-L5926)

```diff
-             position: uU.position.opU(),
-             Qo: uU.Qo.opU()
+             position: RI.position.AeI(),
+             KA: RI.KA.AeI()
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5928)

```diff
-           if (uU.parent && uU.parent._serializeAsParent(tU), uU.rotationQuaternion ? tU.rotationQuaternion = uU.rotationQuaternion.opU() : uU.rotation && (tU.rotation = uU.rotation.opU()), this.vY()._getComponent(XU.e.NAME_PHYSICSENGINE)) {
+           if (RI.parent && RI.parent._serializeAsParent(WI), RI.rotationQuaternion ? WI.rotationQuaternion = RI.rotationQuaternion.AeI() : RI.rotation && (WI.rotation = RI.rotation.AeI()), this.rU()._getComponent(tI.e.NAME_PHYSICSENGINE)) {
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5930` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5930) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5930)

```diff
-             UU && (tU.physicsMass = UU.getParam("YA"), tU.physicsFriction = UU.getParam("friction"), tU.physicsRestitution = UU.getParam("YA"), tU.physicsImpostor = UU.type)
+             II && (WI.physicsMass = II.getParam("yl"), WI.physicsFriction = II.getParam("friction"), WI.physicsRestitution = II.getParam("yl"), WI.physicsImpostor = II.type)
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5932` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5932) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5932)

```diff
-           uU.metadata && (tU.metadata = uU.metadata), uU.actionManager && (tU.actions = uU.actionManager.serialize(uU.name)), UU.instances.push(tU), IU.b.AppendSerializedAnimations(uU, tU), tU.Ie = uU.serializeAnimationRanges()
+           RI.metadata && (WI.metadata = RI.metadata), RI.actionManager && (WI.actions = RI.actionManager.serialize(RI.name)), II.instances.push(WI), mI.c.AppendSerializedAnimations(RI, WI), WI.AX = RI.serializeAnimationRanges()
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5938` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5938) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5938)

```diff
-             enablePicking: this.saU
+             enablePicking: this.xQI
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5948` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5948) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5948)

```diff
-         return IU.b.AppendSerializedAnimations(this, UU), UU.Ie = this.serializeAnimationRanges(), UU.layerMask = this.layerMask, UU.alphaIndex = this.alphaIndex, UU.hasVertexAlpha = this.hasVertexAlpha, UU.overlayAlpha = this.overlayAlpha, UU.overlayColor = this.overlayColor.opU … [truncated]
+         return mI.c.AppendSerializedAnimations(this, II), II.AX = this.serializeAnimationRanges(), II.layerMask = this.layerMask, II.alphaIndex = this.alphaIndex, II.hasVertexAlpha = this.hasVertexAlpha, II.overlayAlpha = this.overlayAlpha, II.overlayColor = this.overlayColor.AeI … [truncated]
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5961` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5961) · [Before (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5961)

```diff
-             this.geometry.setVerticesData(yU.n.PositionKind + uU, tU, !1, 3);
+             this.geometry.setVerticesData(rI.i.PositionKind + RI, WI, !1, 3);
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5963` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5963) · [Before (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5963)

```diff
-             aU && this.geometry.setVerticesData(yU.n.NormalKind + uU, aU, !1, 3);
+             QI && this.geometry.setVerticesData(rI.i.NormalKind + RI, QI, !1, 3);
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5965` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5965) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5965)

```diff
-             gU && this.geometry.setVerticesData(yU.n.TangentKind + uU, gU, !1, 3);
+             TI && this.geometry.setVerticesData(rI.i.TangentKind + RI, TI, !1, 3);
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5967` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5967) · [Before (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5967)

```diff
-             pU && this.geometry.setVerticesData(yU.n.UVKind + "_" + uU, pU, !1, 2);
+             eI && this.geometry.setVerticesData(rI.i.UVKind + "_" + RI, eI, !1, 2);
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5969` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5969) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5969)

```diff
-             nU && this.geometry.setVerticesData(yU.n.UV2Kind + "_" + uU, nU, !1, 2);
+             gI && this.geometry.setVerticesData(rI.i.UV2Kind + "_" + RI, gI, !1, 2);
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5971` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5971) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5971)

```diff
-             NU && this.geometry.setVerticesData(yU.n.ColorKind + uU, NU, !1, 4)
+             MI && this.geometry.setVerticesData(rI.i.ColorKind + RI, MI, !1, 4)
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5975` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5975) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5975)

```diff
-           for (; this.geometry.isVerticesDataPresent(yU.n.PositionKind + UU);) this.geometry.removeVerticesData(yU.n.PositionKind + UU), this.geometry.isVerticesDataPresent(yU.n.NormalKind + UU) && this.geometry.removeVerticesData(yU.n.NormalKind + UU), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(rI.i.PositionKind + II);) this.geometry.removeVerticesData(rI.i.PositionKind + II), this.geometry.isVerticesDataPresent(rI.i.NormalKind + II) && this.geometry.removeVerticesData(rI.i.NormalKind + II), this.geometry.isVerticesDa … [truncated]
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5980` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5980) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5980)

```diff
-         if (UU.type && "LinesMesh" === UU.type ? tU = YU._LinesMeshParser(UU, uU) : UU.type && "GroundMesh" === UU.type ? tU = YU._GroundMeshParser(UU, uU) : UU.type && "GoldbergMesh" === UU.type ? tU = YU._GoldbergMeshParser(UU, uU) : UU.type && "GreasedLineMesh" === UU.type ? t … [truncated]
+         if (II.type && "LinesMesh" === II.type ? WI = PI._LinesMeshParser(II, RI) : II.type && "GroundMesh" === II.type ? WI = PI._GroundMeshParser(II, RI) : II.type && "GoldbergMesh" === II.type ? WI = PI._GoldbergMeshParser(II, RI) : II.type && "GreasedLineMesh" === II.type ? W … [truncated]
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5986` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5986) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5986)

```diff
-           EU.b.ParseAnimationRanges(tU, UU, uU)
+           KI.d.ParseAnimationRanges(WI, II, RI)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5996` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L5996) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L5996)

```diff
-             if (FU.id && (aU.id = FU.id), iU.d && (FU.tags ? iU.d.AddTagsTo(aU, FU.tags) : iU.d.AddTagsTo(aU, UU.tags)), aU.position = PU.p.FromArray(FU.position), void 0 !== FU.metadata && (aU.metadata = FU.metadata), void 0 !== FU.parentId && (aU._waitingParentId = FU.parentId) … [truncated]
+             if (sI.id && (QI.id = sI.id), xI.b && (sI.tags ? xI.b.AddTagsTo(QI, sI.tags) : xI.b.AddTagsTo(QI, II.tags)), QI.position = pI.n.FromArray(sI.position), void 0 !== sI.metadata && (QI.metadata = sI.metadata), void 0 !== sI.parentId && (QI._waitingParentId = sI.parentId) … [truncated]
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6002` → after: `L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6002) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6002)

```diff
-               EU.b.ParseAnimationRanges(aU, FU, uU), FU.autoAnimate && uU.beginAnimation(aU, FU.autoAnimateFrom, FU.autoAnimateTo, FU.autoAnimateLoop, FU.autoAnimateSpeed || 1)
+               KI.d.ParseAnimationRanges(QI, sI, RI), sI.autoAnimate && RI.beginAnimation(QI, sI.autoAnimateFrom, sI.autoAnimateTo, sI.autoAnimateLoop, sI.autoAnimateSpeed || 1)
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6007` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6007) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6007)

```diff
-           if (tU.saU = !!uU.enablePicking, uU.matrixData ? (tU.IFU("matrix", new Float32Array(uU.matrixData), 16, !1), tU._thinInstanceDataStorage.matrixBufferSize = uU.matrixBufferSize, tU._thinInstanceDataStorage.instancesCount = uU.instancesCount) : tU._thinInstanceDataStorage … [truncated]
+           if (WI.xQI = !!RI.enablePicking, RI.matrixData ? (WI.DsI("matrix", new Float32Array(RI.matrixData), 16, !1), WI._thinInstanceDataStorage.matrixBufferSize = RI.matrixBufferSize, WI._thinInstanceDataStorage.instancesCount = RI.instancesCount) : WI._thinInstanceDataStorage … [truncated]
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6009) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6009)

```diff
-             for (const UU in uU.data) tU.IFU(UU, new Float32Array(uU.data[UU]), uU.strides[UU], !1), tU._userThinInstanceBuffersStorage.sizes[UU] = uU.sizes[UU]
+             for (const II in RI.data) WI.DsI(II, new Float32Array(RI.data[II]), RI.strides[II], !1), WI._userThinInstanceBuffersStorage.sizes[II] = RI.sizes[II]
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6017)

```diff
-           const uU = this.getVerticesData(yU.n.PositionKind);
+           const RI = this.getVerticesData(rI.i.PositionKind);
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6019` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6019) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6019)

```diff
-           UU._sourcePositions = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.PositionKind) || this.setVerticesData(yU.n.PositionKind, uU, !0)
+           II._sourcePositions = new Float32Array(RI), this.isVertexBufferUpdatable(rI.i.PositionKind) || this.setVerticesData(rI.i.PositionKind, RI, !0)
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6026` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6026) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6026)

```diff
-           const uU = this.getVerticesData(yU.n.NormalKind);
+           const RI = this.getVerticesData(rI.i.NormalKind);
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6028)

```diff
-           UU._sourceNormals = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.NormalKind) || this.setVerticesData(yU.n.NormalKind, uU, !0)
+           II._sourceNormals = new Float32Array(RI), this.isVertexBufferUpdatable(rI.i.NormalKind) || this.setVerticesData(rI.i.NormalKind, RI, !0)
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6034-L6038` → after: `L6034-L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6034-L6038) · [Before (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6034-L6038)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.vY().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.vY().getFrameId(), !this.isVerticesDataPresent(yU.n.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(yU.n.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(yU.n.MatricesWeightsKind)) return this;
-         const uU = this.isVerticesDataPresent(yU.n.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.rU().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.rU().getFrameId(), !this.isVerticesDataPresent(rI.i.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(rI.i.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(rI.i.MatricesWeightsKind)) return this;
+         const RI = this.isVerticesDataPresent(rI.i.NormalKind),
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6041-L6042` → after: `L6041-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6041-L6042) · [Before (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6041-L6042)

```diff
-           const UU = this.LJ.slice();
-           this.setPositionsForCPUSkinning(), this.LJ = UU
+           const II = this.HZ.slice();
+           this.setPositionsForCPUSkinning(), this.HZ = II
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6045` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6045) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6045)

```diff
-         let tU = this.getVerticesData(yU.n.PositionKind);
+         let WI = this.getVerticesData(rI.i.PositionKind);
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6048` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6048) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6048)

```diff
-         let aU = this.getVerticesData(yU.n.NormalKind);
+         let QI = this.getVerticesData(rI.i.NormalKind);
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6053-L6054` → after: `L6053-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6053-L6054) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6053-L6054)

```diff
-         const gU = this.getVerticesData(yU.n.MatricesIndicesKind),
-           pU = this.getVerticesData(yU.n.MatricesWeightsKind);
+         const TI = this.getVerticesData(rI.i.MatricesIndicesKind),
+           eI = this.getVerticesData(rI.i.MatricesWeightsKind);
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6057-L6058` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6057-L6058) · [Before (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6057-L6058)

```diff
-           NU = nU ? this.getVerticesData(yU.n.MatricesIndicesExtraKind) : null,
-           dU = nU ? this.getVerticesData(yU.n.MatricesWeightsExtraKind) : null,
+           MI = gI ? this.getVerticesData(rI.i.MatricesIndicesExtraKind) : null,
+           OI = gI ? this.getVerticesData(rI.i.MatricesWeightsExtraKind) : null,
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6060-L6062` → after: `L6060-L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6060-L6062) · [Before (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6060-L6062)

```diff
-           oU = PU.p.Zero(),
-           WU = new PU.e,
-           KU = new PU.e;
+           AI = pI.n.Zero(),
+           cI = new pI.c,
+           zI = new pI.c;
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6066) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6066)

```diff
-           for (xU = 0; xU < 4; xU++) UU = pU[LU + xU], UU > 0 && (PU.e.FromFloat32ArrayToRefScaled(AU, Math.floor(16 * gU[LU + xU]), UU, KU), WU.addToSelf(KU));
+           for (JI = 0; JI < 4; JI++) II = eI[qI + JI], II > 0 && (pI.c.FromFloat32ArrayToRefScaled(lI, Math.floor(16 * TI[qI + JI]), II, zI), cI.addToSelf(zI));
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6068-L6069` → after: `L6068-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6068-L6069) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6068-L6069)

```diff
-             for (xU = 0; xU < 4; xU++) UU = dU[LU + xU], UU > 0 && (PU.e.FromFloat32ArrayToRefScaled(AU, Math.floor(16 * NU[LU + xU]), UU, KU), WU.addToSelf(KU));
-           PU.p.TransformCoordinatesFromFloatsToRef(FU._sourcePositions[eU], FU._sourcePositions[eU + 1], FU._sourcePositions[eU + 2], WU, oU), oU.toArray(tU, eU), uU && (PU.p.TransformNormalFromFloatsToRef(FU._sourceNormals[eU], FU._sourceNormals[eU + 1], FU._sourceNormals[eU + 2 … [truncated]
+             for (JI = 0; JI < 4; JI++) II = OI[qI + JI], II > 0 && (pI.c.FromFloat32ArrayToRefScaled(lI, Math.floor(16 * MI[qI + JI]), II, zI), cI.addToSelf(zI));
+           pI.n.TransformCoordinatesFromFloatsToRef(sI._sourcePositions[XI], sI._sourcePositions[XI + 1], sI._sourcePositions[XI + 2], cI, AI), AI.toArray(WI, XI), RI && (pI.n.TransformNormalFromFloatsToRef(sI._sourceNormals[XI], sI._sourceNormals[XI + 1], sI._sourceNormals[XI + 2 … [truncated]
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6071` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6071) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6071)

```diff
-         return this.updateVerticesData(yU.n.PositionKind, tU), uU && this.updateVerticesData(yU.n.NormalKind, aU), this
+         return this.updateVerticesData(rI.i.PositionKind, WI), RI && this.updateVerticesData(rI.i.NormalKind, QI), this
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6077` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6077) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6077)

```diff
-           const UU = tU.nD().boundingBox;
+           const II = WI.kN().boundingBox;
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6084-L6085` → after: `L6084-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6084-L6085) · [Before (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6084-L6085)

```diff
-           min: PU.p.Zero(),
-           max: PU.p.Zero()
+           min: pI.n.Zero(),
+           max: pI.n.Zero()
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6090)

```diff
-         return PU.p.Center(uU.min, uU.max)
+         return pI.n.Center(RI.min, RI.max)
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6098` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6098) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6098)

```diff
-         return (0, sU.l)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !1))
+         return (0, SI.g)(PI._MergeMeshesCoroutine(II, RI, sI, WI, QI, TI, !1))
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6106)

```diff
-         return await (0, sU.i)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !0), (0, sU.c)())
+         return await (0, SI.f)(PI._MergeMeshesCoroutine(II, RI, sI, WI, QI, TI, !0), (0, SI.d)())
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6129` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6129) · [Before (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6129)

```diff
-           if (FU.JY) return kU.c.Warn("Cannot merge instance meshes."), null;
+           if (sI.PU) return VI.c.Warn("Cannot merge instance meshes."), null;
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6136-L6140` → after: `L6136-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6136-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6136-L6140) · [Before (L6136-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6136-L6140)

```diff
-                 if (uU instanceof QU.d) {
-                   for (let UU = 0; UU < uU.BFU.length; UU++) dU.indexOf(uU.BFU[UU]) < 0 && dU.push(uU.BFU[UU]);
-                   for (let tU = 0; tU < FU.LJ.length; tU++) AU.push(dU.indexOf(uU.BFU[FU.LJ[tU].materialIndex])), oU.push({
-                     start: UU + FU.LJ[tU].indexStart,
-                     count: FU.LJ[tU].indexCount
+                 if (RI instanceof FI.b) {
+                   for (let II = 0; II < RI.tsI.length; II++) OI.indexOf(RI.tsI[II]) < 0 && OI.push(RI.tsI[II]);
+                   for (let WI = 0; WI < sI.HZ.length; WI++) lI.push(OI.indexOf(RI.tsI[sI.HZ[WI].materialIndex])), AI.push({
+                     start: II + sI.HZ[WI].indexStart,
+                     count: sI.HZ[WI].indexCount
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6144-L6146` → after: `L6144-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6144-L6146) · [Before (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6144-L6146)

```diff
-                   for (let tU = 0; tU < FU.LJ.length; tU++) AU.push(dU.indexOf(uU)), oU.push({
-                     start: UU + FU.LJ[tU].indexStart,
-                     count: FU.LJ[tU].indexCount
+                   for (let WI = 0; WI < sI.HZ.length; WI++) lI.push(OI.indexOf(RI)), AI.push({
+                     start: II + sI.HZ[WI].indexStart,
+                     count: sI.HZ[WI].indexCount
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6150-L6152` → after: `L6150-L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6150-L6152) · [Before (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6150-L6152)

```diff
-                 for (let uU = 0; uU < FU.LJ.length; uU++) AU.push(0), oU.push({
-                   start: UU + FU.LJ[uU].indexStart,
-                   count: FU.LJ[uU].indexCount
+                 for (let RI = 0; RI < sI.HZ.length; RI++) lI.push(0), AI.push({
+                   start: II + sI.HZ[RI].indexStart,
+                   count: sI.HZ[RI].indexCount
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6187` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6187) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6187)

```diff
-         aU || (aU = new YU(NU.name + "_merged", NU.vY()));
+         QI || (QI = new PI(MI.name + "_merged", MI.rU()));
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6194-L6195` → after: `L6194-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6194-L6195) · [Before (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6194-L6195)

```diff
-           for (aU.releaseSubMeshes(), uU = 0; uU < oU.length;) SU.e.CreateFromIndices(0, oU[uU].start, oU[uU].count, aU, void 0, !1), uU++;
-           for (const UU of aU.LJ) UU.refreshBoundingInfo();
+           for (QI.releaseSubMeshes(), RI = 0; RI < AI.length;) ZI.b.CreateFromIndices(0, AI[RI].start, AI[RI].count, QI, void 0, !1), RI++;
+           for (const II of QI.HZ) II.refreshBoundingInfo();
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6199-L6201` → after: `L6199-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6199-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6199-L6201) · [Before (L6199-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6199-L6201)

```diff
-           const UU = new QU.d(NU.name + "_merged", NU.vY());
-           UU.BFU = dU;
-           for (let uU = 0; uU < aU.LJ.length; uU++) aU.LJ[uU].materialIndex = AU[uU];
+           const II = new FI.b(MI.name + "_merged", MI.rU());
+           II.tsI = OI;
+           for (let RI = 0; RI < QI.HZ.length; RI++) QI.HZ[RI].materialIndex = lI[RI];
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6206` → after: `L6206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6206) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6206)

```diff
-       hFU(UU) {
+       rsI(II) {
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6209` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6209) · [Before (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6209)

```diff
-       yFU(UU) {
+       jsI(II) {
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6220) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6220)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === ZU.c.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === LI.d.CounterClockWiseSideOrientation
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6223-L6224` → after: `L6223-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6223-L6224) · [Before (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6223-L6224)

```diff
-         const uU = this.vY();
-         return uU.forcePointsCloud ? ZU.c.PointFillMode : uU.forceWireframe ? ZU.c.WireFrameFillMode : this.overrideRenderingFillMode ?? UU
+         const RI = this.rU();
+         return RI.forcePointsCloud ? LI.d.PointFillMode : RI.forceWireframe ? LI.d.WireFrameFillMode : this.overrideRenderingFillMode ?? II
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6306` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6306) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6306)

```diff
-       throw (0, MU.i)("GroundMesh")
+       throw (0, BI.l)("GroundMesh")
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6308)

```diff
-       throw (0, MU.i)("GoldbergMesh")
+       throw (0, BI.l)("GoldbergMesh")
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6310` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6310) · [Before (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6310)

```diff
-       throw (0, MU.i)("LinesMesh")
+       throw (0, BI.l)("LinesMesh")
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6312)

```diff
-       throw (0, MU.i)("GreasedLineMesh")
+       throw (0, BI.l)("GreasedLineMesh")
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6314` → after: `L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6314) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6314)

```diff
-       throw (0, MU.i)("GreasedLineRibbonMesh")
+       throw (0, BI.l)("GreasedLineRibbonMesh")
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6316` → after: `L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6316) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6316)

```diff
-       throw (0, MU.i)("TrailMesh")
+       throw (0, BI.l)("TrailMesh")
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6318` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6318) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6318)

```diff
-       throw (0, MU.i)("GaussianSplattingMesh")
+       throw (0, BI.l)("GaussianSplattingMesh")
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6320` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6320) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6320)

```diff
-       throw (0, MU.i)("GaussianSplattingPartProxyMesh")
+       throw (0, BI.l)("GaussianSplattingPartProxyMesh")
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6322` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6322) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6322)

```diff
-       throw (0, MU.i)("GaussianSplattingCompoundMesh")
+       throw (0, BI.l)("GaussianSplattingCompoundMesh")
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6327-L6328` → after: `L6327-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6327-L6328) · [Before (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6327-L6328)

```diff
-       VU || (VU = !0, (0, BU.f)("BABYLON.Mesh", YU))
-     }(tU = YU.prototype).VV ?? (tU.VV = (0, MU.g)("Mesh", "VV")), (aU = YU.prototype).simplify ?? (aU.simplify = (0, MU.g)("Mesh", "simplify")), (gU = YU.prototype).thinInstanceAdd ?? (gU.thinInstanceAdd = (0, MU.g)("Mesh", "thinInstanceAdd")), (pU = YU.prototype).thinInstanceAdd … [truncated]
+       yI || (yI = !0, (0, DI.e)("BABYLON.Mesh", PI))
+     }(WI = PI.prototype).hG ?? (WI.hG = (0, BI.h)("Mesh", "hG")), (QI = PI.prototype).simplify ?? (QI.simplify = (0, BI.h)("Mesh", "simplify")), (TI = PI.prototype).thinInstanceAdd ?? (TI.thinInstanceAdd = (0, BI.h)("Mesh", "thinInstanceAdd")), (eI = PI.prototype).thinInstanceAdd … [truncated]
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6330)

```diff
-   44188: (UU, uU, FU) => {
+   44057: (II, RI, sI) => {
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6334-L6343` → after: `L6334-L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6334-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6334-L6343) · [Before (L6334-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6334-L6343)

```diff
-     var tU = FU(43768),
-       aU = FU(40401),
-       gU = FU(43903),
-       pU = FU(43658),
-       nU = FU(40516),
-       NU = FU(42047),
-       dU = FU(43775),
-       AU = FU(44185),
-       oU = FU(43815),
-       WU = FU(44068);
+     var WI = sI(43623),
+       QI = sI(40244),
+       TI = sI(43774),
+       eI = sI(43516),
+       gI = sI(40354),
+       MI = sI(41907),
+       OI = sI(43626),
+       lI = sI(44049),
+       AI = sI(43682),
+       cI = sI(43939);
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6350` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6350) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6350)

```diff
-           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, AU.g)(this._applyToCoroutine.bind(this)), this.uniqueId = UU._UniqueIdGenerator, UU._UniqueIdGenerator++
+           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, lI.e)(this._applyToCoroutine.bind(this)), this.uniqueId = II._UniqueIdGenerator, II._UniqueIdGenerator++
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6353-L6354` → after: `L6353-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6353-L6354) · [Before (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6353-L6354)

```diff
-           switch (UU.length || NU.c.Warn(`Setting vertex data kind '${uU}' with an empty array`), uU) {
-             case gU.n.PositionKind:
+           switch (II.length || MI.c.Warn(`Setting vertex data kind '${RI}' with an empty array`), RI) {
+             case TI.i.PositionKind:
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6357) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6357)

```diff
-             case gU.n.NormalKind:
+             case TI.i.NormalKind:
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6360` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6360) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6360)

```diff
-             case gU.n.TangentKind:
+             case TI.i.TangentKind:
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6363` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6363) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6363)

```diff
-             case gU.n.UVKind:
+             case TI.i.UVKind:
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6366)

```diff
-             case gU.n.UV2Kind:
+             case TI.i.UV2Kind:
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6369` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6369) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6369)

```diff
-             case gU.n.UV3Kind:
+             case TI.i.UV3Kind:
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6372` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6372) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6372)

```diff
-             case gU.n.UV4Kind:
+             case TI.i.UV4Kind:
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6375` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6375) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6375)

```diff
-             case gU.n.UV5Kind:
+             case TI.i.UV5Kind:
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6378) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6378)

```diff
-             case gU.n.UV6Kind:
+             case TI.i.UV6Kind:
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6381)

```diff
-             case gU.n.ColorKind:
+             case TI.i.ColorKind:
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6384` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6384) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6384)

```diff
-             case gU.n.MatricesIndicesKind:
+             case TI.i.MatricesIndicesKind:
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6387)

```diff
-             case gU.n.MatricesWeightsKind:
+             case TI.i.MatricesWeightsKind:
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6390` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6390) · [Before (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6390)

```diff
-             case gU.n.MatricesIndicesExtraKind:
+             case TI.i.MatricesIndicesExtraKind:
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6393) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6393)

```diff
-             case gU.n.MatricesWeightsExtraKind:
+             case TI.i.MatricesWeightsExtraKind:
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6411` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6411) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6411)

```diff
-           if (this.positions && (UU.setVerticesData(gU.n.PositionKind, this.positions, uU), FU && (yield)), this.normals && (UU.setVerticesData(gU.n.NormalKind, this.normals, uU), FU && (yield)), this.tangents && (UU.setVerticesData(gU.n.TangentKind, this.tangents, uU), FU && (yi … [truncated]
+           if (this.positions && (II.setVerticesData(TI.i.PositionKind, this.positions, RI), sI && (yield)), this.normals && (II.setVerticesData(TI.i.NormalKind, this.normals, RI), sI && (yield)), this.tangents && (II.setVerticesData(TI.i.TangentKind, this.tangents, RI), sI && (yi … [truncated]
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6413` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6413) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6413)

```diff
-             UU.setVerticesData(gU.n.ColorKind, this.colors, uU, tU), this.hasVertexAlpha && void 0 !== UU.hasVertexAlpha && (UU.hasVertexAlpha = !0), FU && (yield)
+             II.setVerticesData(TI.i.ColorKind, this.colors, RI, WI), this.hasVertexAlpha && void 0 !== II.hasVertexAlpha && (II.hasVertexAlpha = !0), sI && (yield)
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6415)

```diff
-           if (this.matricesIndices && (UU.setVerticesData(gU.n.MatricesIndicesKind, this.matricesIndices, uU), FU && (yield)), this.matricesWeights && (UU.setVerticesData(gU.n.MatricesWeightsKind, this.matricesWeights, uU), FU && (yield)), this.matricesIndicesExtra && (UU.setVert … [truncated]
+           if (this.matricesIndices && (II.setVerticesData(TI.i.MatricesIndicesKind, this.matricesIndices, RI), sI && (yield)), this.matricesWeights && (II.setVerticesData(TI.i.MatricesWeightsKind, this.matricesWeights, RI), sI && (yield)), this.matricesIndicesExtra && (II.setVert … [truncated]
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6417-L6418` → after: `L6417-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6417-L6418) · [Before (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6417-L6418)

```diff
-             uU.LJ = [];
-             for (const UU of this.materialInfos) new WU.e(UU.materialIndex, UU.verticesStart, UU.verticesCount, UU.indexStart, UU.indexCount, uU)
+             RI.HZ = [];
+             for (const II of this.materialInfos) new cI.b(II.materialIndex, II.verticesStart, II.verticesCount, II.indexStart, II.indexCount, RI)
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6423` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6423) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6423)

```diff
-           return this.positions && UU.updateVerticesData(gU.n.PositionKind, this.positions, uU, FU), this.normals && UU.updateVerticesData(gU.n.NormalKind, this.normals, uU, FU), this.tangents && UU.updateVerticesData(gU.n.TangentKind, this.tangents, uU, FU), this.uvs && UU.updat … [truncated]
+           return this.positions && II.updateVerticesData(TI.i.PositionKind, this.positions, RI, sI), this.normals && II.updateVerticesData(TI.i.NormalKind, this.normals, RI, sI), this.tangents && II.updateVerticesData(TI.i.TangentKind, this.tangents, RI, sI), this.uvs && II.updat … [truncated]
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6428-L6430` → after: `L6428-L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6428-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6428-L6430) · [Before (L6428-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6428-L6430)

```diff
-           const gU = aU.m.tL[0],
-             pU = aU.m.tL[1];
-           for (let nU = FU; nU < FU + tU; nU += 3) aU.p.FromArrayToRef(UU, nU, gU), aU.p.TransformCoordinatesToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z
+           const TI = QI.i.VJ[0],
+             eI = QI.i.VJ[1];
+           for (let gI = sI; gI < sI + WI; gI += 3) QI.n.FromArrayToRef(II, gI, TI), QI.n.TransformCoordinatesToRef(TI, RI, eI), II[gI] = eI.x, II[gI + 1] = eI.y, II[gI + 2] = eI.z
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6435-L6437` → after: `L6435-L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6435-L6437) · [Before (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6435-L6437)

```diff
-           const gU = aU.m.tL[0],
-             pU = aU.m.tL[1];
-           for (let nU = FU; nU < FU + tU; nU += 3) aU.p.FromArrayToRef(UU, nU, gU), aU.p.TransformNormalToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z
+           const TI = QI.i.VJ[0],
+             eI = QI.i.VJ[1];
+           for (let gI = sI; gI < sI + WI; gI += 3) QI.n.FromArrayToRef(II, gI, TI), QI.n.TransformNormalToRef(TI, RI, eI), II[gI] = eI.x, II[gI + 1] = eI.y, II[gI + 2] = eI.z
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6442-L6444` → after: `L6442-L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6442-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6442-L6444) · [Before (L6442-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6442-L6444)

```diff
-           const gU = aU.m.Vector4[0],
-             pU = aU.m.Vector4[1];
-           for (let nU = FU; nU < FU + tU; nU += 4) aU.s.FromArrayToRef(UU, nU, gU), aU.s.TransformNormalToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z, UU[nU + 3] = pU.w
+           const TI = QI.i.Vector4[0],
+             eI = QI.i.Vector4[1];
+           for (let gI = sI; gI < sI + WI; gI += 4) QI.r.FromArrayToRef(II, gI, TI), QI.r.TransformNormalToRef(TI, RI, eI), II[gI] = eI.x, II[gI + 1] = eI.y, II[gI + 2] = eI.z, II[gI + 3] = eI.w
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6482) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6482)

```diff
-           return (0, AU.l)(this._mergeCoroutine(void 0, gU, uU, !1, FU, tU, aU))
+           return (0, lI.g)(this._mergeCoroutine(void 0, TI, RI, !1, sI, WI, QI))
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6554` → after: `L6554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6554) · [Before (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6554)

```diff
-           return this.indices = WU, this.positions = UU._MergeElement(gU.n.PositionKind, AU.positions, uU, FU.map((UU => [UU.vertexData.positions, UU.transform]))), aU && (yield), AU.normals && (this.normals = UU._MergeElement(gU.n.NormalKind, AU.normals, uU, FU.map((UU => [UU.ve … [truncated]
+           return this.indices = cI, this.positions = II._MergeElement(TI.i.PositionKind, lI.positions, RI, sI.map((II => [II.vertexData.positions, II.transform]))), QI && (yield), lI.normals && (this.normals = II._MergeElement(TI.i.NormalKind, lI.normals, RI, sI.map((II => [II.ve … [truncated]
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6561` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6561) · [Before (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6561)

```diff
-             NU = uU === gU.n.PositionKind ? UU._TransformVector3Coordinates : uU === gU.n.NormalKind ? UU._TransformVector3Normals : uU === gU.n.TangentKind ? UU._TransformVector4Normals : () => {};
+             MI = RI === TI.i.PositionKind ? II._TransformVector3Coordinates : RI === TI.i.NormalKind ? II._TransformVector3Normals : RI === TI.i.TangentKind ? II._TransformVector4Normals : () => {};
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6581` → after: `L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6581) · [Before (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6581)

```diff
-           if (!this.positions) throw new oU.f("Positions are required", oU.e.MeshInvalidPositionsError);
+           if (!this.positions) throw new AI.d("Positions are required", AI.c.MeshInvalidPositionsError);
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6583` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6583) · [Before (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6583)

```diff
-               const FU = (0, gU.j)(UU);
+               const sI = (0, TI.f)(II);
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6587` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6587) · [Before (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6587)

```diff
-             uU = UU(gU.n.PositionKind, this.positions),
+             RI = II(TI.i.PositionKind, this.positions),
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6592` → after: `L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6592) · [Before (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6592)

```diff
-           this.normals && FU(gU.n.NormalKind, this.normals), this.tangents && FU(gU.n.TangentKind, this.tangents), this.uvs && FU(gU.n.UVKind, this.uvs), this.uvs2 && FU(gU.n.UV2Kind, this.uvs2), this.uvs3 && FU(gU.n.UV3Kind, this.uvs3), this.uvs4 && FU(gU.n.UV4Kind, this.uvs4),  … [truncated]
+           this.normals && sI(TI.i.NormalKind, this.normals), this.tangents && sI(TI.i.TangentKind, this.tangents), this.uvs && sI(TI.i.UVKind, this.uvs), this.uvs2 && sI(TI.i.UV2Kind, this.uvs2), this.uvs3 && sI(TI.i.UV3Kind, this.uvs3), this.uvs4 && sI(TI.i.UV4Kind, this.uvs4),  … [truncated]
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6623` → after: `L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6623) · [Before (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6623)

```diff
-           if (uU.isVerticesDataPresent(gU.n.PositionKind) && (aU.positions = uU.getVerticesData(gU.n.PositionKind, FU, tU)), uU.isVerticesDataPresent(gU.n.NormalKind) && (aU.normals = uU.getVerticesData(gU.n.NormalKind, FU, tU)), uU.isVerticesDataPresent(gU.n.TangentKind) && (aU. … [truncated]
+           if (RI.isVerticesDataPresent(TI.i.PositionKind) && (QI.positions = RI.getVerticesData(TI.i.PositionKind, sI, WI)), RI.isVerticesDataPresent(TI.i.NormalKind) && (QI.normals = RI.getVerticesData(TI.i.NormalKind, sI, WI)), RI.isVerticesDataPresent(TI.i.TangentKind) && (QI. … [truncated]
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6625-L6626` → after: `L6625-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6625-L6626) · [Before (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6625-L6626)

```diff
-               pU = UU.getVertexBuffer(gU.n.ColorKind),
-               nU = UU.getVerticesData(gU.n.ColorKind, FU, tU);
+               eI = II.getVertexBuffer(TI.i.ColorKind),
+               gI = II.getVerticesData(TI.i.ColorKind, sI, WI);
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6632` → after: `L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6632) · [Before (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6632)

```diff
-               if (4 !== pU.getSize()) throw new Error(`Unexpected number of color components: ${pU.getSize()}`);
+               if (4 !== eI.getSize()) throw new Error(`Unexpected number of color components: ${eI.getSize()}`);
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6636` → after: `L6636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6636) · [Before (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6636)

```diff
-           return uU.isVerticesDataPresent(gU.n.MatricesIndicesKind) && (aU.matricesIndices = uU.getVerticesData(gU.n.MatricesIndicesKind, FU, tU)), uU.isVerticesDataPresent(gU.n.MatricesWeightsKind) && (aU.matricesWeights = uU.getVerticesData(gU.n.MatricesWeightsKind, FU, tU)), u … [truncated]
+           return RI.isVerticesDataPresent(TI.i.MatricesIndicesKind) && (QI.matricesIndices = RI.getVerticesData(TI.i.MatricesIndicesKind, sI, WI)), RI.isVerticesDataPresent(TI.i.MatricesWeightsKind) && (QI.matricesWeights = RI.getVerticesData(TI.i.MatricesWeightsKind, sI, WI)), R … [truncated]
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6639` → after: `L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6639) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6639)

```diff
-           throw (0, pU.i)("ribbonBuilder")
+           throw (0, eI.l)("ribbonBuilder")
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6642) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6642)

```diff
-           throw (0, pU.i)("boxBuilder")
+           throw (0, eI.l)("boxBuilder")
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6645) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6645)

```diff
-           throw (0, pU.i)("tiledBoxBuilder")
+           throw (0, eI.l)("tiledBoxBuilder")
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6648` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6648) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6648)

```diff
-           throw (0, pU.i)("tiledPlaneBuilder")
+           throw (0, eI.l)("tiledPlaneBuilder")
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6651` → after: `L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6651) · [Before (L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6651)

```diff
-           throw (0, pU.i)("sphereBuilder")
+           throw (0, eI.l)("sphereBuilder")
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6654` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6654) · [Before (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6654)

```diff
-           throw (0, pU.i)("cylinderBuilder")
+           throw (0, eI.l)("cylinderBuilder")
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6657` → after: `L6657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6657) · [Before (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6657)

```diff
-           throw (0, pU.i)("torusBuilder")
+           throw (0, eI.l)("torusBuilder")
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6660` → after: `L6660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6660) · [Before (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6660)

```diff
-           throw (0, pU.i)("linesBuilder")
+           throw (0, eI.l)("linesBuilder")
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6663` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6663) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6663)

```diff
-           throw (0, pU.i)("linesBuilder")
+           throw (0, eI.l)("linesBuilder")
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6666` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6666) · [Before (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6666)

```diff
-           throw (0, pU.i)("groundBuilder")
+           throw (0, eI.l)("groundBuilder")
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6669` → after: `L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6669) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6669)

```diff
-           throw (0, pU.i)("groundBuilder")
+           throw (0, eI.l)("groundBuilder")
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6672` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6672) · [Before (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6672)

```diff
-           throw (0, pU.i)("groundBuilder")
+           throw (0, eI.l)("groundBuilder")
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6675` → after: `L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6675) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6675)

```diff
-           throw (0, pU.i)("planeBuilder")
+           throw (0, eI.l)("planeBuilder")
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6678` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6678) · [Before (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6678)

```diff
-           throw (0, pU.i)("discBuilder")
+           throw (0, eI.l)("discBuilder")
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6681` → after: `L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6681) · [Before (L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6681)

```diff
-           throw (0, pU.i)("polygonBuilder")
+           throw (0, eI.l)("polygonBuilder")
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6684` → after: `L6684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6684) · [Before (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6684)

```diff
-           throw (0, pU.i)("icoSphereBuilder")
+           throw (0, eI.l)("icoSphereBuilder")
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6687` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6687) · [Before (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6687)

```diff
-           throw (0, pU.i)("polyhedronBuilder")
+           throw (0, eI.l)("polyhedronBuilder")
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6690-L6691` → after: `L6690-L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6690-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6690-L6691) · [Before (L6690-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6690-L6691)

```diff
-           arguments.length > 0 && void 0 !== arguments[0] || aU.p.Up();
-           throw (0, pU.i)("capsuleBuilder")
+           arguments.length > 0 && void 0 !== arguments[0] || QI.n.Up();
+           throw (0, eI.l)("capsuleBuilder")
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6694` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6694) · [Before (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6694)

```diff
-           throw (0, pU.i)("torusKnotBuilder")
+           throw (0, eI.l)("torusKnotBuilder")
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6704` → after: `L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6704) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6704)

```diff
-           tU && (hU = !!tU.facetNormals, EU = !!tU.facetPositions, yU = !!tU.facetPartitioning, zU = !0 === tU.useRightHandedSystem ? -1 : 1, JU = tU.ratio || 0, cU = !!tU.depthSort, SU = tU.distanceTo, cU && void 0 === SU && (SU = aU.p.Zero()));
+           WI && (vI = !!WI.facetNormals, KI = !!WI.facetPositions, rI = !!WI.facetPartitioning, jI = !0 === WI.useRightHandedSystem ? -1 : 1, nI = WI.ratio || 0, dI = !!WI.depthSort, ZI = WI.distanceTo, dI && void 0 === ZI && (ZI = QI.n.Zero()));
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6733)

```diff
-               UU.ind = 3 * gU, UU.sqDistance = aU.p.DistanceSquared(tU.facetPositions[gU], SU)
+               II.ind = 3 * TI, II.sqDistance = QI.n.DistanceSquared(WI.facetPositions[TI], ZI)
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6762` → after: `L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6762) · [Before (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6762)

```diff
-               for (nU = nU || new aU.s(0, 0, 1, 1), NU = NU || new aU.s(0, 0, 1, 1), xU = 0, oU = 0; oU < KU / 2; oU++) pU[xU] = nU.x + (nU.z - nU.x) * pU[xU], pU[xU + 1] = nU.y + (nU.w - nU.y) * pU[xU + 1], pU[xU + KU] = NU.x + (NU.z - NU.x) * pU[xU + KU], pU[xU + KU + 1] = NU.y … [truncated]
+               for (gI = gI || new QI.r(0, 0, 1, 1), MI = MI || new QI.r(0, 0, 1, 1), JI = 0, AI = 0; AI < zI / 2; AI++) eI[JI] = gI.x + (gI.z - gI.x) * eI[JI], eI[JI + 1] = gI.y + (gI.w - gI.y) * eI[JI + 1], eI[JI + zI] = MI.x + (MI.z - MI.x) * eI[JI + zI], eI[JI + zI + 1] = MI.y … [truncated]
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6770` → after: `L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6770) · [Before (L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6770)

```diff
-           tU && FU.set(tU, gU.n.PositionKind);
+           WI && sI.set(WI, TI.i.PositionKind);
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6772` → after: `L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6772) · [Before (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6772)

```diff
-           aU && FU.set(aU, gU.n.NormalKind);
+           QI && sI.set(QI, TI.i.NormalKind);
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6774` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6774) · [Before (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6774)

```diff
-           pU && FU.set(pU, gU.n.TangentKind);
+           eI && sI.set(eI, TI.i.TangentKind);
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6776` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6776) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6776)

```diff
-           NU && FU.set(NU, gU.n.UVKind);
+           MI && sI.set(MI, TI.i.UVKind);
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6778` → after: `L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6778) · [Before (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6778)

```diff
-           dU && FU.set(dU, gU.n.UV2Kind);
+           OI && sI.set(OI, TI.i.UV2Kind);
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6780` → after: `L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6780) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6780)

```diff
-           AU && FU.set(AU, gU.n.UV3Kind);
+           lI && sI.set(lI, TI.i.UV3Kind);
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6782` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6782) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6782)

```diff
-           oU && FU.set(oU, gU.n.UV4Kind);
+           AI && sI.set(AI, TI.i.UV4Kind);
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6784` → after: `L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6784) · [Before (L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6784)

```diff
-           WU && FU.set(WU, gU.n.UV5Kind);
+           cI && sI.set(cI, TI.i.UV5Kind);
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6786` → after: `L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6786) · [Before (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6786)

```diff
-           xU && FU.set(xU, gU.n.UV6Kind);
+           JI && sI.set(JI, TI.i.UV6Kind);
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6788` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6788) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6788)

```diff
-           LU && (FU.set(nU.e.CheckColors4(LU, tU.length / 3), gU.n.ColorKind), void 0 !== uU.hasVertexAlpha && (FU.hasVertexAlpha = uU.hasVertexAlpha));
+           qI && (sI.set(gI.f.CheckColors4(qI, WI.length / 3), TI.i.ColorKind), void 0 !== RI.hasVertexAlpha && (sI.hasVertexAlpha = RI.hasVertexAlpha));
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6790) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6790)

```diff
-           eU && FU.set(eU, gU.n.MatricesIndicesKind);
+           XI && sI.set(XI, TI.i.MatricesIndicesKind);
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6792` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6792) · [Before (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6792)

```diff
-           bU && FU.set(bU, gU.n.MatricesWeightsKind);
+           wI && sI.set(wI, TI.i.MatricesWeightsKind);
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6811` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6811) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6811)

```diff
-         uU = [dU.i.filter((function() {
+         RI = [OI.f.filter((function() {
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6813` → after: `L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6813) · [Before (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6813)

```diff
-         }))], FU = [dU.i.filter((function() {
+         }))], sI = [OI.f.filter((function() {
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6815` → after: `L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6815) · [Before (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6815)

```diff
-         }))], xU = [dU.i.filter((function() {
+         }))], JI = [OI.f.filter((function() {
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6817` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6817) · [Before (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6817)

```diff
-         }))], LU = [dU.i.filter((function() {
+         }))], qI = [OI.f.filter((function() {
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6819` → after: `L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6819) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6819)

```diff
-         }))], (0, tU.j)(UU, null, uU, {
+         }))], (0, WI.k)(II, null, RI, {
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6829` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6829) · [Before (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6829)

```diff
-         }, null, eU), (0, tU.j)(UU, null, FU, {
+         }, null, XI), (0, WI.k)(II, null, sI, {
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6839` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6839) · [Before (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6839)

```diff
-         }, null, eU), (0, tU.j)(UU, null, xU, {
+         }, null, XI), (0, WI.k)(II, null, JI, {
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6849` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6849) · [Before (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6849)

```diff
-         }, null, eU), (0, tU.j)(UU, null, LU, {
+         }, null, XI), (0, WI.k)(II, null, qI, {
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6868-L6873` → after: `L6868-L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6868-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6868-L6873) · [Before (L6868-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6868-L6873)

```diff
-   44266: (UU, uU, FU) => {
-     var tU = FU(40401),
-       aU = FU(42047),
-       gU = FU(44078),
-       pU = FU(44183),
-       nU = FU(43903);
+   44127: (II, RI, sI) => {
+     var WI = sI(40244),
+       QI = sI(41907),
+       TI = sI(43951),
+       eI = sI(44045),
+       gI = sI(43774);
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6882` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6882) · [Before (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6882)

```diff
-       FU.xFU(Number.POSITIVE_INFINITY), tU.xFU(Number.NEGATIVE_INFINITY);
+       sI.qsI(Number.POSITIVE_INFINITY), WI.qsI(Number.NEGATIVE_INFINITY);
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6896-L6897` → after: `L6896-L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6896-L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/313.js#L6896-L6897) · [Before (L6896-L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/313.js#L6896-L6897)

```diff
-       const pU = tU.m.tL[7],
-         nU = tU.m.tL[8];
+       const eI = WI.i.VJ[7],
+         gI = WI.i.VJ[8];
```
