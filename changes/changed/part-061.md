# Changed — Bundle Modifications Report (Part 061 / 137)

- **Updated at**: `2026-12-31T03:58 JST`
- **Part**: `61 / 137` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 060](part-060.md) · [Part 062 →](part-062.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (2246 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1535. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22628` → after: `L22628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22628) · [Before (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22628)

```diff
-         super(mm, Qm), this._internalMeshDataInfo = new xx, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new mx, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+         super(DD, aD), this._internalMeshDataInfo = new DE, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new dD, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
```

#### 1536. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22636` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22636) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22636)

```diff
-         Om && this._copySource(Om, nm, gm, Ym), null !== xm && (this.parent = xm), this._instanceDataStorage.hardwareInstancedRendering = this.mD().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = mm => {
+         kD && this._copySource(kD, TD, vD, nD), null !== ED && (this.parent = ED), this._instanceDataStorage.hardwareInstancedRendering = this.bV().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = DD => {
```

#### 1537. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22647` → after: `L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22647) · [Before (L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22647)

```diff
-         am.parent = mm || this.parent, am.position = this.position.clone(), am.Vy = this.Vy.clone(), this.rotationQuaternion ? am.rotationQuaternion = this.rotationQuaternion.clone() : am.rotation = this.rotation.clone(), Qm && Qm(this, am);
+         cD.parent = DD || this.parent, cD.position = this.position.clone(), cD.ey = this.ey.clone(), this.rotationQuaternion ? cD.rotationQuaternion = this.rotationQuaternion.clone() : cD.rotation = this.rotation.clone(), aD && aD(this, cD);
```

#### 1538. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22666-L22667` → after: `L22666-L22667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22666-L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22666-L22667) · [Before (L22666-L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22666-L22667)

```diff
-             const mm = this.sxm(),
-               Qm = this.getVerticesData(Fm.j.PositionKind);
+             const DD = this.uaD(),
+               aD = this.getVerticesData(SD.h.PositionKind);
```

#### 1539. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22684` → after: `L22684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22684) · [Before (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22684)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((xm, Qm) => xm.distanceOrScreenCoverage < Qm.distanceOrScreenCoverage ? mm : xm.distanceOrScreenCoverage > Qm.distanceOrScreenCoverage ? -mm : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((ED, aD) => ED.distanceOrScreenCoverage < aD.distanceOrScreenCoverage ? DD : ED.distanceOrScreenCoverage > aD.distanceOrScreenCoverage ? -DD : 0))
```

#### 1540. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22687` → after: `L22687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22687) · [Before (L22687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22687)

```diff
-         if (xm && xm._masterMesh) return Pm.c.Warn("You cannot use a mesh as LOD level twice"), this;
+         if (ED && ED._masterMesh) return eD.b.Warn("You cannot use a mesh as LOD level twice"), this;
```

#### 1541. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22708` → after: `L22708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22708) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22708)

```diff
-           Xm = mm.mode === cm.d.ORTHOGRAPHIC_CAMERA ? mm.minZ : am.centerWorld.subtract(mm.globalPosition).length();
+           mD = DD.mode === sD.e.ORTHOGRAPHIC_CAMERA ? DD.minZ : cD.centerWorld.subtract(DD.globalPosition).length();
```

#### 1542. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22773-L22774` → after: `L22773-L22774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22773-L22774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22773-L22774) · [Before (L22773-L22774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22773-L22774)

```diff
-       sxm(mm, xm) {
-         return this._geometry ? this._geometry.sxm(mm, xm) : []
+       uaD(DD, ED) {
+         return this._geometry ? this._geometry.uaD(DD, ED) : []
```

#### 1543. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22784` → after: `L22784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22784) · [Before (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22784)

```diff
-         if (!this.uxm || 0 === this.uxm.length) return !0;
+         if (!this.dED || 0 === this.dED.length) return !0;
```

#### 1544. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22786-L22787` → after: `L22786-L22787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22786-L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22786-L22787) · [Before (L22786-L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22786-L22787)

```diff
-         const Qm = this.mD(),
-           am = this.Vxm(),
+         const aD = this.bV(),
+           cD = this.ZED(),
```

#### 1545. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22793-L22794` → after: `L22793-L22794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22793-L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22793-L22794) · [Before (L22793-L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22793-L22794)

```diff
-             for (const gm of this.uxm) {
-               const mm = gm.fxm();
+             for (const vD of this.dED) {
+               const DD = vD.SaD();
```

#### 1546. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22811-L22812` → after: `L22811-L22812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22811-L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22811-L22812) · [Before (L22811-L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22811-L22812)

```diff
-                 for (const xm of this.uxm)
-                   if (!mm.isReady(xm, Xm, xm.fxm()?.needAlphaBlendingForMesh(this) ?? !1)) return Qm.currentRenderPassId = nm, !1
+                 for (const ED of this.dED)
+                   if (!DD.isReady(ED, mD, ED.SaD()?.needAlphaBlendingForMesh(this) ?? !1)) return aD.currentRenderPassId = TD, !1
```

#### 1547. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22842` → after: `L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22842) · [Before (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22842)

```diff
-           xm = this.Vxm().getRenderId();
+           ED = this.ZED().getRenderId();
```

#### 1548. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22867` → after: `L22867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22867) · [Before (L22867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22867)

```diff
-         mm = "object" === typeof xm ? xm : {
+         DD = "object" === typeof ED ? ED : {
```

#### 1549. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22872` → after: `L22872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22872) · [Before (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22872)

```diff
-         return this._refreshBoundingInfo(this._getData(mm, null, Fm.j.PositionKind), am), this
+         return this._refreshBoundingInfo(this._getData(DD, null, SD.h.PositionKind), cD), this
```

#### 1550. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22876-L22878` → after: `L22876-L22878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22876-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22876-L22878) · [Before (L22876-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22876-L22878)

```diff
-         if (!xm || !this.sxm()) return null;
-         if (this.uxm && this.uxm.length > 0) {
-           const Qm = this.sxm();
+         if (!ED || !this.uaD()) return null;
+         if (this.dED && this.dED.length > 0) {
+           const aD = this.uaD();
```

#### 1551. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22884` → after: `L22884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22884) · [Before (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22884)

```diff
-             for (const mm of this.uxm) {
+             for (const DD of this.dED) {
```

#### 1552. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22894` → after: `L22894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22894) · [Before (L22894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22894)

```diff
-           if (!Xm) return this.uxm[0]
+           if (!mD) return this.dED[0]
```

#### 1553. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22896` → after: `L22896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22896) · [Before (L22896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22896)

```diff
-         return this.releaseSubMeshes(), new Vm.d(0, 0, xm, 0, this.getTotalIndices() || (this.isUnIndexed ? xm : 0), this)
+         return this.releaseSubMeshes(), new FD.b(0, 0, ED, 0, this.getTotalIndices() || (this.isUnIndexed ? ED : 0), this)
```

#### 1554. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22905` → after: `L22905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22905) · [Before (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22905)

```diff
-         for (let Xm = 0; Xm < mm && !(am >= xm); Xm++) Vm.d.CreateFromIndices(0, am, am + Qm >= xm ? xm - am : Qm, this, void 0, !1), am += Qm;
+         for (let mD = 0; mD < DD && !(cD >= ED); mD++) FD.b.CreateFromIndices(0, cD, cD + aD >= ED ? ED - cD : aD, this, void 0, !1), cD += aD;
```

#### 1555. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22913` → after: `L22913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22913) · [Before (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22913)

```diff
-           const am = new bm.d;
+           const cD = new CD.b;
```

#### 1556. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22915` → after: `L22915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22915) · [Before (L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22915)

```diff
-           const Xm = this.Vxm();
+           const mD = this.ZED();
```

#### 1557. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22938` → after: `L22938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22938) · [Before (L22938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22938)

```diff
-         const Qm = this.getVerticesData(Fm.j.PositionKind);
+         const aD = this.getVerticesData(SD.h.PositionKind);
```

#### 1558. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22940-L22942` → after: `L22940-L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22940-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22940-L22942) · [Before (L22940-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22940-L22942)

```diff
-         if (mm(Qm), this.updateVerticesData(Fm.j.PositionKind, Qm, !1, !1), xm) {
-           const mm = this.sxm(),
-             xm = this.getVerticesData(Fm.j.NormalKind);
+         if (DD(aD), this.updateVerticesData(SD.h.PositionKind, aD, !1, !1), ED) {
+           const DD = this.uaD(),
+             ED = this.getVerticesData(SD.h.NormalKind);
```

#### 1559. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22944` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22944) · [Before (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22944)

```diff
-           bm.d.ComputeNormals(Qm, mm, xm), this.updateVerticesData(Fm.j.NormalKind, xm, !1, !1)
+           CD.b.ComputeNormals(aD, DD, ED), this.updateVerticesData(SD.h.NormalKind, ED, !1, !1)
```

#### 1560. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22958` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22958) · [Before (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22958)

```diff
-         Xm || (Xm = new km(km.RandomId(), this.Vxm(), void 0, void 0, this)), Xm.setIndexBuffer(mm, xm, Qm, am)
+         mD || (mD = new AD(AD.RandomId(), this.ZED(), void 0, void 0, this)), mD.setIndexBuffer(DD, ED, aD, cD)
```

#### 1561. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22966` → after: `L22966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22966) · [Before (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22966)

```diff
-           const am = new bm.d;
+           const cD = new CD.b;
```

#### 1562. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22968` → after: `L22968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22968) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22968)

```diff
-           const Xm = this.Vxm();
+           const mD = this.ZED();
```

#### 1563. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22983` → after: `L22983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22983) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22983)

```diff
-         const Xm = this.Vxm().mD();
+         const mD = this.ZED().bV();
```

#### 1564. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22986` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22986) · [Before (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22986)

```diff
-           if (this._getRenderingFillMode(Qm) === Sm.c.WireFrameFillMode) Om = mm._getLinesIndexBuffer(this.sxm(), Xm);
+           if (this._getRenderingFillMode(aD) === ND.b.WireFrameFillMode) kD = DD._getLinesIndexBuffer(this.uaD(), mD);
```

#### 1565. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22989` → after: `L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22989) · [Before (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22989)

```diff
-           case Sm.c.PointFillMode:
+           case ND.b.PointFillMode:
```

#### 1566. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22992-L22993` → after: `L22992-L22993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22992-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22992-L22993) · [Before (L22992-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22992-L22993)

```diff
-           case Sm.c.WireFrameFillMode:
-             Om = mm._getLinesIndexBuffer(this.sxm(), Xm);
+           case ND.b.WireFrameFillMode:
+             kD = DD._getLinesIndexBuffer(this.uaD(), mD);
```

#### 1567. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22996` → after: `L22996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L22996) · [Before (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L22996)

```diff
-           case Sm.c.TriangleFillMode:
+           case ND.b.TriangleFillMode:
```

#### 1568. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23016` → after: `L23016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23016) · [Before (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23016)

```diff
-         const am = this.Vxm().mD(),
+         const cD = this.ZED().bV(),
```

#### 1569. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23019` → after: `L23019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23019) · [Before (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23019)

```diff
-         return this._unIndexed && xm !== Sm.c.WireFrameFillMode || xm == Sm.c.PointFillMode ? am.drawArraysType(xm, mm.verticesStart, mm.verticesCount, this.forcedInstanceCount || Qm) : xm == Sm.c.WireFrameFillMode ? am.drawElementsType(xm, 0, mm._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && ED !== ND.b.WireFrameFillMode || ED == ND.b.PointFillMode ? cD.drawArraysType(ED, DD.verticesStart, DD.verticesCount, this.forcedInstanceCount || aD) : ED == ND.b.WireFrameFillMode ? cD.drawElementsType(ED, 0, DD._linesIndexCount, this.forcedInst … [truncated]
```

#### 1570. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23040` → after: `L23040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23040) · [Before (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23040)

```diff
-         const am = this.Vxm(),
+         const cD = this.ZED(),
```

#### 1571. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23068-L23069` → after: `L23068-L23069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23068-L23069) · [Before (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23068-L23069)

```diff
-             this._scene.needsPreviousWorldMatrices && (cm.masterMeshPreviousWorldMatrix ? (cm.masterMeshPreviousWorldMatrix.copyToArray(Ym.instancesPreviousData, bm), cm.masterMeshPreviousWorldMatrix.Dmm(xm)) : (cm.masterMeshPreviousWorldMatrix = xm.clone(), cm.masterMeshPrevious … [truncated]
-             const mm = xm.bxm();
+             this._scene.needsPreviousWorldMatrices && (sD.masterMeshPreviousWorldMatrix ? (sD.masterMeshPreviousWorldMatrix.copyToArray(nD.instancesPreviousData, CD), sD.masterMeshPreviousWorldMatrix.ODD(ED)) : (sD.masterMeshPreviousWorldMatrix = ED.clone(), sD.masterMeshPrevious … [truncated]
+             const DD = ED.gED();
```

#### 1572. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23073` → after: `L23073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23073) · [Before (L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23073)

```diff
-             if (ax.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && mm.fxm()?.needAlphaBlendingForMesh(mm.getRenderingMesh())) {
+             if (aE.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && DD.SaD()?.needAlphaBlendingForMesh(DD.getRenderingMesh())) {
```

#### 1573. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23077` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23077) · [Before (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23077)

```diff
-                 Qm._distanceToCamera = Km.n.Distance(Qm.getBoundingInfo().boundingSphere.centerWorld, mm)
+                 aD._distanceToCamera = ID.p.Distance(aD.getBoundingInfo().boundingSphere.centerWorld, DD)
```

#### 1574. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23084-L23085` → after: `L23084-L23085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23084-L23085) · [Before (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23084-L23085)

```diff
-               Qm.copyToArray(Ym.instancesData, bm), this._scene.needsPreviousWorldMatrices && (xm._previousWorldMatrix ? (xm._previousWorldMatrix.copyToArray(Ym.instancesPreviousData, bm), xm._previousWorldMatrix.Dmm(Qm)) : (xm._previousWorldMatrix = Qm.clone(), xm._previousWorld … [truncated]
-               const am = Qm.bxm();
+               aD.copyToArray(nD.instancesData, CD), this._scene.needsPreviousWorldMatrices && (ED._previousWorldMatrix ? (ED._previousWorldMatrix.copyToArray(nD.instancesPreviousData, CD), ED._previousWorldMatrix.ODD(aD)) : (ED._previousWorldMatrix = aD.clone(), ED._previousWorld … [truncated]
+               const cD = aD.gED();
```

#### 1575. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23092` → after: `L23092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23092) · [Before (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23092)

```diff
-           if (ym && ym.dispose(), em && em.dispose(), ym = new Fm.c(am, Ym.instancesData, !0, 16, !1, !0), Ym.instancesBuffer = ym, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (uD && uD.dispose(), yD && yD.dispose(), uD = new SD.e(cD, nD.instancesData, !0, 16, !1, !0), nD.instancesBuffer = uD, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 1576. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23097` → after: `L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23097) · [Before (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23097)

```diff
-               vertexArrayObjects: this.mD().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.bV().getCaps().vertexArrayObject ? {} : void 0
```

#### 1577. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23104` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23104) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23104)

```diff
-           mm.world0 = ym.createVertexBuffer("world0", 0, 4), mm.world1 = ym.createVertexBuffer("world1", 4, 4), mm.world2 = ym.createVertexBuffer("world2", 8, 4), mm.world3 = ym.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (em = new Fm.c(am, Ym.i … [truncated]
+           DD.world0 = uD.createVertexBuffer("world0", 0, 4), DD.world1 = uD.createVertexBuffer("world1", 4, 4), DD.world2 = uD.createVertexBuffer("world2", 8, 4), DD.world3 = uD.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (yD = new SD.e(cD, nD.i … [truncated]
```

#### 1578. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23106` → after: `L23106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23106) · [Before (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23106)

```diff
-         this._processInstancedBuffers(nm, Dm), Om && void 0 !== Xm && (this.Vxm()._activeIndices.addCount(mm.indexCount * Vm, !1), am._currentDrawContext && (am._currentDrawContext.useInstancing = !0), this._bind(mm, Om, Xm), this._draw(mm, Xm, Vm)), !this._scene.needsPreviousWor … [truncated]
+         this._processInstancedBuffers(TD, jD), kD && void 0 !== mD && (this.ZED()._activeIndices.addCount(DD.indexCount * FD, !1), cD._currentDrawContext && (cD._currentDrawContext.useInstancing = !0), this._bind(DD, kD, mD), this._draw(DD, mD, FD)), !this._scene.needsPreviousWor … [truncated]
```

#### 1579. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23119` → after: `L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23119) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23119)

```diff
-         this.Vxm()._activeIndices.addCount(mm.indexCount * Xm, !1), am._currentDrawContext && (am._currentDrawContext.useInstancing = !0), this._bind(mm, Qm, xm), this._draw(mm, xm, Xm), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData & … [truncated]
+         this.ZED()._activeIndices.addCount(DD.indexCount * mD, !1), cD._currentDrawContext && (cD._currentDrawContext.useInstancing = !0), this._bind(DD, aD, ED), this._draw(DD, ED, mD), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData & … [truncated]
```

#### 1580. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23123-L23124` → after: `L23123-L23124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23123-L23124) · [Before (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23123-L23124)

```diff
-         const Ym = this.Vxm(),
-           cm = Ym.mD();
+         const nD = this.ZED(),
+           sD = nD.bV();
```

#### 1581. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23175-L23176` → after: `L23175-L23176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23175-L23176) · [Before (L23175-L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23175-L23176)

```diff
-         if (this.uxm) {
-           for (let mm = 0; mm < this.uxm.length; mm++) this._getInstancesRenderList(mm);
+         if (this.dED) {
+           for (let DD = 0; DD < this.dED.length; DD++) this._getInstancesRenderList(DD);
```

#### 1582. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23189` → after: `L23189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23189) · [Before (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23189)

```diff
-         const Om = this._scene.mD(),
+         const kD = this._scene.bV(),
```

#### 1583. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23193-L23194` → after: `L23193-L23194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23193-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23193-L23194) · [Before (L23193-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23193-L23194)

```diff
-           for (let gm = 0; gm < this.uxm.length; gm++) {
-             const mm = this.uxm[gm];
+           for (let vD = 0; vD < this.dED.length; vD++) {
+             const DD = this.dED[vD];
```

#### 1584. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23200-L23201` → after: `L23200-L23201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23200-L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23200-L23201) · [Before (L23200-L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23200-L23201)

```diff
-         if (!this.uxm) return this;
-         for (const mm of this.uxm) this.render(mm, !1);
+         if (!this.dED) return this;
+         for (const DD of this.dED) this.render(DD, !1);
```

#### 1585. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23205-L23206` → after: `L23205-L23206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23205-L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23205-L23206) · [Before (L23205-L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23205-L23206)

```diff
-         const am = this.Vxm(),
-           Xm = am.mD();
+         const cD = this.ZED(),
+           mD = cD.bV();
```

#### 1586. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23221` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23221) · [Before (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23221)

```diff
-           bm = mm.fxm();
+           CD = DD.SaD();
```

#### 1587. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23237` → after: `L23237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23237) · [Before (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23237)

```diff
-               Xm.setAlphaMode(void 0 !== Qm ? Qm : 2, !1, xm)
+               mD.setAlphaMode(void 0 !== aD ? aD : 2, !1, ED)
```

#### 1588. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23251` → after: `L23251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23251) · [Before (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23251)

```diff
-           Pm = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), mm < 0 && (Pm = Pm === Sm.c.ClockWiseSideOrientation ? Sm.c.CounterClockWiseSideOrientation : Sm.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Pm
+           eD = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), DD < 0 && (eD = eD === ND.b.ClockWiseSideOrientation ? ND.b.CounterClockWiseSideOrientation : ND.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = eD
```

#### 1589. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23261` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23261) · [Before (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23261)

```diff
-           Tm.b._BindAttachmentsForEffect(Xm, Dm) && (!Jm.backFaceCulling && Jm.separateCullingPass && (Xm.setState(!0, Jm.zOffset, !1, !tm, Jm.cullBackFaces, Jm.stencil, Jm.zOffsetUnits), this._processRendering(this, mm, Dm, Am, Ym, em, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           GD.e._BindAttachmentsForEffect(mD, jD) && (!WD.backFaceCulling && WD.separateCullingPass && (mD.setState(!0, WD.zOffset, !1, !bD, WD.cullBackFaces, WD.stencil, WD.zOffsetUnits), this._processRendering(this, DD, jD, wD, nD, yD, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 1590. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23263` → after: `L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23263) · [Before (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23263)

```diff
-           Tm.b._RestoreAttachments(Xm)
+           GD.e._RestoreAttachments(mD)
```

#### 1591. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23275` → after: `L23275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23275) · [Before (L23275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23275)

```diff
-         const Xm = mm.fxm();
+         const mD = DD.SaD();
```

#### 1592. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23286` → after: `L23286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23286) · [Before (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23286)

```diff
-         if (void 0 !== cm && cm !== om.e.OCCLUSION_TYPE_NONE || !Xm._canBindRunFollower(Qm, am, this, mm, nm)) return !1;
+         if (void 0 !== sD && sD !== PD.b.OCCLUSION_TYPE_NONE || !mD._canBindRunFollower(aD, cD, this, DD, TD)) return !1;
```

#### 1593. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23301` → after: `L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23301) · [Before (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23301)

```diff
-               am.setAlphaMode(void 0 !== mm ? mm : 2, !1, Vm)
+               cD.setAlphaMode(void 0 !== DD ? DD : 2, !1, FD)
```

#### 1594. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23306` → after: `L23306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23306) · [Before (L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23306)

```diff
-           mm < 0 && (xm = xm === Sm.c.ClockWiseSideOrientation ? Sm.c.CounterClockWiseSideOrientation : Sm.c.ClockWiseSideOrientation), Ym._effectiveSideOrientation = xm
+           DD < 0 && (ED = ED === ND.b.ClockWiseSideOrientation ? ND.b.CounterClockWiseSideOrientation : ND.b.ClockWiseSideOrientation), nD._effectiveSideOrientation = ED
```

#### 1595. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23313` → after: `L23313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23313) · [Before (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23313)

```diff
-         this.isVerticesDataPresent(Fm.j.MatricesWeightsKind) && (this.isVerticesDataPresent(Fm.j.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(SD.h.MatricesWeightsKind) && (this.isVerticesDataPresent(SD.h.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 1596. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23316` → after: `L23316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23316) · [Before (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23316)

```diff
-         const mm = this.getVerticesData(Fm.j.MatricesWeightsKind),
+         const DD = this.getVerticesData(SD.h.MatricesWeightsKind),
```

#### 1597. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23326` → after: `L23326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23326) · [Before (L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23326)

```diff
-         this.setVerticesData(Fm.j.MatricesWeightsKind, mm)
+         this.setVerticesData(SD.h.MatricesWeightsKind, DD)
```

#### 1598. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23329-L23330` → after: `L23329-L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23329-L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23329-L23330) · [Before (L23329-L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23329-L23330)

```diff
-         const mm = this.getVerticesData(Fm.j.MatricesWeightsExtraKind),
-           xm = this.getVerticesData(Fm.j.MatricesWeightsKind),
+         const DD = this.getVerticesData(SD.h.MatricesWeightsExtraKind),
+           ED = this.getVerticesData(SD.h.MatricesWeightsKind),
```

#### 1599. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23340` → after: `L23340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23340) · [Before (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23340)

```diff
-         this.setVerticesData(Fm.j.MatricesWeightsKind, xm), this.setVerticesData(Fm.j.MatricesWeightsKind, mm)
+         this.setVerticesData(SD.h.MatricesWeightsKind, ED), this.setVerticesData(SD.h.MatricesWeightsKind, DD)
```

#### 1600. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23343-L23344` → after: `L23343-L23344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23343-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23343-L23344) · [Before (L23343-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23343-L23344)

```diff
-         const mm = this.getVerticesData(Fm.j.MatricesWeightsExtraKind),
-           xm = this.getVerticesData(Fm.j.MatricesWeightsKind);
+         const DD = this.getVerticesData(SD.h.MatricesWeightsExtraKind),
+           ED = this.getVerticesData(SD.h.MatricesWeightsKind);
```

#### 1601. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23375-L23376` → after: `L23375-L23376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23375-L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23375-L23376) · [Before (L23375-L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23375-L23376)

```diff
-           Km = this.getVerticesData(Fm.j.MatricesIndicesKind),
-           ym = this.getVerticesData(Fm.j.MatricesIndicesExtraKind);
+           ID = this.getVerticesData(SD.h.MatricesIndicesKind),
+           uD = this.getVerticesData(SD.h.MatricesIndicesExtraKind);
```

#### 1602. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23390` → after: `L23390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23390) · [Before (L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23390)

```diff
-         const mm = this.Vxm();
+         const DD = this.ZED();
```

#### 1603. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23403` → after: `L23403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23403) · [Before (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23403)

```diff
-             mm.removePendingData(this), mm.Pxm || Pm.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Qm}`)
+             DD.removePendingData(this), DD.DaD || eD.b.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${aD}`)
```

#### 1604. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23411` → after: `L23411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23411) · [Before (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23411)

```diff
-         const xm = this.Vxm().materials;
+         const ED = this.ZED().materials;
```

#### 1605. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23415` → after: `L23415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23415) · [Before (L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23415)

```diff
-         const am = this.Vxm().multiMaterials;
+         const cD = this.ZED().multiMaterials;
```

#### 1606. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23425-L23426` → after: `L23425-L23426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23425-L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23425-L23426) · [Before (L23425-L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23425-L23426)

```diff
-         if (!this.isVerticesDataPresent(Fm.j.PositionKind)) return this;
-         const xm = this.uxm.splice(0);
+         if (!this.isVerticesDataPresent(SD.h.PositionKind)) return this;
+         const ED = this.dED.splice(0);
```

#### 1607. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23428-L23429` → after: `L23428-L23429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23428-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23428-L23429) · [Before (L23428-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23428-L23429)

```diff
-         let Qm = this.getVerticesData(Fm.j.PositionKind);
-         const am = Km.n.Zero();
+         let aD = this.getVerticesData(SD.h.PositionKind);
+         const cD = ID.p.Zero();
```

#### 1608. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23431-L23434` → after: `L23431-L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23431-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23431-L23434) · [Before (L23431-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23431-L23434)

```diff
-         for (Xm = 0; Xm < Qm.length; Xm += 3) Km.n.TransformCoordinatesFromFloatsToRef(Qm[Xm], Qm[Xm + 1], Qm[Xm + 2], mm, am).toArray(Qm, Xm);
-         if (this.setVerticesData(Fm.j.PositionKind, Qm, this.getVertexBuffer(Fm.j.PositionKind).isUpdatable()), this.isVerticesDataPresent(Fm.j.NormalKind)) {
-           for (Qm = this.getVerticesData(Fm.j.NormalKind), Xm = 0; Xm < Qm.length; Xm += 3) Km.n.TransformNormalFromFloatsToRef(Qm[Xm], Qm[Xm + 1], Qm[Xm + 2], mm, am).normalize().toArray(Qm, Xm);
-           this.setVerticesData(Fm.j.NormalKind, Qm, this.getVertexBuffer(Fm.j.NormalKind).isUpdatable())
+         for (mD = 0; mD < aD.length; mD += 3) ID.p.TransformCoordinatesFromFloatsToRef(aD[mD], aD[mD + 1], aD[mD + 2], DD, cD).toArray(aD, mD);
+         if (this.setVerticesData(SD.h.PositionKind, aD, this.getVertexBuffer(SD.h.PositionKind).isUpdatable()), this.isVerticesDataPresent(SD.h.NormalKind)) {
+           for (aD = this.getVerticesData(SD.h.NormalKind), mD = 0; mD < aD.length; mD += 3) ID.p.TransformNormalFromFloatsToRef(aD[mD], aD[mD + 1], aD[mD + 2], DD, cD).normalize().toArray(aD, mD);
+           this.setVerticesData(SD.h.NormalKind, aD, this.getVertexBuffer(SD.h.NormalKind).isUpdatable())
```

#### 1609. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23436-L23438` → after: `L23436-L23438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23436-L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23436-L23438) · [Before (L23436-L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23436-L23438)

```diff
-         if (this.isVerticesDataPresent(Fm.j.TangentKind)) {
-           for (Qm = this.getVerticesData(Fm.j.TangentKind), Xm = 0; Xm < Qm.length; Xm += 4) Km.n.TransformNormalFromFloatsToRef(Qm[Xm], Qm[Xm + 1], Qm[Xm + 2], mm, am).normalize().toArray(Qm, Xm);
-           this.setVerticesData(Fm.j.TangentKind, Qm, this.getVertexBuffer(Fm.j.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(SD.h.TangentKind)) {
+           for (aD = this.getVerticesData(SD.h.TangentKind), mD = 0; mD < aD.length; mD += 4) ID.p.TransformNormalFromFloatsToRef(aD[mD], aD[mD + 1], aD[mD + 2], DD, cD).normalize().toArray(aD, mD);
+           this.setVerticesData(SD.h.TangentKind, aD, this.getVertexBuffer(SD.h.TangentKind).isUpdatable())
```

#### 1610. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23440` → after: `L23440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23440) · [Before (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23440)

```diff
-         return mm.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.uxm = xm, this
+         return DD.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.dED = ED, this
```

#### 1611. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23462` → after: `L23462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23462) · [Before (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23462)

```diff
-           return Qx.source = this, Qx.doNotCloneChildren = Qm.doNotCloneChildren, Qx.clonePhysicsImpostor = Qm.clonePhysicsImpostor, Qx.cloneThinInstances = Qm.cloneThinInstances, new ax(mm, this.Vxm(), Qx)
+           return EE.source = this, EE.doNotCloneChildren = aD.doNotCloneChildren, EE.clonePhysicsImpostor = aD.clonePhysicsImpostor, EE.cloneThinInstances = aD.cloneThinInstances, new aE(DD, this.ZED(), EE)
```

#### 1612. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23464` → after: `L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23464) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23464)

```diff
-         return new ax(mm, this.Vxm(), xm, this, Qm, am)
+         return new aE(DD, this.ZED(), ED, this, aD, cD)
```

#### 1613. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23478` → after: `L23478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23478) · [Before (L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23478)

```diff
-           const mm = this.Vxm().meshes;
+           const DD = this.ZED().meshes;
```

#### 1614. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23492-L23493` → after: `L23492-L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23492-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23492-L23493) · [Before (L23492-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23492-L23493)

```diff
-         const cm = this.Vxm();
-         return (0, Om.q)(mm, (mm => {
+         const sD = this.ZED();
+         return (0, kD.j)(DD, (DD => {
```

#### 1615. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23496` → after: `L23496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23496) · [Before (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23496)

```diff
-             cm = this.mD().createCanvas(Om, Ym).getContext("2d");
+             sD = this.bV().createCanvas(kD, nD).getContext("2d");
```

#### 1616. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23504-L23511` → after: `L23504-L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23504-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23504-L23511) · [Before (L23504-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23504-L23511)

```diff
-         if (!this.isVerticesDataPresent(Fm.j.PositionKind) || !this.isVerticesDataPresent(Fm.j.NormalKind) || !this.isVerticesDataPresent(Fm.j.UVKind)) return Pm.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const Ym = this.getVerticesData(Fm.j.PositionKind, !0, !0),
-           cm = this.getVerticesData(Fm.j.NormalKind),
-           ym = this.getVerticesData(Fm.j.UVKind);
-         let em = Km.n.Zero();
-         const Vm = Km.n.Zero(),
-           Dm = Km.m.Zero();
-         Om = Om || Km.m.Zero(), nm = nm || new Km.m(1, 1);
+         if (!this.isVerticesDataPresent(SD.h.PositionKind) || !this.isVerticesDataPresent(SD.h.NormalKind) || !this.isVerticesDataPresent(SD.h.UVKind)) return eD.b.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const nD = this.getVerticesData(SD.h.PositionKind, !0, !0),
+           sD = this.getVerticesData(SD.h.NormalKind),
+           uD = this.getVerticesData(SD.h.UVKind);
+         let yD = ID.p.Zero();
+         const FD = ID.p.Zero(),
+           jD = ID.o.Zero();
+         kD = kD || ID.o.Zero(), TD = TD || new ID.o(1, 1);
```

#### 1617. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23513` → after: `L23513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23513) · [Before (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23513)

```diff
-           Km.n.FromArrayToRef(Ym, Fm, em), Km.n.FromArrayToRef(cm, Fm, Vm), Km.m.FromArrayToRef(ym, Fm / 3 * 2, Dm);
+           ID.p.FromArrayToRef(nD, SD, yD), ID.p.FromArrayToRef(sD, SD, FD), ID.o.FromArrayToRef(uD, SD / 3 * 2, jD);
```

#### 1618. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23518` → after: `L23518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23518) · [Before (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23518)

```diff
-         return bm.d.ComputeNormals(Ym, this.sxm(), cm), gm ? (this.setVerticesData(Fm.j.PositionKind, Ym), this.setVerticesData(Fm.j.NormalKind, cm), this.setVerticesData(Fm.j.UVKind, ym)) : (this.updateVerticesData(Fm.j.PositionKind, Ym), this.updateVerticesData(Fm.j.NormalKind, … [truncated]
+         return CD.b.ComputeNormals(nD, this.uaD(), sD), vD ? (this.setVerticesData(SD.h.PositionKind, nD), this.setVerticesData(SD.h.NormalKind, sD), this.setVerticesData(SD.h.UVKind, uD)) : (this.updateVerticesData(SD.h.PositionKind, nD), this.updateVerticesData(SD.h.NormalKind, … [truncated]
```

#### 1619. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23525-L23527` → after: `L23525-L23527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23525-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23525-L23527) · [Before (L23525-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23525-L23527)

```diff
-           const nm = Km.n.FromArray(xm, 3 * mm[Om]),
-             gm = Km.n.FromArray(xm, 3 * mm[Om + 1]),
-             Ym = Km.n.FromArray(xm, 3 * mm[Om + 2]),
+           const TD = ID.p.FromArray(ED, 3 * DD[kD]),
+             vD = ID.p.FromArray(ED, 3 * DD[kD + 1]),
+             nD = ID.p.FromArray(ED, 3 * DD[kD + 2]),
```

#### 1620. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23530` → after: `L23530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23530) · [Before (L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23530)

```diff
-             em = Km.n.Normalize(Km.n.Cross(cm, ym));
+             yD = ID.p.Normalize(ID.p.Cross(sD, uD));
```

#### 1621. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23539` → after: `L23539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23539) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23539)

```diff
-           Qm = this.sxm(!1, !0),
+           aD = this.uaD(!1, !0),
```

#### 1622. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23549` → after: `L23549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23549) · [Before (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23549)

```diff
-           nm = this.geometry ? this.uxm.slice(0) : [];
+           TD = this.geometry ? this.dED.slice(0) : [];
```

#### 1623. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23554-L23556` → after: `L23554-L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23554-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23554-L23556) · [Before (L23554-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23554-L23556)

```diff
-           if (mm && gm === Fm.j.NormalKind) {
-             const mm = this._getFlattenedNormals(Qm, am[Fm.j.PositionKind]);
-             this.setVerticesData(Fm.j.NormalKind, mm, xm.isUpdatable(), Om)
+           if (DD && vD === SD.h.NormalKind) {
+             const DD = this._getFlattenedNormals(aD, cD[SD.h.PositionKind]);
+             this.setVerticesData(SD.h.NormalKind, DD, ED.isUpdatable(), kD)
```

#### 1624. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23563` → after: `L23563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23563) · [Before (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23563)

```diff
-             am.Uxm(Xm(Om, 3));
+             cD.FaD(mD(kD, 3));
```

#### 1625. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23579` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23579) · [Before (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23579)

```diff
-           Vm.d.AddToMesh(gm.materialIndex, gm.indexStart, gm.indexCount, gm.indexStart, gm.indexCount, this).setBoundingInfo(mm)
+           FD.b.AddToMesh(vD.materialIndex, vD.indexStart, vD.indexCount, vD.indexStart, vD.indexCount, this).setBoundingInfo(DD)
```

#### 1626. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23591` → after: `L23591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23591) · [Before (L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23591)

```diff
-         const xm = bm.d.ExtractFromMesh(this);
+         const ED = CD.b.ExtractFromMesh(this);
```

#### 1627. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23593` → after: `L23593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23593) · [Before (L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23593)

```diff
-         if (mm && this.isVerticesDataPresent(Fm.j.NormalKind) && xm.normals) {
+         if (DD && this.isVerticesDataPresent(SD.h.NormalKind) && ED.normals) {
```

#### 1628. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23595` → after: `L23595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23595) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23595)

```diff
-           this.setVerticesData(Fm.j.NormalKind, xm.normals, this.isVertexBufferUpdatable(Fm.j.NormalKind))
+           this.setVerticesData(SD.h.NormalKind, ED.normals, this.isVertexBufferUpdatable(SD.h.NormalKind))
```

#### 1629. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23600` → after: `L23600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23600) · [Before (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23600)

```diff
-           this.setIndices(xm.indices, null, this.isVertexBufferUpdatable(Fm.j.PositionKind), !0)
+           this.setIndices(ED.indices, null, this.isVertexBufferUpdatable(SD.h.PositionKind), !0)
```

#### 1630. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23606` → after: `L23606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23606) · [Before (L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23606)

```diff
-         const xm = bm.d.ExtractFromMesh(this),
+         const ED = CD.b.ExtractFromMesh(this),
```

#### 1631. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23617-L23619` → after: `L23617-L23619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23617-L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23617-L23619) · [Before (L23617-L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23617-L23619)

```diff
-           const ym = new Km.n(0, 0, 0),
-             em = new Km.n(0, 0, 0),
-             bm = new Km.m(0, 0),
+           const uD = new ID.p(0, 0, 0),
+             yD = new ID.p(0, 0, 0),
+             CD = new ID.o(0, 0),
```

#### 1632. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23645-L23646` → after: `L23645-L23646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23645-L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23645-L23646) · [Before (L23645-L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23645-L23646)

```diff
-           xm.indices = Vm, xm.applyToMesh(this, this.isVertexBufferUpdatable(Fm.j.PositionKind))
-         } else Pm.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
+           ED.indices = FD, ED.applyToMesh(this, this.isVertexBufferUpdatable(SD.h.PositionKind))
+         } else eD.b.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
```

#### 1633. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23649` → after: `L23649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23649) · [Before (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23649)

```diff
-         const mm = bm.d.ExtractFromMesh(this),
+         const DD = CD.b.ExtractFromMesh(this),
```

#### 1634. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23658` → after: `L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23658) · [Before (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23658)

```diff
-         if (void 0 === Qm || void 0 === am || null === Qm || null === am) Pm.c.Warn("VertexData contains empty entries");
+         if (void 0 === aD || void 0 === cD || null === aD || null === cD) eD.b.Warn("VertexData contains empty entries");
```

#### 1635. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23699` → after: `L23699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23699) · [Before (L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23699)

```diff
-           bm.d.ComputeNormals(cm, Km, om), mm.positions = cm, mm.indices = Km, mm.normals = om, null !== xm && void 0 !== xm && (mm.uvs = ym), null !== Xm && void 0 !== Xm && (mm.colors = em), null !== Om && void 0 !== Om && (mm.matricesIndices = Vm), null !== nm && void 0 !== nm … [truncated]
+           CD.b.ComputeNormals(sD, ID, PD), DD.positions = sD, DD.indices = ID, DD.normals = PD, null !== ED && void 0 !== ED && (DD.uvs = uD), null !== mD && void 0 !== mD && (DD.colors = yD), null !== kD && void 0 !== kD && (DD.matricesIndices = FD), null !== TD && void 0 !== TD … [truncated]
```

#### 1636. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23703` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23703) · [Before (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23703)

```diff
-         throw (0, jm.j)("InstancedMesh")
+         throw (0, hD.m)("InstancedMesh")
```

#### 1637. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23706` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23706) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23706)

```diff
-         throw (0, jm.j)("PhysicsImpostor")
+         throw (0, hD.m)("PhysicsImpostor")
```

#### 1638. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23719-L23720` → after: `L23719-L23720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23719-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23719-L23720) · [Before (L23719-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23719-L23720)

```diff
-         const xm = this.sxm(),
-           Qm = this.getVerticesData(Fm.j.PositionKind);
+         const ED = this.uaD(),
+           aD = this.getVerticesData(SD.h.PositionKind);
```

#### 1639. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23723` → after: `L23723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23723) · [Before (L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23723)

```diff
-         for (let Xm = 0; Xm < Qm.length; Xm += 3) am.push(Km.n.FromArray(Qm, Xm));
+         for (let mD = 0; mD < aD.length; mD += 3) cD.push(ID.p.FromArray(aD, mD));
```

#### 1640. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23725` → after: `L23725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23725) · [Before (L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23725)

```diff
-         return Xm.b.SyncAsyncForLoop(am.length, 40, (mm => {
+         return mD.c.SyncAsyncForLoop(cD.length, 40, (DD => {
```

#### 1641. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23737-L23738` → after: `L23737-L23738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23737-L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23737-L23738) · [Before (L23737-L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23737-L23738)

```diff
-           const Qm = this.uxm.slice(0);
-           this.setIndices(xm), this.uxm = Qm, mm && mm(this)
+           const aD = this.dED.slice(0);
+           this.setIndices(ED), this.dED = aD, DD && DD(this)
```

#### 1642. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23743` → after: `L23743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23743) · [Before (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23743)

```diff
-         mm.name = this.name, mm.id = this.id, mm.uniqueId = this.uniqueId, mm.type = this.getClassName(), gm.b && gm.b.HasTags(this) && (mm.tags = gm.b.GetTags(this)), mm.position = this.position.bxm(), this.rotationQuaternion ? mm.rotationQuaternion = this.rotationQuaternion.bxm … [truncated]
+         DD.name = this.name, DD.id = this.id, DD.uniqueId = this.uniqueId, DD.type = this.getClassName(), vD.e && vD.e.HasTags(this) && (DD.tags = vD.e.GetTags(this)), DD.position = this.position.gED(), this.rotationQuaternion ? DD.rotationQuaternion = this.rotationQuaternion.gED … [truncated]
```

#### 1643. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23745-L23749` → after: `L23745-L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23745-L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23745-L23749) · [Before (L23745-L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23745-L23749)

```diff
-         if (xm && this.uxm) {
-           mm.geometryUniqueId = xm.uniqueId, mm.geometryId = xm.id, mm.uxm = [];
-           for (let xm = 0; xm < this.uxm.length; xm++) {
-             const Qm = this.uxm[xm];
-             mm.uxm.push({
+         if (ED && this.dED) {
+           DD.geometryUniqueId = ED.uniqueId, DD.geometryId = ED.id, DD.dED = [];
+           for (let ED = 0; ED < this.dED.length; ED++) {
+             const aD = this.dED[ED];
+             DD.dED.push({
```

#### 1644. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23758` → after: `L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23758) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23758)

```diff
-         if (this.material ? this.material.doNotSerialize || (mm.materialUniqueId = this.material.uniqueId, mm.materialId = this.material.id) : (this.material = null, mm.materialUniqueId = this._scene.defaultMaterial.uniqueId, mm.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (DD.materialUniqueId = this.material.uniqueId, DD.materialId = this.material.id) : (this.material = null, DD.materialUniqueId = this._scene.defaultMaterial.uniqueId, DD.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 1645. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23760` → after: `L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23760) · [Before (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23760)

```diff
-           xm && (mm.physicsMass = xm.getParam("WY"), mm.physicsFriction = xm.getParam("friction"), mm.physicsRestitution = xm.getParam("WY"), mm.physicsImpostor = xm.type)
+           ED && (DD.physicsMass = ED.getParam("Rn"), DD.physicsFriction = ED.getParam("friction"), DD.physicsRestitution = ED.getParam("Rn"), DD.physicsImpostor = ED.type)
```

#### 1646. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23771` → after: `L23771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23771) · [Before (L23771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23771)

```diff
-             mw: xm.mw,
+             KJ: ED.KJ,
```

#### 1647. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23773-L23774` → after: `L23773-L23774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23773-L23774) · [Before (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23773-L23774)

```diff
-             position: xm.position.bxm(),
-             Vy: xm.Vy.bxm()
+             position: ED.position.gED(),
+             ey: ED.ey.gED()
```

#### 1648. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23776` → after: `L23776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23776) · [Before (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23776)

```diff
-           if (xm.parent && xm.parent._serializeAsParent(am), xm.rotationQuaternion ? am.rotationQuaternion = xm.rotationQuaternion.bxm() : xm.rotation && (am.rotation = xm.rotation.bxm()), this.Vxm()._getComponent(qm.e.NAME_PHYSICSENGINE)) {
+           if (ED.parent && ED.parent._serializeAsParent(cD), ED.rotationQuaternion ? cD.rotationQuaternion = ED.rotationQuaternion.gED() : ED.rotation && (cD.rotation = ED.rotation.gED()), this.ZED()._getComponent(YD.d.NAME_PHYSICSENGINE)) {
```

#### 1649. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23778` → after: `L23778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23778) · [Before (L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23778)

```diff
-             mm && (am.physicsMass = mm.getParam("WY"), am.physicsFriction = mm.getParam("friction"), am.physicsRestitution = mm.getParam("WY"), am.physicsImpostor = mm.type)
+             DD && (cD.physicsMass = DD.getParam("Rn"), cD.physicsFriction = DD.getParam("friction"), cD.physicsRestitution = DD.getParam("Rn"), cD.physicsImpostor = DD.type)
```

#### 1650. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23780` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23780) · [Before (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23780)

```diff
-           xm.metadata && (am.metadata = xm.metadata), xm.actionManager && (am.actions = xm.actionManager.serialize(xm.name)), mm.instances.push(am), im.d.AppendSerializedAnimations(xm, am), am.iy = xm.serializeAnimationRanges()
+           ED.metadata && (cD.metadata = ED.metadata), ED.actionManager && (cD.actions = ED.actionManager.serialize(ED.name)), DD.instances.push(cD), fD.c.AppendSerializedAnimations(ED, cD), cD.zy = ED.serializeAnimationRanges()
```

#### 1651. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23796` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23796) · [Before (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23796)

```diff
-         return im.d.AppendSerializedAnimations(this, mm), mm.iy = this.serializeAnimationRanges(), mm.layerMask = this.layerMask, mm.alphaIndex = this.alphaIndex, mm.hasVertexAlpha = this.hasVertexAlpha, mm.overlayAlpha = this.overlayAlpha, mm.overlayColor = this.overlayColor.bxm … [truncated]
+         return fD.c.AppendSerializedAnimations(this, DD), DD.zy = this.serializeAnimationRanges(), DD.layerMask = this.layerMask, DD.alphaIndex = this.alphaIndex, DD.hasVertexAlpha = this.hasVertexAlpha, DD.overlayAlpha = this.overlayAlpha, DD.overlayColor = this.overlayColor.gED … [truncated]
```

#### 1652. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23803` → after: `L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23803) · [Before (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23803)

```diff
-           if (mm.vertexCount !== this.getTotalVertices()) return Pm.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (DD.vertexCount !== this.getTotalVertices()) return eD.b.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
```

#### 1653. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23808-L23809` → after: `L23808-L23809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23808-L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23808-L23809) · [Before (L23808-L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23808-L23809)

```diff
-             if (!am) return void Pm.c.Error("Invalid morph target. Target must have positions.");
-             this.geometry.setVerticesData(Fm.j.PositionKind + xm, am, !1, 3);
+             if (!cD) return void eD.b.Error("Invalid morph target. Target must have positions.");
+             this.geometry.setVerticesData(SD.h.PositionKind + ED, cD, !1, 3);
```

#### 1654. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23811` → after: `L23811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23811) · [Before (L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23811)

```diff
-             Xm && this.geometry.setVerticesData(Fm.j.NormalKind + xm, Xm, !1, 3);
+             mD && this.geometry.setVerticesData(SD.h.NormalKind + ED, mD, !1, 3);
```

#### 1655. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23813` → after: `L23813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23813) · [Before (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23813)

```diff
-             Om && this.geometry.setVerticesData(Fm.j.TangentKind + xm, Om, !1, 3);
+             kD && this.geometry.setVerticesData(SD.h.TangentKind + ED, kD, !1, 3);
```

#### 1656. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23815` → after: `L23815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23815) · [Before (L23815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23815)

```diff
-             nm && this.geometry.setVerticesData(Fm.j.UVKind + "_" + xm, nm, !1, 2);
+             TD && this.geometry.setVerticesData(SD.h.UVKind + "_" + ED, TD, !1, 2);
```

#### 1657. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23817` → after: `L23817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23817) · [Before (L23817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23817)

```diff
-             gm && this.geometry.setVerticesData(Fm.j.UV2Kind + "_" + xm, gm, !1, 2);
+             vD && this.geometry.setVerticesData(SD.h.UV2Kind + "_" + ED, vD, !1, 2);
```

#### 1658. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23819` → after: `L23819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23819) · [Before (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23819)

```diff
-             Ym && this.geometry.setVerticesData(Fm.j.ColorKind + xm, Ym, !1, 4)
+             nD && this.geometry.setVerticesData(SD.h.ColorKind + ED, nD, !1, 4)
```

#### 1659. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23823` → after: `L23823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23823) · [Before (L23823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23823)

```diff
-           for (; this.geometry.isVerticesDataPresent(Fm.j.PositionKind + mm);) this.geometry.removeVerticesData(Fm.j.PositionKind + mm), this.geometry.isVerticesDataPresent(Fm.j.NormalKind + mm) && this.geometry.removeVerticesData(Fm.j.NormalKind + mm), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(SD.h.PositionKind + DD);) this.geometry.removeVerticesData(SD.h.PositionKind + DD), this.geometry.isVerticesDataPresent(SD.h.NormalKind + DD) && this.geometry.removeVerticesData(SD.h.NormalKind + DD), this.geometry.isVerticesDa … [truncated]
```

#### 1660. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23828` → after: `L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23828) · [Before (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23828)

```diff
-         if (mm.type && "LinesMesh" === mm.type ? am = ax._LinesMeshParser(mm, xm) : mm.type && "GroundMesh" === mm.type ? am = ax._GroundMeshParser(mm, xm) : mm.type && "GoldbergMesh" === mm.type ? am = ax._GoldbergMeshParser(mm, xm) : mm.type && "GreasedLineMesh" === mm.type ? a … [truncated]
+         if (DD.type && "LinesMesh" === DD.type ? cD = aE._LinesMeshParser(DD, ED) : DD.type && "GroundMesh" === DD.type ? cD = aE._GroundMeshParser(DD, ED) : DD.type && "GoldbergMesh" === DD.type ? cD = aE._GoldbergMeshParser(DD, ED) : DD.type && "GreasedLineMesh" === DD.type ? c … [truncated]
```

#### 1661. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23834` → after: `L23834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23834) · [Before (L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23834)

```diff
-           em.c.ParseAnimationRanges(am, mm, xm)
+           yD.d.ParseAnimationRanges(cD, DD, ED)
```

#### 1662. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23844` → after: `L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23844) · [Before (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23844)

```diff
-             if (Qm.id && (Xm.id = Qm.id), gm.b && (Qm.tags ? gm.b.AddTagsTo(Xm, Qm.tags) : gm.b.AddTagsTo(Xm, mm.tags)), Xm.position = Km.n.FromArray(Qm.position), void 0 !== Qm.metadata && (Xm.metadata = Qm.metadata), void 0 !== Qm.parentId && (Xm._waitingParentId = Qm.parentId) … [truncated]
+             if (aD.id && (mD.id = aD.id), vD.e && (aD.tags ? vD.e.AddTagsTo(mD, aD.tags) : vD.e.AddTagsTo(mD, DD.tags)), mD.position = ID.p.FromArray(aD.position), void 0 !== aD.metadata && (mD.metadata = aD.metadata), void 0 !== aD.parentId && (mD._waitingParentId = aD.parentId) … [truncated]
```

#### 1663. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23850` → after: `L23850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23850) · [Before (L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23850)

```diff
-               em.c.ParseAnimationRanges(Xm, Qm, xm), Qm.autoAnimate && xm.beginAnimation(Xm, Qm.autoAnimateFrom, Qm.autoAnimateTo, Qm.autoAnimateLoop, Qm.autoAnimateSpeed || 1)
+               yD.d.ParseAnimationRanges(mD, aD, ED), aD.autoAnimate && ED.beginAnimation(mD, aD.autoAnimateFrom, aD.autoAnimateTo, aD.autoAnimateLoop, aD.autoAnimateSpeed || 1)
```

#### 1664. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23855` → after: `L23855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23855) · [Before (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23855)

```diff
-           if (am.thinInstanceEnablePicking = !!xm.enablePicking, xm.matrixData ? (am.Mw("matrix", new Float32Array(xm.matrixData), 16, !1), am._thinInstanceDataStorage.matrixBufferSize = xm.matrixBufferSize, am._thinInstanceDataStorage.instancesCount = xm.instancesCount) : am._th … [truncated]
+           if (cD.thinInstanceEnablePicking = !!ED.enablePicking, ED.matrixData ? (cD.QJ("matrix", new Float32Array(ED.matrixData), 16, !1), cD._thinInstanceDataStorage.matrixBufferSize = ED.matrixBufferSize, cD._thinInstanceDataStorage.instancesCount = ED.instancesCount) : cD._th … [truncated]
```

#### 1665. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23857` → after: `L23857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23857) · [Before (L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23857)

```diff
-             for (const mm in xm.data) am.Mw(mm, new Float32Array(xm.data[mm]), xm.strides[mm], !1), am._userThinInstanceBuffersStorage.sizes[mm] = xm.sizes[mm]
+             for (const DD in ED.data) cD.QJ(DD, new Float32Array(ED.data[DD]), ED.strides[DD], !1), cD._userThinInstanceBuffersStorage.sizes[DD] = ED.sizes[DD]
```

#### 1666. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23865` → after: `L23865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23865) · [Before (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23865)

```diff
-           const xm = this.getVerticesData(Fm.j.PositionKind);
+           const ED = this.getVerticesData(SD.h.PositionKind);
```

#### 1667. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23867` → after: `L23867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23867) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23867)

```diff
-           mm._sourcePositions = new Float32Array(xm), this.isVertexBufferUpdatable(Fm.j.PositionKind) || this.setVerticesData(Fm.j.PositionKind, xm, !0)
+           DD._sourcePositions = new Float32Array(ED), this.isVertexBufferUpdatable(SD.h.PositionKind) || this.setVerticesData(SD.h.PositionKind, ED, !0)
```

#### 1668. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23874` → after: `L23874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23874) · [Before (L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23874)

```diff
-           const xm = this.getVerticesData(Fm.j.NormalKind);
+           const ED = this.getVerticesData(SD.h.NormalKind);
```

#### 1669. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23876` → after: `L23876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23876) · [Before (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23876)

```diff
-           mm._sourceNormals = new Float32Array(xm), this.isVertexBufferUpdatable(Fm.j.NormalKind) || this.setVerticesData(Fm.j.NormalKind, xm, !0)
+           DD._sourceNormals = new Float32Array(ED), this.isVertexBufferUpdatable(SD.h.NormalKind) || this.setVerticesData(SD.h.NormalKind, ED, !0)
```

#### 1670. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23882-L23886` → after: `L23882-L23886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23882-L23886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23882-L23886) · [Before (L23882-L23886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23882-L23886)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.Vxm().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.Vxm().getFrameId(), !this.isVerticesDataPresent(Fm.j.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(Fm.j.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(Fm.j.MatricesWeightsKind)) return this;
-         const xm = this.isVerticesDataPresent(Fm.j.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.ZED().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.ZED().getFrameId(), !this.isVerticesDataPresent(SD.h.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(SD.h.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(SD.h.MatricesWeightsKind)) return this;
+         const ED = this.isVerticesDataPresent(SD.h.NormalKind),
```

#### 1671. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23889-L23890` → after: `L23889-L23890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23889-L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23889-L23890) · [Before (L23889-L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23889-L23890)

```diff
-           const mm = this.uxm.slice();
-           this.setPositionsForCPUSkinning(), this.uxm = mm
+           const DD = this.dED.slice();
+           this.setPositionsForCPUSkinning(), this.dED = DD
```

#### 1672. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23893` → after: `L23893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23893) · [Before (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23893)

```diff
-         let am = this.getVerticesData(Fm.j.PositionKind);
+         let cD = this.getVerticesData(SD.h.PositionKind);
```

#### 1673. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23896` → after: `L23896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23896) · [Before (L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23896)

```diff
-         let Xm = this.getVerticesData(Fm.j.NormalKind);
+         let mD = this.getVerticesData(SD.h.NormalKind);
```

#### 1674. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23901-L23902` → after: `L23901-L23902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23901-L23902) · [Before (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23901-L23902)

```diff
-         const Om = this.getVerticesData(Fm.j.MatricesIndicesKind),
-           nm = this.getVerticesData(Fm.j.MatricesWeightsKind);
+         const kD = this.getVerticesData(SD.h.MatricesIndicesKind),
+           TD = this.getVerticesData(SD.h.MatricesWeightsKind);
```

#### 1675. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23905-L23906` → after: `L23905-L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23905-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23905-L23906) · [Before (L23905-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23905-L23906)

```diff
-           Ym = gm ? this.getVerticesData(Fm.j.MatricesIndicesExtraKind) : null,
-           cm = gm ? this.getVerticesData(Fm.j.MatricesWeightsExtraKind) : null,
+           nD = vD ? this.getVerticesData(SD.h.MatricesIndicesExtraKind) : null,
+           sD = vD ? this.getVerticesData(SD.h.MatricesWeightsExtraKind) : null,
```

#### 1676. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23908-L23910` → after: `L23908-L23910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23908-L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23908-L23910) · [Before (L23908-L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23908-L23910)

```diff
-           em = Km.n.Zero(),
-           bm = new Km.b,
-           Vm = new Km.b;
+           yD = ID.p.Zero(),
+           CD = new ID.e,
+           FD = new ID.e;
```

#### 1677. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23914` → after: `L23914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23914) · [Before (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23914)

```diff
-           for (Dm = 0; Dm < 4; Dm++) mm = nm[um + Dm], mm > 0 && (Km.b.FromFloat32ArrayToRefScaled(ym, Math.floor(16 * Om[um + Dm]), mm, Vm), bm.addToSelf(Vm));
+           for (jD = 0; jD < 4; jD++) DD = TD[VD + jD], DD > 0 && (ID.e.FromFloat32ArrayToRefScaled(uD, Math.floor(16 * kD[VD + jD]), DD, FD), CD.addToSelf(FD));
```

#### 1678. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23916-L23917` → after: `L23916-L23917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23916-L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23916-L23917) · [Before (L23916-L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23916-L23917)

```diff
-             for (Dm = 0; Dm < 4; Dm++) mm = cm[um + Dm], mm > 0 && (Km.b.FromFloat32ArrayToRefScaled(ym, Math.floor(16 * Ym[um + Dm]), mm, Vm), bm.addToSelf(Vm));
-           Km.n.TransformCoordinatesFromFloatsToRef(Qm._sourcePositions[Fm], Qm._sourcePositions[Fm + 1], Qm._sourcePositions[Fm + 2], bm, em), em.toArray(am, Fm), xm && (Km.n.TransformNormalFromFloatsToRef(Qm._sourceNormals[Fm], Qm._sourceNormals[Fm + 1], Qm._sourceNormals[Fm + 2 … [truncated]
+             for (jD = 0; jD < 4; jD++) DD = sD[VD + jD], DD > 0 && (ID.e.FromFloat32ArrayToRefScaled(uD, Math.floor(16 * nD[VD + jD]), DD, FD), CD.addToSelf(FD));
+           ID.p.TransformCoordinatesFromFloatsToRef(aD._sourcePositions[SD], aD._sourcePositions[SD + 1], aD._sourcePositions[SD + 2], CD, yD), yD.toArray(cD, SD), ED && (ID.p.TransformNormalFromFloatsToRef(aD._sourceNormals[SD], aD._sourceNormals[SD + 1], aD._sourceNormals[SD + 2 … [truncated]
```

#### 1679. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23919` → after: `L23919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23919) · [Before (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23919)

```diff
-         return this.updateVerticesData(Fm.j.PositionKind, am), xm && this.updateVerticesData(Fm.j.NormalKind, Xm), this
+         return this.updateVerticesData(SD.h.PositionKind, cD), ED && this.updateVerticesData(SD.h.NormalKind, mD), this
```

#### 1680. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23932-L23933` → after: `L23932-L23933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23932-L23933) · [Before (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23932-L23933)

```diff
-           min: Km.n.Zero(),
-           max: Km.n.Zero()
+           min: ID.p.Zero(),
+           max: ID.p.Zero()
```

#### 1681. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23938` → after: `L23938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23938) · [Before (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23938)

```diff
-         return Km.n.Center(xm.min, xm.max)
+         return ID.p.Center(ED.min, ED.max)
```

#### 1682. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23946` → after: `L23946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23946) · [Before (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23946)

```diff
-         return (0, Ym.p)(ax._MergeMeshesCoroutine(mm, xm, Qm, am, Xm, Om, !1))
+         return (0, nD.i)(aE._MergeMeshesCoroutine(DD, ED, aD, cD, mD, kD, !1))
```

#### 1683. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23954` → after: `L23954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23954) · [Before (L23954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23954)

```diff
-         return await (0, Ym.l)(ax._MergeMeshesCoroutine(mm, xm, Qm, am, Xm, Om, !0), (0, Ym.e)())
+         return await (0, nD.g)(aE._MergeMeshesCoroutine(DD, ED, aD, cD, mD, kD, !0), (0, nD.b)())
```

#### 1684. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23967` → after: `L23967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23967) · [Before (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23967)

```diff
-             if (Qm += mm[xm].getTotalVertices(), Qm >= 65536) return Pm.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+             if (aD += DD[ED].getTotalVertices(), aD >= 65536) return eD.b.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
```

#### 1685. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23977-L23978` → after: `L23977-L23978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23977-L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23977-L23978) · [Before (L23977-L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23977-L23978)

```diff
-           if (Qm.isAnInstance) return Pm.c.Warn("Cannot merge instance meshes."), null;
-           if (em !== Qm.sideOrientation) return Pm.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (aD.isAnInstance) return eD.b.Warn("Cannot merge instance meshes."), null;
+           if (yD !== aD.sideOrientation) return eD.b.Warn("Cannot merge meshes with different sideOrientation values."), null;
```

#### 1686. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23986-L23988` → after: `L23986-L23988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23986-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23986-L23988) · [Before (L23986-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23986-L23988)

```diff
-                   for (let am = 0; am < Qm.uxm.length; am++) Km.push(cm.indexOf(xm.subMaterials[Qm.uxm[am].materialIndex])), ym.push({
-                     start: mm + Qm.uxm[am].indexStart,
-                     count: Qm.uxm[am].indexCount
+                   for (let cD = 0; cD < aD.dED.length; cD++) ID.push(sD.indexOf(ED.subMaterials[aD.dED[cD].materialIndex])), uD.push({
+                     start: DD + aD.dED[cD].indexStart,
+                     count: aD.dED[cD].indexCount
```

#### 1687. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23992-L23994` → after: `L23992-L23994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23992-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23992-L23994) · [Before (L23992-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23992-L23994)

```diff
-                   for (let am = 0; am < Qm.uxm.length; am++) Km.push(cm.indexOf(xm)), ym.push({
-                     start: mm + Qm.uxm[am].indexStart,
-                     count: Qm.uxm[am].indexCount
+                   for (let cD = 0; cD < aD.dED.length; cD++) ID.push(sD.indexOf(ED)), uD.push({
+                     start: DD + aD.dED[cD].indexStart,
+                     count: aD.dED[cD].indexCount
```

#### 1688. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23998-L24000` → after: `L23998-L24000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR23998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L23998-L24000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L23998-L24000) · [Before (L23998-L24000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L23998-L24000)

```diff
-                 for (let xm = 0; xm < Qm.uxm.length; xm++) Km.push(0), ym.push({
-                   start: mm + Qm.uxm[xm].indexStart,
-                   count: Qm.uxm[xm].indexCount
+                 for (let ED = 0; ED < aD.dED.length; ED++) ID.push(0), uD.push({
+                   start: DD + aD.dED[ED].indexStart,
+                   count: aD.dED[ED].indexCount
```

#### 1689. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24020` → after: `L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24020) · [Before (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24020)

```diff
-               vertexData: bm.d.ExtractFromMesh(mm, !1, !1),
+               vertexData: CD.b.ExtractFromMesh(DD, !1, !1),
```

#### 1690. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24035` → after: `L24035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24035) · [Before (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24035)

```diff
-         Xm || (Xm = new ax(Ym.name + "_merged", Ym.Vxm()));
+         mD || (mD = new aE(nD.name + "_merged", nD.ZED()));
```

#### 1691. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24042-L24043` → after: `L24042-L24043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24042-L24043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24042-L24043) · [Before (L24042-L24043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24042-L24043)

```diff
-           for (Xm.releaseSubMeshes(), xm = 0; xm < ym.length;) Vm.d.CreateFromIndices(0, ym[xm].start, ym[xm].count, Xm, void 0, !1), xm++;
-           for (const mm of Xm.uxm) mm.refreshBoundingInfo();
+           for (mD.releaseSubMeshes(), ED = 0; ED < uD.length;) FD.b.CreateFromIndices(0, uD[ED].start, uD[ED].count, mD, void 0, !1), ED++;
+           for (const DD of mD.dED) DD.refreshBoundingInfo();
```

#### 1692. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24047` → after: `L24047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24047) · [Before (L24047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24047)

```diff
-           const mm = new rm(Ym.name + "_merged", Ym.Vxm());
+           const DD = new tD(nD.name + "_merged", nD.ZED());
```

#### 1693. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24049` → after: `L24049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24049) · [Before (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24049)

```diff
-           for (let xm = 0; xm < Xm.uxm.length; xm++) Xm.uxm[xm].materialIndex = Km[xm];
+           for (let ED = 0; ED < mD.dED.length; ED++) mD.dED[ED].materialIndex = ID[ED];
```

#### 1694. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24068` → after: `L24068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24068) · [Before (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24068)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === Sm.c.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === ND.b.CounterClockWiseSideOrientation
```

#### 1695. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24071-L24072` → after: `L24071-L24072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24071-L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24071-L24072) · [Before (L24071-L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24071-L24072)

```diff
-         const xm = this.Vxm();
-         return xm.forcePointsCloud ? Sm.c.PointFillMode : xm.forceWireframe ? Sm.c.WireFrameFillMode : this.overrideRenderingFillMode ?? mm
+         const ED = this.ZED();
+         return ED.forcePointsCloud ? ND.b.PointFillMode : ED.forceWireframe ? ND.b.WireFrameFillMode : this.overrideRenderingFillMode ?? DD
```

#### 1696. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24153-L24154` → after: `L24153-L24154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24153-L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24153-L24154) · [Before (L24153-L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24153-L24154)

```diff
-     ax.FRONTSIDE = bm.d.FRONTSIDE, ax.BACKSIDE = bm.d.BACKSIDE, ax.DOUBLESIDE = bm.d.DOUBLESIDE, ax.DEFAULTSIDE = bm.d.DEFAULTSIDE, ax.NO_CAP = 0, ax.CAP_START = 1, ax.CAP_END = 2, ax.CAP_ALL = 3, ax.NO_FLIP = 0, ax.FLIP_TILE = 1, ax.ROTATE_TILE = 2, ax.FLIP_ROW = 3, ax.ROTATE_RO … [truncated]
-       throw (0, jm.j)("GroundMesh")
+     aE.FRONTSIDE = CD.b.FRONTSIDE, aE.BACKSIDE = CD.b.BACKSIDE, aE.DOUBLESIDE = CD.b.DOUBLESIDE, aE.DEFAULTSIDE = CD.b.DEFAULTSIDE, aE.NO_CAP = 0, aE.CAP_START = 1, aE.CAP_END = 2, aE.CAP_ALL = 3, aE.NO_FLIP = 0, aE.FLIP_TILE = 1, aE.ROTATE_TILE = 2, aE.FLIP_ROW = 3, aE.ROTATE_RO … [truncated]
+       throw (0, hD.m)("GroundMesh")
```

#### 1697. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24156` → after: `L24156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24156) · [Before (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24156)

```diff
-       throw (0, jm.j)("GoldbergMesh")
+       throw (0, hD.m)("GoldbergMesh")
```

#### 1698. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24158` → after: `L24158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24158) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24158)

```diff
-       throw (0, jm.j)("LinesMesh")
+       throw (0, hD.m)("LinesMesh")
```

#### 1699. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24160` → after: `L24160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24160) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24160)

```diff
-       throw (0, jm.j)("GreasedLineMesh")
+       throw (0, hD.m)("GreasedLineMesh")
```

#### 1700. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24162` → after: `L24162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24162) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24162)

```diff
-       throw (0, jm.j)("GreasedLineRibbonMesh")
+       throw (0, hD.m)("GreasedLineRibbonMesh")
```

#### 1701. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24164` → after: `L24164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24164) · [Before (L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24164)

```diff
-       throw (0, jm.j)("TrailMesh")
+       throw (0, hD.m)("TrailMesh")
```

#### 1702. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24166` → after: `L24166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24166) · [Before (L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24166)

```diff
-       throw (0, jm.j)("GaussianSplattingMesh")
+       throw (0, hD.m)("GaussianSplattingMesh")
```

#### 1703. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24168` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24168) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24168)

```diff
-       throw (0, jm.j)("GaussianSplattingPartProxyMesh")
+       throw (0, hD.m)("GaussianSplattingPartProxyMesh")
```

#### 1704. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24170` → after: `L24170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24170) · [Before (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24170)

```diff
-       throw (0, jm.j)("GaussianSplattingCompoundMesh")
+       throw (0, hD.m)("GaussianSplattingCompoundMesh")
```

#### 1705. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24172` → after: `L24172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24172) · [Before (L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24172)

```diff
-     (dm = ax.prototype).registerInstancedBuffer ?? (dm.registerInstancedBuffer = (0, jm.h)("Mesh", "registerInstancedBuffer")), (sm = ax.prototype).simplify ?? (sm.simplify = (0, jm.h)("Mesh", "simplify")), (Gm = ax.prototype).thinInstanceAdd ?? (Gm.thinInstanceAdd = (0, jm.h)("M … [truncated]
+     (KD = aE.prototype).registerInstancedBuffer ?? (KD.registerInstancedBuffer = (0, hD.j)("Mesh", "registerInstancedBuffer")), (HD = aE.prototype).simplify ?? (HD.simplify = (0, hD.j)("Mesh", "simplify")), (QD = aE.prototype).thinInstanceAdd ?? (QD.thinInstanceAdd = (0, hD.j)("M … [truncated]
```

#### 1706. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24174` → after: `L24174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24174) · [Before (L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24174)

```diff
-   44237: (mm, xm, Qm) => {
+   44607: (DD, ED, aD) => {
```

#### 1707. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24176` → after: `L24176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24176) · [Before (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24176)

```diff
-       d: () => bm
+       b: () => CD
```

#### 1708. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24178-L24187` → after: `L24178-L24187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24178-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24178-L24187) · [Before (L24178-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24178-L24187)

```diff
-     var am = Qm(43914),
-       Xm = Qm(43874),
-       Om = Qm(44033),
-       nm = Qm(43785),
-       gm = Qm(43950),
-       Ym = Qm(43756),
-       cm = Qm(43921),
-       Km = Qm(44230),
-       ym = Qm(43969),
-       em = Qm(44150);
+     var cD = aD(44281),
+       mD = aD(44245),
+       kD = aD(44391),
+       TD = aD(44141),
+       vD = aD(44308),
+       nD = aD(44106),
+       sD = aD(44284),
+       ID = aD(44605),
+       uD = aD(44327),
+       yD = aD(44515);
```

#### 1709. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24194` → after: `L24194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24194) · [Before (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24194)

```diff
-           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Km.i)(this._applyToCoroutine.bind(this)), this.uniqueId = mm._UniqueIdGenerator, mm._UniqueIdGenerator++
+           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, ID.e)(this._applyToCoroutine.bind(this)), this.uniqueId = DD._UniqueIdGenerator, DD._UniqueIdGenerator++
```

#### 1710. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24197-L24198` → after: `L24197-L24198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24197-L24198) · [Before (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24197-L24198)

```diff
-           switch (mm.length || Ym.c.Warn(`Setting vertex data kind '${xm}' with an empty array`), xm) {
-             case Om.j.PositionKind:
+           switch (DD.length || nD.b.Warn(`Setting vertex data kind '${ED}' with an empty array`), ED) {
+             case kD.h.PositionKind:
```

#### 1711. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24201` → after: `L24201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24201) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24201)

```diff
-             case Om.j.NormalKind:
+             case kD.h.NormalKind:
```

#### 1712. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24204` → after: `L24204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24204) · [Before (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24204)

```diff
-             case Om.j.TangentKind:
+             case kD.h.TangentKind:
```

#### 1713. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24207` → after: `L24207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24207) · [Before (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24207)

```diff
-             case Om.j.UVKind:
+             case kD.h.UVKind:
```

#### 1714. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24210` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24210) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24210)

```diff
-             case Om.j.UV2Kind:
+             case kD.h.UV2Kind:
```

#### 1715. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24213` → after: `L24213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24213) · [Before (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24213)

```diff
-             case Om.j.UV3Kind:
+             case kD.h.UV3Kind:
```

#### 1716. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24216` → after: `L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24216) · [Before (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24216)

```diff
-             case Om.j.UV4Kind:
+             case kD.h.UV4Kind:
```

#### 1717. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24219` → after: `L24219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24219) · [Before (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24219)

```diff
-             case Om.j.UV5Kind:
+             case kD.h.UV5Kind:
```

#### 1718. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24222` → after: `L24222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24222) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24222)

```diff
-             case Om.j.UV6Kind:
+             case kD.h.UV6Kind:
```

#### 1719. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24225` → after: `L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24225) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24225)

```diff
-             case Om.j.ColorKind:
+             case kD.h.ColorKind:
```

#### 1720. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24228` → after: `L24228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24228) · [Before (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24228)

```diff
-             case Om.j.MatricesIndicesKind:
+             case kD.h.MatricesIndicesKind:
```

#### 1721. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24231` → after: `L24231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24231) · [Before (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24231)

```diff
-             case Om.j.MatricesWeightsKind:
+             case kD.h.MatricesWeightsKind:
```

#### 1722. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24234` → after: `L24234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24234) · [Before (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24234)

```diff
-             case Om.j.MatricesIndicesExtraKind:
+             case kD.h.MatricesIndicesExtraKind:
```

#### 1723. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24237` → after: `L24237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24237) · [Before (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24237)

```diff
-             case Om.j.MatricesWeightsExtraKind:
+             case kD.h.MatricesWeightsExtraKind:
```

#### 1724. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24255` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24255) · [Before (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24255)

```diff
-           if (this.positions && (mm.setVerticesData(Om.j.PositionKind, this.positions, xm), Qm && (yield)), this.normals && (mm.setVerticesData(Om.j.NormalKind, this.normals, xm), Qm && (yield)), this.tangents && (mm.setVerticesData(Om.j.TangentKind, this.tangents, xm), Qm && (yi … [truncated]
+           if (this.positions && (DD.setVerticesData(kD.h.PositionKind, this.positions, ED), aD && (yield)), this.normals && (DD.setVerticesData(kD.h.NormalKind, this.normals, ED), aD && (yield)), this.tangents && (DD.setVerticesData(kD.h.TangentKind, this.tangents, ED), aD && (yi … [truncated]
```

#### 1725. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24257` → after: `L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24257) · [Before (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24257)

```diff
-             mm.setVerticesData(Om.j.ColorKind, this.colors, xm, am), this.hasVertexAlpha && void 0 !== mm.hasVertexAlpha && (mm.hasVertexAlpha = !0), Qm && (yield)
+             DD.setVerticesData(kD.h.ColorKind, this.colors, ED, cD), this.hasVertexAlpha && void 0 !== DD.hasVertexAlpha && (DD.hasVertexAlpha = !0), aD && (yield)
```

#### 1726. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24259` → after: `L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24259) · [Before (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24259)

```diff
-           if (this.matricesIndices && (mm.setVerticesData(Om.j.MatricesIndicesKind, this.matricesIndices, xm), Qm && (yield)), this.matricesWeights && (mm.setVerticesData(Om.j.MatricesWeightsKind, this.matricesWeights, xm), Qm && (yield)), this.matricesIndicesExtra && (mm.setVert … [truncated]
+           if (this.matricesIndices && (DD.setVerticesData(kD.h.MatricesIndicesKind, this.matricesIndices, ED), aD && (yield)), this.matricesWeights && (DD.setVerticesData(kD.h.MatricesWeightsKind, this.matricesWeights, ED), aD && (yield)), this.matricesIndicesExtra && (DD.setVert … [truncated]
```

#### 1727. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24261-L24262` → after: `L24261-L24262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24261-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24261-L24262) · [Before (L24261-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24261-L24262)

```diff
-             xm.uxm = [];
-             for (const mm of this.materialInfos) new em.d(mm.materialIndex, mm.verticesStart, mm.verticesCount, mm.indexStart, mm.indexCount, xm)
+             ED.dED = [];
+             for (const DD of this.materialInfos) new yD.b(DD.materialIndex, DD.verticesStart, DD.verticesCount, DD.indexStart, DD.indexCount, ED)
```

#### 1728. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24267` → after: `L24267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24267) · [Before (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24267)

```diff
-           return this.positions && mm.updateVerticesData(Om.j.PositionKind, this.positions, xm, Qm), this.normals && mm.updateVerticesData(Om.j.NormalKind, this.normals, xm, Qm), this.tangents && mm.updateVerticesData(Om.j.TangentKind, this.tangents, xm, Qm), this.uvs && mm.updat … [truncated]
+           return this.positions && DD.updateVerticesData(kD.h.PositionKind, this.positions, ED, aD), this.normals && DD.updateVerticesData(kD.h.NormalKind, this.normals, ED, aD), this.tangents && DD.updateVerticesData(kD.h.TangentKind, this.tangents, ED, aD), this.uvs && DD.updat … [truncated]
```

#### 1729. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24272-L24274` → after: `L24272-L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24272-L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24272-L24274) · [Before (L24272-L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24272-L24274)

```diff
-           const Om = Xm.l.JG[0],
-             nm = Xm.l.JG[1];
-           for (let gm = Qm; gm < Qm + am; gm += 3) Xm.n.FromArrayToRef(mm, gm, Om), Xm.n.TransformCoordinatesToRef(Om, xm, nm), mm[gm] = nm.x, mm[gm + 1] = nm.y, mm[gm + 2] = nm.z
+           const kD = mD.l.WK[0],
+             TD = mD.l.WK[1];
+           for (let vD = aD; vD < aD + cD; vD += 3) mD.p.FromArrayToRef(DD, vD, kD), mD.p.TransformCoordinatesToRef(kD, ED, TD), DD[vD] = TD.x, DD[vD + 1] = TD.y, DD[vD + 2] = TD.z
```

#### 1730. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24279-L24281` → after: `L24279-L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24279-L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24279-L24281) · [Before (L24279-L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24279-L24281)

```diff
-           const Om = Xm.l.JG[0],
-             nm = Xm.l.JG[1];
-           for (let gm = Qm; gm < Qm + am; gm += 3) Xm.n.FromArrayToRef(mm, gm, Om), Xm.n.TransformNormalToRef(Om, xm, nm), mm[gm] = nm.x, mm[gm + 1] = nm.y, mm[gm + 2] = nm.z
+           const kD = mD.l.WK[0],
+             TD = mD.l.WK[1];
+           for (let vD = aD; vD < aD + cD; vD += 3) mD.p.FromArrayToRef(DD, vD, kD), mD.p.TransformNormalToRef(kD, ED, TD), DD[vD] = TD.x, DD[vD + 1] = TD.y, DD[vD + 2] = TD.z
```

#### 1731. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24288` → after: `L24288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24288) · [Before (L24288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24288)

```diff
-           for (let gm = Qm; gm < Qm + am; gm += 4) Xm.q.FromArrayToRef(mm, gm, Om), Xm.q.TransformNormalToRef(Om, xm, nm), mm[gm] = nm.x, mm[gm + 1] = nm.y, mm[gm + 2] = nm.z, mm[gm + 3] = nm.w
+           for (let vD = aD; vD < aD + cD; vD += 4) mD.r.FromArrayToRef(DD, vD, kD), mD.r.TransformNormalToRef(kD, ED, TD), DD[vD] = TD.x, DD[vD + 1] = TD.y, DD[vD + 2] = TD.z, DD[vD + 3] = TD.w
```

#### 1732. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24326` → after: `L24326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24326) · [Before (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24326)

```diff
-           return (0, Km.p)(this._mergeCoroutine(void 0, Om, xm, !1, Qm, am, Xm))
+           return (0, ID.i)(this._mergeCoroutine(void 0, kD, ED, !1, aD, cD, mD))
```

#### 1733. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24398` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24398) · [Before (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24398)

```diff
-           return this.indices = em, this.positions = mm._MergeElement(Om.j.PositionKind, Km.positions, xm, Qm.map((mm => [mm.vertexData.positions, mm.transform]))), Xm && (yield), Km.normals && (this.normals = mm._MergeElement(Om.j.NormalKind, Km.normals, xm, Qm.map((mm => [mm.ve … [truncated]
+           return this.indices = yD, this.positions = DD._MergeElement(kD.h.PositionKind, ID.positions, ED, aD.map((DD => [DD.vertexData.positions, DD.transform]))), mD && (yield), ID.normals && (this.normals = DD._MergeElement(kD.h.NormalKind, ID.normals, ED, aD.map((DD => [DD.ve … [truncated]
```

#### 1734. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24405` → after: `L24405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24405) · [Before (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24405)

```diff
-             Ym = xm === Om.j.PositionKind ? mm._TransformVector3Coordinates : xm === Om.j.NormalKind ? mm._TransformVector3Normals : xm === Om.j.TangentKind ? mm._TransformVector4Normals : () => {};
+             nD = ED === kD.h.PositionKind ? DD._TransformVector3Coordinates : ED === kD.h.NormalKind ? DD._TransformVector3Normals : ED === kD.h.TangentKind ? DD._TransformVector4Normals : () => {};
```

#### 1735. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24427` → after: `L24427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24427) · [Before (L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24427)

```diff
-               const Qm = (0, Om.f)(mm);
+               const aD = (0, kD.g)(DD);
```

#### 1736. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24431` → after: `L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24431) · [Before (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24431)

```diff
-             xm = mm(Om.j.PositionKind, this.positions),
+             ED = DD(kD.h.PositionKind, this.positions),
```

#### 1737. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24436` → after: `L24436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24436) · [Before (L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24436)

```diff
-           this.normals && Qm(Om.j.NormalKind, this.normals), this.tangents && Qm(Om.j.TangentKind, this.tangents), this.uvs && Qm(Om.j.UVKind, this.uvs), this.uvs2 && Qm(Om.j.UV2Kind, this.uvs2), this.uvs3 && Qm(Om.j.UV3Kind, this.uvs3), this.uvs4 && Qm(Om.j.UV4Kind, this.uvs4),  … [truncated]
+           this.normals && aD(kD.h.NormalKind, this.normals), this.tangents && aD(kD.h.TangentKind, this.tangents), this.uvs && aD(kD.h.UVKind, this.uvs), this.uvs2 && aD(kD.h.UV2Kind, this.uvs2), this.uvs3 && aD(kD.h.UV3Kind, this.uvs3), this.uvs4 && aD(kD.h.UV4Kind, this.uvs4),  … [truncated]
```

#### 1738. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24467` → after: `L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24467) · [Before (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24467)

```diff
-           if (xm.isVerticesDataPresent(Om.j.PositionKind) && (Xm.positions = xm.getVerticesData(Om.j.PositionKind, Qm, am)), xm.isVerticesDataPresent(Om.j.NormalKind) && (Xm.normals = xm.getVerticesData(Om.j.NormalKind, Qm, am)), xm.isVerticesDataPresent(Om.j.TangentKind) && (Xm. … [truncated]
+           if (ED.isVerticesDataPresent(kD.h.PositionKind) && (mD.positions = ED.getVerticesData(kD.h.PositionKind, aD, cD)), ED.isVerticesDataPresent(kD.h.NormalKind) && (mD.normals = ED.getVerticesData(kD.h.NormalKind, aD, cD)), ED.isVerticesDataPresent(kD.h.TangentKind) && (mD. … [truncated]
```

#### 1739. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24469-L24470` → after: `L24469-L24470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24469-L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24469-L24470) · [Before (L24469-L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24469-L24470)

```diff
-               nm = mm.getVertexBuffer(Om.j.ColorKind),
-               gm = mm.getVerticesData(Om.j.ColorKind, Qm, am);
+               TD = DD.getVertexBuffer(kD.h.ColorKind),
+               vD = DD.getVerticesData(kD.h.ColorKind, aD, cD);
```

#### 1740. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24476` → after: `L24476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24476) · [Before (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24476)

```diff
-               if (4 !== nm.getSize()) throw new Error(`Unexpected number of color components: ${nm.getSize()}`);
+               if (4 !== TD.getSize()) throw new Error(`Unexpected number of color components: ${TD.getSize()}`);
```

#### 1741. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24480` → after: `L24480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24480) · [Before (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24480)

```diff
-           return xm.isVerticesDataPresent(Om.j.MatricesIndicesKind) && (Xm.matricesIndices = xm.getVerticesData(Om.j.MatricesIndicesKind, Qm, am)), xm.isVerticesDataPresent(Om.j.MatricesWeightsKind) && (Xm.matricesWeights = xm.getVerticesData(Om.j.MatricesWeightsKind, Qm, am)), x … [truncated]
+           return ED.isVerticesDataPresent(kD.h.MatricesIndicesKind) && (mD.matricesIndices = ED.getVerticesData(kD.h.MatricesIndicesKind, aD, cD)), ED.isVerticesDataPresent(kD.h.MatricesWeightsKind) && (mD.matricesWeights = ED.getVerticesData(kD.h.MatricesWeightsKind, aD, cD)), E … [truncated]
```

#### 1742. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24483` → after: `L24483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24483) · [Before (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24483)

```diff
-           throw (0, nm.j)("ribbonBuilder")
+           throw (0, TD.m)("ribbonBuilder")
```

#### 1743. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24486` → after: `L24486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24486) · [Before (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24486)

```diff
-           throw (0, nm.j)("boxBuilder")
+           throw (0, TD.m)("boxBuilder")
```

#### 1744. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24489` → after: `L24489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24489) · [Before (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24489)

```diff
-           throw (0, nm.j)("tiledBoxBuilder")
+           throw (0, TD.m)("tiledBoxBuilder")
```

#### 1745. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24492` → after: `L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24492) · [Before (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24492)

```diff
-           throw (0, nm.j)("tiledPlaneBuilder")
+           throw (0, TD.m)("tiledPlaneBuilder")
```

#### 1746. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24495` → after: `L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24495) · [Before (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24495)

```diff
-           throw (0, nm.j)("sphereBuilder")
+           throw (0, TD.m)("sphereBuilder")
```

#### 1747. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24498` → after: `L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24498) · [Before (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24498)

```diff
-           throw (0, nm.j)("cylinderBuilder")
+           throw (0, TD.m)("cylinderBuilder")
```

#### 1748. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24501` → after: `L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24501) · [Before (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24501)

```diff
-           throw (0, nm.j)("torusBuilder")
+           throw (0, TD.m)("torusBuilder")
```

#### 1749. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24504)

```diff
-           throw (0, nm.j)("linesBuilder")
+           throw (0, TD.m)("linesBuilder")
```

#### 1750. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24507` → after: `L24507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24507) · [Before (L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24507)

```diff
-           throw (0, nm.j)("linesBuilder")
+           throw (0, TD.m)("linesBuilder")
```

#### 1751. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24510` → after: `L24510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24510) · [Before (L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24510)

```diff
-           throw (0, nm.j)("groundBuilder")
+           throw (0, TD.m)("groundBuilder")
```

#### 1752. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24513` → after: `L24513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24513) · [Before (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24513)

```diff
-           throw (0, nm.j)("groundBuilder")
+           throw (0, TD.m)("groundBuilder")
```

#### 1753. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24516` → after: `L24516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24516) · [Before (L24516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24516)

```diff
-           throw (0, nm.j)("groundBuilder")
+           throw (0, TD.m)("groundBuilder")
```

#### 1754. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24519` → after: `L24519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24519) · [Before (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24519)

```diff
-           throw (0, nm.j)("planeBuilder")
+           throw (0, TD.m)("planeBuilder")
```

#### 1755. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24522` → after: `L24522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24522) · [Before (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24522)

```diff
-           throw (0, nm.j)("discBuilder")
+           throw (0, TD.m)("discBuilder")
```

#### 1756. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24525` → after: `L24525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24525) · [Before (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24525)

```diff
-           throw (0, nm.j)("polygonBuilder")
+           throw (0, TD.m)("polygonBuilder")
```

#### 1757. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24528` → after: `L24528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24528) · [Before (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24528)

```diff
-           throw (0, nm.j)("icoSphereBuilder")
+           throw (0, TD.m)("icoSphereBuilder")
```

#### 1758. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24531` → after: `L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24531) · [Before (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24531)

```diff
-           throw (0, nm.j)("polyhedronBuilder")
+           throw (0, TD.m)("polyhedronBuilder")
```

#### 1759. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24534-L24535` → after: `L24534-L24535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24534-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24534-L24535) · [Before (L24534-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24534-L24535)

```diff
-           arguments.length > 0 && void 0 !== arguments[0] || Xm.n.Up();
-           throw (0, nm.j)("capsuleBuilder")
+           arguments.length > 0 && void 0 !== arguments[0] || mD.p.Up();
+           throw (0, TD.m)("capsuleBuilder")
```

#### 1760. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24538` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24538) · [Before (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24538)

```diff
-           throw (0, nm.j)("torusKnotBuilder")
+           throw (0, TD.m)("torusKnotBuilder")
```

#### 1761. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24548` → after: `L24548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24548) · [Before (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24548)

```diff
-           am && (Sm = !!am.facetNormals, Tm = !!am.facetPositions, rm = !!am.facetPartitioning, sm = !0 === am.useRightHandedSystem ? -1 : 1, Gm = am.ratio || 0, dm = !!am.depthSort, fm = am.distanceTo, dm && void 0 === fm && (fm = Xm.n.Zero()));
+           cD && (ND = !!cD.facetNormals, GD = !!cD.facetPositions, tD = !!cD.facetPartitioning, HD = !0 === cD.useRightHandedSystem ? -1 : 1, QD = cD.ratio || 0, KD = !!cD.depthSort, rD = cD.distanceTo, KD && void 0 === rD && (rD = mD.p.Zero()));
```

#### 1762. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24577` → after: `L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24577) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24577)

```diff
-               mm.ind = 3 * Om, mm.sqDistance = Xm.n.DistanceSquared(am.facetPositions[Om], fm)
+               DD.ind = 3 * kD, DD.sqDistance = mD.p.DistanceSquared(cD.facetPositions[kD], rD)
```

#### 1763. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24606` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24606) · [Before (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24606)

```diff
-               for (gm = gm || new Xm.q(0, 0, 1, 1), Ym = Ym || new Xm.q(0, 0, 1, 1), bm = 0, ym = 0; ym < Fm / 2; ym++) nm[bm] = gm.x + (gm.z - gm.x) * nm[bm], nm[bm + 1] = gm.y + (gm.w - gm.y) * nm[bm + 1], nm[bm + Fm] = Ym.x + (Ym.z - Ym.x) * nm[bm + Fm], nm[bm + Fm + 1] = Ym.y … [truncated]
+               for (vD = vD || new mD.r(0, 0, 1, 1), nD = nD || new mD.r(0, 0, 1, 1), CD = 0, uD = 0; uD < SD / 2; uD++) TD[CD] = vD.x + (vD.z - vD.x) * TD[CD], TD[CD + 1] = vD.y + (vD.w - vD.y) * TD[CD + 1], TD[CD + SD] = nD.x + (nD.z - nD.x) * TD[CD + SD], TD[CD + SD + 1] = nD.y … [truncated]
```

#### 1764. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24614` → after: `L24614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24614) · [Before (L24614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24614)

```diff
-           am && Qm.set(am, Om.j.PositionKind);
+           cD && aD.set(cD, kD.h.PositionKind);
```

#### 1765. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24616` → after: `L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24616) · [Before (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24616)

```diff
-           Xm && Qm.set(Xm, Om.j.NormalKind);
+           mD && aD.set(mD, kD.h.NormalKind);
```

#### 1766. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24618` → after: `L24618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24618) · [Before (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24618)

```diff
-           nm && Qm.set(nm, Om.j.TangentKind);
+           TD && aD.set(TD, kD.h.TangentKind);
```

#### 1767. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24620` → after: `L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24620) · [Before (L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24620)

```diff
-           Ym && Qm.set(Ym, Om.j.UVKind);
+           nD && aD.set(nD, kD.h.UVKind);
```

#### 1768. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24622` → after: `L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24622) · [Before (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24622)

```diff
-           cm && Qm.set(cm, Om.j.UV2Kind);
+           sD && aD.set(sD, kD.h.UV2Kind);
```

#### 1769. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24624` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24624) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24624)

```diff
-           Km && Qm.set(Km, Om.j.UV3Kind);
+           ID && aD.set(ID, kD.h.UV3Kind);
```

#### 1770. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24626` → after: `L24626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24626) · [Before (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24626)

```diff
-           ym && Qm.set(ym, Om.j.UV4Kind);
+           uD && aD.set(uD, kD.h.UV4Kind);
```

#### 1771. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24628` → after: `L24628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24628) · [Before (L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24628)

```diff
-           em && Qm.set(em, Om.j.UV5Kind);
+           yD && aD.set(yD, kD.h.UV5Kind);
```

#### 1772. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24630` → after: `L24630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24630) · [Before (L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24630)

```diff
-           bm && Qm.set(bm, Om.j.UV6Kind);
+           CD && aD.set(CD, kD.h.UV6Kind);
```

#### 1773. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24632` → after: `L24632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24632) · [Before (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24632)

```diff
-           Vm && (Qm.set(gm.i.CheckColors4(Vm, am.length / 3), Om.j.ColorKind), void 0 !== xm.hasVertexAlpha && (Qm.hasVertexAlpha = xm.hasVertexAlpha));
+           FD && (aD.set(vD.e.CheckColors4(FD, cD.length / 3), kD.h.ColorKind), void 0 !== ED.hasVertexAlpha && (aD.hasVertexAlpha = ED.hasVertexAlpha));
```

#### 1774. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24634` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24634) · [Before (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24634)

```diff
-           Dm && Qm.set(Dm, Om.j.MatricesIndicesKind);
+           jD && aD.set(jD, kD.h.MatricesIndicesKind);
```

#### 1775. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24636` → after: `L24636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24636) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24636)

```diff
-           um && Qm.set(um, Om.j.MatricesWeightsKind);
+           VD && aD.set(VD, kD.h.MatricesWeightsKind);
```

#### 1776. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24655` → after: `L24655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24655) · [Before (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24655)

```diff
-         xm = [cm.f.filter((function() {
+         ED = [sD.g.filter((function() {
```

#### 1777. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24657` → after: `L24657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24657) · [Before (L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24657)

```diff
-         }))], Qm = [cm.f.filter((function() {
+         }))], aD = [sD.g.filter((function() {
```

#### 1778. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24659` → after: `L24659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24659) · [Before (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24659)

```diff
-         }))], bm = [cm.f.filter((function() {
+         }))], CD = [sD.g.filter((function() {
```

#### 1779. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24661` → after: `L24661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24661) · [Before (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24661)

```diff
-         }))], Vm = [cm.f.filter((function() {
+         }))], FD = [sD.g.filter((function() {
```

#### 1780. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24663` → after: `L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24663) · [Before (L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24663)

```diff
-         }))], (0, am.i)(mm, null, xm, {
+         }))], (0, cD.g)(DD, null, ED, {
```

#### 1781. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24673` → after: `L24673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24673) · [Before (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24673)

```diff
-         }, null, Dm), (0, am.i)(mm, null, Qm, {
+         }, null, jD), (0, cD.g)(DD, null, aD, {
```

#### 1782. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24683` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24683) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24683)

```diff
-         }, null, Dm), (0, am.i)(mm, null, bm, {
+         }, null, jD), (0, cD.g)(DD, null, CD, {
```

#### 1783. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24693` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24693) · [Before (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24693)

```diff
-         }, null, Dm), (0, am.i)(mm, null, Vm, {
+         }, null, jD), (0, cD.g)(DD, null, FD, {
```

#### 1784. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24712` → after: `L24712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24712) · [Before (L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24712)

```diff
-   44150: (mm, xm, Qm) => {
+   44515: (DD, ED, aD) => {
```

#### 1785. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24714` → after: `L24714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24714) · [Before (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24714)

```diff
-       d: () => Km
+       b: () => ID
```

#### 1786. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24716` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24716) · [Before (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24716)

```diff
-     var am = Qm(44033);
+     var cD = aD(44391);
```

#### 1787. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24722-L24725` → after: `L24722-L24725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24722-L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24722-L24725) · [Before (L24722-L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24722-L24725)

```diff
-     var Om, nm = Qm(44158),
-       gm = Qm(44164),
-       Ym = Qm(44168),
-       cm = Qm(43785);
+     var kD, TD = aD(44524),
+       vD = aD(44533),
+       nD = aD(44541),
+       sD = aD(44141);
```

#### 1788. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24738` → after: `L24738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24738) · [Before (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24738)

```diff
-         return !Qm && xm && (this._drawWrappers[mm] = Qm = new Ym.c(this._mesh.Vxm().mD())), Qm
+         return !aD && ED && (this._drawWrappers[DD] = aD = new nD.c(this._mesh.ZED().bV())), aD
```

#### 1789. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24777` → after: `L24777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24777) · [Before (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24777)

```diff
-         this.materialIndex = mm, this.verticesStart = xm, this.verticesCount = Qm, this.indexStart = am, this.indexCount = Xm, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+         this.materialIndex = DD, this.verticesStart = ED, this.verticesCount = aD, this.indexStart = cD, this.indexCount = mD, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 1790. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24801` → after: `L24801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24801) · [Before (L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24801)

```diff
-       fxm() {
+       SaD() {
```

#### 1791. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24804` → after: `L24804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24804) · [Before (L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24804)

```diff
-         if (!xm) return mm && this._mesh.Vxm()._hasDefaultMaterial ? this._mesh.Vxm().defaultMaterial : null;
+         if (!ED) return DD && this._mesh.ZED()._hasDefaultMaterial ? this._mesh.ZED().defaultMaterial : null;
```

#### 1792. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24817-L24818` → after: `L24817-L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24817-L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24817-L24818) · [Before (L24817-L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24817-L24818)

```diff
-         if (mm || (mm = this._renderingMesh.getVerticesData(am.j.PositionKind)), !mm) return this._boundingInfo = this._mesh.getBoundingInfo(), this;
-         const xm = this._renderingMesh.sxm();
+         if (DD || (DD = this._renderingMesh.getVerticesData(cD.h.PositionKind)), !DD) return this._boundingInfo = this._mesh.getBoundingInfo(), this;
+         const ED = this._renderingMesh.uaD();
```

#### 1793. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24826-L24827` → after: `L24826-L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24826-L24827) · [Before (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24826-L24827)

```diff
-         } else Qm = (0, gm.b)(mm, xm, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
-         return this._boundingInfo ? this._boundingInfo.reConstruct(Qm.minimum, Qm.maximum) : this._boundingInfo = new nm.e(Qm.minimum, Qm.maximum), this
+         } else aD = (0, vD.d)(DD, ED, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(aD.minimum, aD.maximum) : this._boundingInfo = new TD.b(aD.minimum, aD.maximum), this
```

#### 1794. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24865` → after: `L24865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24865) · [Before (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24865)

```diff
-         const Om = this.fxm();
+         const kD = this.SaD();
```

#### 1795. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24948` → after: `L24948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24948) · [Before (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24948)

```diff
-           Qm._boundingInfo = new nm.e(mm.minimum, mm.maximum)
+           aD._boundingInfo = new TD.b(DD.minimum, DD.maximum)
```

#### 1796. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24954-L24956` → after: `L24954-L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24954-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24954-L24956) · [Before (L24954-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24954-L24956)

```diff
-         this._linesIndexBuffer && (this._mesh.Vxm().mD()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const xm = this._mesh.uxm.indexOf(this);
-         this._mesh.uxm.splice(xm, 1), this.resetDrawCache(void 0, mm)
+         this._linesIndexBuffer && (this._mesh.ZED().bV()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const ED = this._mesh.dED.indexOf(this);
+         this._mesh.dED.splice(ED, 1), this.resetDrawCache(void 0, DD)
```

#### 1797. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24965` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24965) · [Before (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24965)

```diff
-         const Ym = (Xm || am).sxm();
+         const nD = (mD || cD).uaD();
```

#### 1798. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24972` → after: `L24972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24972) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24972)

```diff
-     }(Om = Km.prototype).projectToRef ?? (Om.projectToRef = (0, cm.h)("SubMesh", "projectToRef"))
+     }(kD = ID.prototype).projectToRef ?? (kD.projectToRef = (0, sD.j)("SubMesh", "projectToRef"))
```

#### 1799. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L24974-L24979` → after: `L24974-L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR24974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L24974-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L24974-L24979) · [Before (L24974-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L24974-L24979)

```diff
-   44266: (mm, xm, Qm) => {
-     var am = Qm(43874),
-       Xm = Qm(43756),
-       Om = Qm(44158),
-       nm = Qm(44225),
-       gm = Qm(44033);
+   44635: (DD, ED, aD) => {
+     var cD = aD(44245),
+       mD = aD(44106),
+       kD = aD(44524),
+       TD = aD(44602),
+       vD = aD(44391);
```

#### 1800. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25002-L25003` → after: `L25002-L25003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25002-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25002-L25003) · [Before (L25002-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25002-L25003)

```diff
-       const nm = am.l.JG[7],
-         gm = am.l.JG[8];
+       const TD = cD.l.WK[7],
+         vD = cD.l.WK[8];
```

#### 1801. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25006` → after: `L25006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25006) · [Before (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25006)

```diff
-           for (let Km = 0; Km < 2; ++Km) nm.set(Ym ? xm.x : mm.x, cm ? xm.y : mm.y, Km ? xm.z : mm.z), am.n.TransformCoordinatesToRef(nm, Qm, gm), Xm.minimizeInPlace(gm), Om.maximizeInPlace(gm)
+           for (let ID = 0; ID < 2; ++ID) TD.set(nD ? ED.x : DD.x, sD ? ED.y : DD.y, ID ? ED.z : DD.z), cD.p.TransformCoordinatesToRef(TD, aD, vD), mD.minimizeInPlace(vD), kD.maximizeInPlace(vD)
```

#### 1802. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25010-L25011` → after: `L25010-L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25010-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25010-L25011) · [Before (L25010-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25010-L25011)

```diff
-       const nm = am.l.JG[7];
-       for (let gm = 0; gm < 3 * xm; gm += 3) am.n.TransformCoordinatesFromFloatsToRef(mm[gm], mm[gm + 1], mm[gm + 2], Qm, nm), Xm.minimizeInPlace(nm), Om.maximizeInPlace(nm)
+       const TD = cD.l.WK[7];
+       for (let vD = 0; vD < 3 * ED; vD += 3) cD.p.TransformCoordinatesFromFloatsToRef(DD[vD], DD[vD + 1], DD[vD + 2], aD, TD), mD.minimizeInPlace(TD), kD.maximizeInPlace(TD)
```

#### 1803. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25014` → after: `L25014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25014) · [Before (L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25014)

```diff
-     bm || (bm = !0, nm.d.prototype.thinInstanceAdd = function(mm) {
+     CD || (CD = !0, TD.c.prototype.thinInstanceAdd = function(DD) {
```

#### 1804. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25016` → after: `L25016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25016) · [Before (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25016)

```diff
-       if (!this.Vxm().mD().getCaps().instancedArrays) return Xm.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
+       if (!this.ZED().bV().getCaps().instancedArrays) return mD.b.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
```

#### 1805. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25023` → after: `L25023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25023) · [Before (L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25023)

```diff
-     }, nm.d.prototype.thinInstanceAddSelf = function() {
+     }, TD.c.prototype.thinInstanceAddSelf = function() {
```

#### 1806. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25025-L25028` → after: `L25025-L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25025-L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25025-L25028) · [Before (L25025-L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25025-L25028)

```diff
-       return this.thinInstanceAdd(am.b.IdentityReadOnly, mm)
-     }, nm.d.prototype.thinInstanceRegisterAttribute = function(mm, xm) {
-       mm === gm.j.ColorKind && (mm = gm.j.ColorInstanceKind), this.removeVerticesData(mm), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[mm] = xm, this._userThinInstanceBuffersStorage.sizes[mm] = xm * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, nm.d.prototype.thinInstanceSetMatrixAt = function(mm, xm) {
+       return this.thinInstanceAdd(cD.e.IdentityReadOnly, DD)
+     }, TD.c.prototype.thinInstanceRegisterAttribute = function(DD, ED) {
+       DD === vD.h.ColorKind && (DD = vD.h.ColorInstanceKind), this.removeVerticesData(DD), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[DD] = ED, this._userThinInstanceBuffersStorage.sizes[DD] = ED * Math.max(32, this._thinInstanceDataSt … [truncated]
+     }, TD.c.prototype.thinInstanceSetMatrixAt = function(DD, ED) {
```

#### 1807. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25033` → after: `L25033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25033) · [Before (L25033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25033)

```diff
-     }, nm.d.prototype.thinInstanceSetAttributeAt = function(mm, xm, Qm) {
+     }, TD.c.prototype.thinInstanceSetAttributeAt = function(DD, ED, aD) {
```

#### 1808. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25035-L25036` → after: `L25035-L25036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25035-L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25035-L25036) · [Before (L25035-L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25035-L25036)

```diff
-       return mm === gm.j.ColorKind && (mm = gm.j.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[mm] || xm >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(mm, 0), this._userThinInsta … [truncated]
-     }, Object.defineProperty(nm.d.prototype, "thinInstanceCount", {
+       return DD === vD.h.ColorKind && (DD = vD.h.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[DD] || ED >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(DD, 0), this._userThinInsta … [truncated]
+     }, Object.defineProperty(TD.c.prototype, "thinInstanceCount", {
```

#### 1809. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25046` → after: `L25046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25046) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25046)

```diff
-     }), nm.d.prototype._thinInstanceCreateMatrixBuffer = function(mm, xm) {
+     }), TD.c.prototype._thinInstanceCreateMatrixBuffer = function(DD, ED) {
```

#### 1810. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25048` → after: `L25048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25048) · [Before (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25048)

```diff
-       const am = new gm.c(this.mD(), xm, !Qm, 16, !1, !0);
+       const cD = new vD.e(this.bV(), ED, !aD, 16, !1, !0);
```

#### 1811. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25051` → after: `L25051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25051) · [Before (L25051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25051)

```diff
-     }, nm.d.prototype.Mw = function(mm, xm) {
+     }, TD.c.prototype.QJ = function(DD, ED) {
```

#### 1812. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25058` → after: `L25058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25058) · [Before (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25058)

```diff
-         const am = new gm.c(this.mD(), xm, !0, 16, !1, !0);
+         const cD = new vD.e(this.bV(), ED, !0, 16, !1, !0);
```

#### 1813. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25061-L25064` → after: `L25061-L25064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25061-L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25061-L25064) · [Before (L25061-L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25061-L25064)

```diff
-       } else mm === gm.j.ColorKind && (mm = gm.j.ColorInstanceKind), null === xm ? this._userThinInstanceBuffersStorage?.data[mm] && (this.removeVerticesData(mm), delete this._userThinInstanceBuffersStorage.data[mm], delete this._userThinInstanceBuffersStorage.strides[mm], delete … [truncated]
-     }, nm.d.prototype.thinInstanceBufferUpdated = function(mm) {
-       "matrix" === mm ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(mm), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
-     }, nm.d.prototype.thinInstancePartialBufferUpdate = function(mm, xm, Qm) {
+       } else DD === vD.h.ColorKind && (DD = vD.h.ColorInstanceKind), null === ED ? this._userThinInstanceBuffersStorage?.data[DD] && (this.removeVerticesData(DD), delete this._userThinInstanceBuffersStorage.data[DD], delete this._userThinInstanceBuffersStorage.strides[DD], delete … [truncated]
+     }, TD.c.prototype.thinInstanceBufferUpdated = function(DD) {
+       "matrix" === DD ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(DD), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
+     }, TD.c.prototype.thinInstancePartialBufferUpdate = function(DD, ED, aD) {
```

#### 1814. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25066` → after: `L25066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25066) · [Before (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25066)

```diff
-       else if (mm === gm.j.ColorKind && (mm = gm.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[mm]) {
+       else if (DD === vD.h.ColorKind && (DD = vD.h.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[DD]) {
```

#### 1815. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25073` → after: `L25073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25073) · [Before (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25073)

```diff
-     }, nm.d.prototype.thinInstanceGetWorldMatrices = function() {
+     }, TD.c.prototype.thinInstanceGetWorldMatrices = function() {
```

#### 1816. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25078` → after: `L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25078) · [Before (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25078)

```diff
-         for (let xm = 0; xm < this._thinInstanceDataStorage.instancesCount; ++xm) this._thinInstanceDataStorage.worldMatrices[xm] = am.b.FromArray(mm, 16 * xm)
+         for (let ED = 0; ED < this._thinInstanceDataStorage.instancesCount; ++ED) this._thinInstanceDataStorage.worldMatrices[ED] = cD.e.FromArray(DD, 16 * ED)
```

#### 1817. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25081` → after: `L25081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25081) · [Before (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25081)

```diff
-     }, nm.d.prototype.thinInstanceRefreshBoundingInfo = function() {
+     }, TD.c.prototype.thinInstanceRefreshBoundingInfo = function() {
```

#### 1818. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25098-L25103` → after: `L25098-L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25098-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25098-L25103) · [Before (L25098-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25098-L25103)

```diff
-               Pm = am.l.JG[1],
-               tm = am.l.JG[2],
-               Jm = am.l.JG[3],
-               Am = am.l.JG[4],
-               Zm = am.l.JG[5],
-               km = am.l.JG[6],
+               eD = cD.l.WK[1],
+               bD = cD.l.WK[2],
+               WD = cD.l.WK[3],
+               wD = cD.l.WK[4],
+               MD = cD.l.WK[5],
+               AD = cD.l.WK[6],
```

#### 1819. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25117` → after: `L25117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25117) · [Before (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25117)

```diff
-               }, null, gm.j.PositionKind);
+               }, null, vD.h.PositionKind);
```

#### 1820. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25119` → after: `L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25119) · [Before (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25119)

```diff
-               Km(Xm, Tm, Zm, km), ym(Zm, km, Sm), Pm.minimizeInPlace(Zm), tm.maximizeInPlace(km), am.b.FromArrayToRef(Vm, 16 * Om, om), Sm ? em(Zm, km, om, Jm, Am) : Fm(Xm, Tm, om, Jm, Am)
+               ID(mD, GD, MD, AD), uD(MD, AD, ND), eD.minimizeInPlace(MD), bD.maximizeInPlace(AD), cD.e.FromArrayToRef(FD, 16 * kD, PD), ND ? yD(MD, AD, PD, WD, wD) : SD(mD, GD, PD, WD, wD)
```

#### 1821. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25121` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25121) · [Before (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25121)

```diff
-             return !(!isFinite(Pm.x) || !isFinite(Jm.x)) && (mm.getBoundingInfo().reConstruct(Jm, Am), mm.rawBoundingInfo = new Om.e(Pm, tm), function(mm, xm) {
+             return !(!isFinite(eD.x) || !isFinite(WD.x)) && (DD.getBoundingInfo().reConstruct(WD, wD), DD.rawBoundingInfo = new kD.b(eD, bD), function(DD, ED) {
```

#### 1822. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25133` → after: `L25133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25133) · [Before (L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25133)

```diff
-         this.rawBoundingInfo = new Om.e(mm.minimum, mm.maximum)
+         this.rawBoundingInfo = new kD.b(DD.minimum, DD.maximum)
```

#### 1823. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25139` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25139) · [Before (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25139)

```diff
-       am.l.JG[0].setAll(Number.POSITIVE_INFINITY), am.l.JG[1].setAll(Number.NEGATIVE_INFINITY);
+       cD.l.WK[0].setAll(Number.POSITIVE_INFINITY), cD.l.WK[1].setAll(Number.NEGATIVE_INFINITY);
```

#### 1824. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25141-L25142` → after: `L25141-L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25141-L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25141-L25142) · [Before (L25141-L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25141-L25142)

```diff
-         am.b.FromArrayToRef(Vm, 16 * Om, am.l.Matrix[0]);
-         for (let mm = 0; mm < nm.length; ++mm) am.n.TransformCoordinatesToRef(nm[mm], am.l.Matrix[0], am.l.JG[2]), am.l.JG[0].minimizeInPlace(am.l.JG[2]), am.l.JG[1].maximizeInPlace(am.l.JG[2])
+         cD.e.FromArrayToRef(FD, 16 * kD, cD.l.Matrix[0]);
+         for (let DD = 0; DD < TD.length; ++DD) cD.p.TransformCoordinatesToRef(TD[DD], cD.l.Matrix[0], cD.l.WK[2]), cD.l.WK[0].minimizeInPlace(cD.l.WK[2]), cD.l.WK[1].maximizeInPlace(cD.l.WK[2])
```

#### 1825. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25144-L25145` → after: `L25144-L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25144-L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25144-L25145) · [Before (L25144-L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25144-L25145)

```diff
-       bm.reConstruct(am.l.JG[0], am.l.JG[1]), this._updateBoundingInfo()
-     }, nm.d.prototype._thinInstanceRecreateBuffer = function(mm) {
+       CD.reConstruct(cD.l.WK[0], cD.l.WK[1]), this._updateBoundingInfo()
+     }, TD.c.prototype._thinInstanceRecreateBuffer = function(DD) {
```

#### 1826. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25147-L25148` → after: `L25147-L25148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25147-L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25147-L25148) · [Before (L25147-L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25147-L25148)

```diff
-       "matrix" === mm ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, xm)) : "previousMatrix" === mm ? this._scene.needsPreviousWorldMatr … [truncated]
-     }, nm.d.prototype._thinInstanceUpdateBufferSize = function(mm) {
+       "matrix" === DD ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, ED)) : "previousMatrix" === DD ? this._scene.needsPreviousWorldMatr … [truncated]
+     }, TD.c.prototype._thinInstanceUpdateBufferSize = function(DD) {
```

#### 1827. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25150` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25150) · [Before (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25150)

```diff
-       mm === gm.j.ColorKind && (mm = gm.j.ColorInstanceKind);
+       DD === vD.h.ColorKind && (DD = vD.h.ColorInstanceKind);
```

#### 1828. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25164` → after: `L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25164) · [Before (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25164)

```diff
-         Qm ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Om, !1), this._thinInstanceDataStorage.matrixData = Om, this._thinInstanceDataStorage.matrixBufferSize = Ym, this._scene … [truncated]
+         aD ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", kD, !1), this._thinInstanceDataStorage.matrixData = kD, this._thinInstanceDataStorage.matrixBufferSize = nD, this._scene … [truncated]
```

#### 1829. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25166` → after: `L25166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25166) · [Before (L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25166)

```diff
-     }, nm.d.prototype._thinInstanceInitializeUserStorage = function() {
+     }, TD.c.prototype._thinInstanceInitializeUserStorage = function() {
```

#### 1830. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25173` → after: `L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25173) · [Before (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25173)

```diff
-     }, nm.d.prototype._disposeThinInstanceSpecificData = function() {
+     }, TD.c.prototype._disposeThinInstanceSpecificData = function() {
```

#### 1831. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25177` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25177) · [Before (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25177)

```diff
-   44259: (mm, xm, Qm) => {
+   44622: (DD, ED, aD) => {
```

#### 1832. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25179` → after: `L25179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25179) · [Before (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25179)

```diff
-       d: () => bm
+       e: () => CD
```

#### 1833. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25181-L25187` → after: `L25181-L25187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25181-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25181-L25187) · [Before (L25181-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25181-L25187)

```diff
-     var am, Xm, Om, nm, gm = Qm(43914),
-       Ym = Qm(43921),
-       cm = Qm(43934),
-       Km = Qm(43736),
-       ym = Qm(43874),
-       em = Qm(44117),
-       Fm = Qm(43785);
+     var cD, mD, kD, TD, vD = aD(44281),
+       nD = aD(44284),
+       sD = aD(44295),
+       ID = aD(44077),
+       uD = aD(44245),
+       yD = aD(44471),
+       SD = aD(44141);
```

#### 1834. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25190` → after: `L25190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25190) · [Before (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25190)

```diff
-       let xm, Qm, am, Xm, Om, nm, Fm, bm, Vm, Dm = em.c,
+       let ED, aD, cD, mD, kD, TD, SD, CD, FD, jD = yD.d,
```

#### 1835. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25224` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25224) · [Before (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25224)

```diff
-           super(xm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new ym.n(0, 0, 1), this._up = new ym.n(0, 1, 0), this._right = new ym.n(1, 0, 0), this._position = (0, gm.j)(this, um, ym.n.Zero()), this._rotation = ((0, gm.j)(this, P … [truncated]
+           super(ED, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new uD.p(0, 0, 1), this._up = new uD.p(0, 1, 0), this._right = new uD.p(1, 0, 0), this._position = (0, vD.j)(this, VD, uD.p.Zero()), this._rotation = ((0, vD.j)(this, e … [truncated]
```

#### 1836. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25263` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25263) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25263)

```diff
-           return ym.n.TransformNormalFromFloatsToRef(0, 0, this.Vxm().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+           return uD.p.TransformNormalFromFloatsToRef(0, 0, this.ZED().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
```

#### 1837. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25266` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25266) · [Before (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25266)

```diff
-           return ym.n.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
+           return uD.p.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
```

#### 1838. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25269` → after: `L25269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25269) · [Before (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25269)

```diff
-           return ym.n.TransformNormalFromFloatsToRef(this.Vxm().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
+           return uD.p.TransformNormalFromFloatsToRef(this.ZED().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
```

#### 1839. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25272` → after: `L25272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25272) · [Before (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25272)

```diff
-           return this._poseMatrix ? (this._poseMatrix.Dmm(mm), this) : (this._poseMatrix = mm.clone(), this)
+           return this._poseMatrix ? (this._poseMatrix.ODD(DD), this) : (this._poseMatrix = DD.clone(), this)
```

#### 1840. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25275` → after: `L25275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25275) · [Before (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25275)

```diff
-           return this._poseMatrix || (this._poseMatrix = ym.b.Identity()), this._poseMatrix
+           return this._poseMatrix || (this._poseMatrix = uD.e.Identity()), this._poseMatrix
```

#### 1841. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25300` → after: `L25300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25300) · [Before (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25300)

```diff
-           return this._pivotMatrix.Dmm(mm), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = xm, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatri … [truncated]
+           return this._pivotMatrix.ODD(DD), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = ED, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatri … [truncated]
```

#### 1842. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25316` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25316) · [Before (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25316)

```diff
-           return mm ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.setAll(0), this._rotationQuaternion = this._rotationQuaternion || ym.f.Identity(), mm.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatri … [truncated]
+           return DD ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.setAll(0), this._rotationQuaternion = this._rotationQuaternion || uD.g.Identity(), DD.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatri … [truncated]
```

#### 1843. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25336` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25336) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25336)

```diff
-             this.parent.getWorldMatrix().invertToRef(mm), ym.n.TransformCoordinatesFromFloatsToRef(xm, Qm, am, mm, this.position)
+             this.parent.getWorldMatrix().invertToRef(DD), uD.p.TransformCoordinatesFromFloatsToRef(ED, aD, cD, DD, this.position)
```

#### 1844. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25338` → after: `L25338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25338) · [Before (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25338)

```diff
-           return this._absolutePosition.Dmm(mm), this
+           return this._absolutePosition.ODD(DD), this
```

#### 1845. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25341` → after: `L25341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25341) · [Before (L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25341)

```diff
-           return this.computeWorldMatrix(), this.position = ym.n.TransformNormal(mm, this._localMatrix), this
+           return this.computeWorldMatrix(), this.position = uD.p.TransformNormal(DD, this._localMatrix), this
```

#### 1846. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25346` → after: `L25346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25346) · [Before (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25346)

```diff
-           return this._localMatrix.invertToRef(mm), ym.n.TransformNormal(this.position, mm)
+           return this._localMatrix.invertToRef(DD), uD.p.TransformNormal(this.position, DD)
```

#### 1847. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25349` → after: `L25349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25349) · [Before (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25349)

```diff
-           return this.computeWorldMatrix(!0), this.position = ym.n.TransformCoordinates(mm, this._localMatrix), this
+           return this.computeWorldMatrix(!0), this.position = uD.p.TransformCoordinates(DD, this._localMatrix), this
```

#### 1848. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25366` → after: `L25366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25366) · [Before (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25366)

```diff
-               ym.f.FromEulerVectorToRef(this.rotation, mm);
+               uD.g.FromEulerVectorToRef(this.rotation, DD);
```

#### 1849. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25374` → after: `L25374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25374) · [Before (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25374)

```diff
-           const xm = ym.n.Zero();
+           const ED = uD.p.Zero();
```

#### 1850. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25378` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25378) · [Before (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25378)

```diff
-           return ym.n.TransformNormalToRef(mm, this.getWorldMatrix(), xm), this
+           return uD.p.TransformNormalToRef(DD, this.getWorldMatrix(), ED), this
```

#### 1851. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25387` → after: `L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25387) · [Before (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25387)

```diff
-           return this.rotationQuaternion ? ym.f.RotationYawPitchRollToRef(Xm + xm, nm + Qm, am, this.rotationQuaternion) : (this.rotation.x = nm + Qm, this.rotation.y = Xm + xm, this.rotation.z = am), this
+           return this.rotationQuaternion ? uD.g.RotationYawPitchRollToRef(mD + ED, TD + aD, cD, this.rotationQuaternion) : (this.rotation.x = TD + aD, this.rotation.y = mD + ED, this.rotation.z = cD), this
```

#### 1852. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25391` → after: `L25391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25391) · [Before (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25391)

```diff
-           0 == this.Vxm().getRenderId() && this.computeWorldMatrix(!0);
+           0 == this.ZED().getRenderId() && this.computeWorldMatrix(!0);
```

#### 1853. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25395` → after: `L25395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25395) · [Before (L25395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25395)

```diff
-             Qm.invertToRef(xm), mm = ym.n.TransformCoordinates(mm, xm)
+             aD.invertToRef(ED), DD = uD.p.TransformCoordinates(DD, ED)
```

#### 1854. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25397` → after: `L25397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25397) · [Before (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25397)

```diff
-           return this.setPivotMatrix(ym.b.Translation(-mm.x, -mm.y, -mm.z), !0)
+           return this.setPivotMatrix(uD.e.Translation(-DD.x, -DD.y, -DD.z), !0)
```

#### 1855. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25400` → after: `L25400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25400) · [Before (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25400)

```diff
-           const mm = ym.n.Zero();
+           const DD = uD.p.Zero();
```

#### 1856. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25407` → after: `L25407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25407) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25407)

```diff
-           const mm = ym.n.Zero();
+           const DD = uD.p.Zero();
```

#### 1857. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25411` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25411) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25411)

```diff
-           return this.getPivotPointToRef(mm), ym.n.TransformCoordinatesToRef(mm, this.getWorldMatrix(), mm), this
+           return this.getPivotPointToRef(DD), uD.p.TransformCoordinatesToRef(DD, this.getWorldMatrix(), DD), this
```

#### 1858. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25424-L25425` → after: `L25424-L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25424-L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25424-L25425) · [Before (L25424-L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25424-L25425)

```diff
-             Om = ym.l.JG[0],
-             nm = ym.l.JG[1],
+             kD = uD.l.WK[0],
+             TD = uD.l.WK[1],
```

#### 1859. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25427` → after: `L25427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25427) · [Before (L25427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25427)

```diff
-           ym.b.IdentityToRef(gm);
+           uD.e.IdentityToRef(vD);
```

#### 1860. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25431` → after: `L25431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25431) · [Before (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25431)

```diff
-           return cm || (cm = mm._TmpRotation, ym.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, cm)), ym.b.ComposeToRef(this.Vy, cm, this.position, Ym), this.parent && Ym.multiplyToRef(this.parent.computeWorldMatrix(!0), Ym), xm && (xm.computeWo … [truncated]
+           return sD || (sD = DD._TmpRotation, uD.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, sD)), uD.e.ComposeToRef(this.ey, sD, this.position, nD), this.parent && nD.multiplyToRef(this.parent.computeWorldMatrix(!0), nD), ED && (ED.computeWo … [truncated]
```

#### 1861. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25460` → after: `L25460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25460) · [Before (L25460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25460)

```diff
-               mm.invertToRef(am), xm = ym.n.TransformNormal(xm, am), mm.determinant() < 0 && (Qm *= -1)
+               DD.invertToRef(cD), ED = uD.p.TransformNormal(ED, cD), DD.determinant() < 0 && (aD *= -1)
```

#### 1862. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25462-L25463` → after: `L25462-L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25462-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25462-L25463) · [Before (L25462-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25462-L25463)

```diff
-             Xm = ym.f.RotationAxisToRef(xm, Qm, mm._RotationAxisCache), Xm.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
-           } else Xm = ym.f.RotationAxisToRef(xm, Qm, mm._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Xm, this.rotationQuaternion);
+             mD = uD.g.RotationAxisToRef(ED, aD, DD._RotationAxisCache), mD.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
+           } else mD = uD.g.RotationAxisToRef(ED, aD, DD._RotationAxisCache), this.rotationQuaternion.multiplyToRef(mD, this.rotationQuaternion);
```

#### 1863. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25467-L25470` → after: `L25467-L25470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25467-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25467-L25470) · [Before (L25467-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25467-L25470)

```diff
-           xm.normalize(), this.rotationQuaternion || (this.rotationQuaternion = ym.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.setAll(0));
-           const am = ym.l.JG[0],
-             Xm = ym.l.JG[1],
-             Om = ym.l.JG[2],
+           ED.normalize(), this.rotationQuaternion || (this.rotationQuaternion = uD.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.setAll(0));
+           const cD = uD.l.WK[0],
+             mD = uD.l.WK[1],
+             kD = uD.l.WK[2],
```

#### 1864. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25476` → after: `L25476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25476) · [Before (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25476)

```diff
-           return mm.subtractToRef(this.position, am), ym.b.TranslationToRef(am.x, am.y, am.z, gm), ym.b.TranslationToRef(-am.x, -am.y, -am.z, Ym), ym.b.RotationAxisToRef(xm, Qm, cm), Ym.multiplyToRef(cm, Km), Km.multiplyToRef(gm, Km), Km.decompose(Xm, nm, Om), this.position.addIn … [truncated]
+           return DD.subtractToRef(this.position, cD), uD.e.TranslationToRef(cD.x, cD.y, cD.z, vD), uD.e.TranslationToRef(-cD.x, -cD.y, -cD.z, nD), uD.e.RotationAxisToRef(ED, aD, sD), nD.multiplyToRef(sD, ID), ID.multiplyToRef(vD, ID), ID.decompose(mD, TD, kD), this.position.addIn … [truncated]
```

#### 1865. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25489` → after: `L25489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25489) · [Before (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25489)

```diff
-           this.rotationQuaternion ? am = this.rotationQuaternion : (am = ym.l.Quaternion[1], ym.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, am));
+           this.rotationQuaternion ? cD = this.rotationQuaternion : (cD = uD.l.Quaternion[1], uD.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, cD));
```

#### 1866. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25491` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25491) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25491)

```diff
-           return ym.f.RotationYawPitchRollToRef(xm, mm, Qm, Xm), am.multiplyInPlace(Xm), this.rotationQuaternion || am.toEulerAnglesToRef(this.rotation), this
+           return uD.g.RotationYawPitchRollToRef(ED, DD, aD, mD), cD.multiplyInPlace(mD), this.rotationQuaternion || cD.toEulerAnglesToRef(this.rotation), this
```

#### 1867. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25503` → after: `L25503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25503) · [Before (L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25503)

```diff
-           const am = this.Vxm().getRenderId();
+           const cD = this.ZED().getRenderId();
```

#### 1868. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25505` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25505) · [Before (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25505)

```diff
-           Qm = Qm || this.Vxm().activeCamera, this._updateCache();
+           aD = aD || this.ZED().activeCamera, this._updateCache();
```

#### 1869. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25517` → after: `L25517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25517) · [Before (L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25517)

```diff
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(ym.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.copyFromFloats(0, 0, 0))
+               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(uD.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.copyFromFloats(0, 0, 0))
```

#### 1870. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25519` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25519) · [Before (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25519)

```diff
-           } else gm = mm._TmpRotation, ym.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, gm);
+           } else vD = DD._TmpRotation, uD.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, vD);
```

#### 1871. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25522` → after: `L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25522) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25522)

```diff
-             ym.b.ScalingToRef(nm.x, nm.y, nm.z, mm);
+             uD.e.ScalingToRef(TD.x, TD.y, TD.z, DD);
```

#### 1872. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25525` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25525) · [Before (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25525)

```diff
-           } else ym.b.ComposeToRef(nm, gm, Ym, this._localMatrix);
+           } else uD.e.ComposeToRef(TD, vD, nD, this._localMatrix);
```

#### 1873. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25531-L25533` → after: `L25531-L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25531-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25531-L25533) · [Before (L25531-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25531-L25533)

```diff
-               } else ym.l.Matrix[7].Dmm(Om.getWorldMatrix());
-               const xm = ym.l.JG[5],
-                 Qm = ym.l.JG[6],
+               } else uD.l.Matrix[7].ODD(kD.getWorldMatrix());
+               const ED = uD.l.WK[5],
+                 aD = uD.l.WK[6],
```

#### 1874. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25535` → after: `L25535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25535) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25535)

```diff
-               ym.l.Matrix[7].decompose(Qm, am, xm), ym.b.ScalingToRef(Qm.x, Qm.y, Qm.z, ym.l.Matrix[7]), ym.l.Matrix[7].setTranslation(xm), mm.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(am, xm), this._localMatrix.setTranslation(xm)), this._local … [truncated]
+               uD.l.Matrix[7].decompose(aD, cD, ED), uD.e.ScalingToRef(aD.x, aD.y, aD.z, uD.l.Matrix[7]), uD.l.Matrix[7].setTranslation(ED), DD.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(cD, ED), this._localMatrix.setTranslation(ED)), this._local … [truncated]
```

#### 1875. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25541` → after: `L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25541) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25541)

```diff
-           } else this._worldMatrix.Dmm(this._localMatrix);
+           } else this._worldMatrix.ODD(this._localMatrix);
```

#### 1876. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25544` → after: `L25544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25544) · [Before (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25544)

```diff
-               const xm = ym.l.JG[0];
+               const ED = uD.l.WK[0];
```

#### 1877. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25548-L25549` → after: `L25548-L25549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25548-L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25548-L25549) · [Before (L25548-L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25548-L25549)

```diff
-               const Xm = ym.l.JG[1];
-               ym.n.TransformCoordinatesToRef(am, ym.l.Matrix[1], Xm), Xm.normalize();
+               const mD = uD.l.WK[1];
+               uD.p.TransformCoordinatesToRef(cD, uD.l.Matrix[1], mD), mD.normalize();
```

#### 1878. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25553-L25557` → after: `L25553-L25557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25553-L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25553-L25557) · [Before (L25553-L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25553-L25557)

```diff
-               if (ym.f.RotationYawPitchRollToRef(Om, gm, 0, ym.l.Quaternion[0]), (this.billboardMode & mm.BILLBOARDMODE_ALL) !== mm.BILLBOARDMODE_ALL) {
-                 const xm = ym.l.JG[1];
-                 ym.l.Quaternion[0].toEulerAnglesToRef(xm), (this.billboardMode & mm.BILLBOARDMODE_X) !== mm.BILLBOARDMODE_X && (xm.x = 0), (this.billboardMode & mm.BILLBOARDMODE_Y) !== mm.BILLBOARDMODE_Y && (xm.y = 0), (this.billboardMode & mm.BILLBOARDMODE_Z) !== mm.BILLBOARDMOD … [truncated]
-               } else ym.b.FromQuaternionToRef(ym.l.Quaternion[0], ym.l.Matrix[0]);
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(ym.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(ym.l.JG[0])
+               if (uD.g.RotationYawPitchRollToRef(kD, vD, 0, uD.l.Quaternion[0]), (this.billboardMode & DD.BILLBOARDMODE_ALL) !== DD.BILLBOARDMODE_ALL) {
+                 const ED = uD.l.WK[1];
+                 uD.l.Quaternion[0].toEulerAnglesToRef(ED), (this.billboardMode & DD.BILLBOARDMODE_X) !== DD.BILLBOARDMODE_X && (ED.x = 0), (this.billboardMode & DD.BILLBOARDMODE_Y) !== DD.BILLBOARDMODE_Y && (ED.y = 0), (this.billboardMode & DD.BILLBOARDMODE_Z) !== DD.BILLBOARDMOD … [truncated]
+               } else uD.e.FromQuaternionToRef(uD.l.Quaternion[0], uD.l.Matrix[0]);
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(uD.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(uD.l.WK[0])
```

#### 1879. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25559-L25561` → after: `L25559-L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25559-L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25559-L25561) · [Before (L25559-L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25559-L25561)

```diff
-               const xm = ym.l.JG[0];
-               this._worldMatrix.getTranslationToRef(xm), ym.l.Matrix[1].Dmm(Qm.getViewMatrix());
-               const am = this.Vxm().useRightHandedSystem;
+               const ED = uD.l.WK[0];
+               this._worldMatrix.getTranslationToRef(ED), uD.l.Matrix[1].ODD(aD.getViewMatrix());
+               const cD = this.ZED().useRightHandedSystem;
```

#### 1880. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25564-L25565` → after: `L25564-L25565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25564-L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25564-L25565) · [Before (L25564-L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25564-L25565)

```diff
-                 const xm = ym.l.JG[1];
-                 ym.l.Quaternion[0].toEulerAnglesToRef(xm), (this.billboardMode & mm.BILLBOARDMODE_X) !== mm.BILLBOARDMODE_X && (xm.x = 0), (this.billboardMode & mm.BILLBOARDMODE_Y) !== mm.BILLBOARDMODE_Y && (xm.y = 0), (this.billboardMode & mm.BILLBOARDMODE_Z) !== mm.BILLBOARDMOD … [truncated]
+                 const ED = uD.l.WK[1];
+                 uD.l.Quaternion[0].toEulerAnglesToRef(ED), (this.billboardMode & DD.BILLBOARDMODE_X) !== DD.BILLBOARDMODE_X && (ED.x = 0), (this.billboardMode & DD.BILLBOARDMODE_Y) !== DD.BILLBOARDMODE_Y && (ED.y = 0), (this.billboardMode & DD.BILLBOARDMODE_Z) !== DD.BILLBOARDMOD … [truncated]
```

#### 1881. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25567-L25568` → after: `L25567-L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25567-L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25567-L25568) · [Before (L25567-L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25567-L25568)

```diff
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(ym.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(ym.l.JG[0])
-             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Om && Om._nonUniformScaling ? this._updateNonUniformScalingState(Om._nonUniformScaling) : this._up … [truncated]
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(uD.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(uD.l.WK[0])
+             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : kD && kD._nonUniformScaling ? this._updateNonUniformScalingState(kD._nonUniformScaling) : this._up … [truncated]
```

#### 1882. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25581` → after: `L25581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25581) · [Before (L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25581)

```diff
-                 mm.decompose(Qm.Vy, xm, Qm.position), Qm.rotationQuaternion ? Qm.rotationQuaternion.Dmm(xm) : xm.toEulerAnglesToRef(Qm.rotation)
+                 DD.decompose(aD.ey, ED, aD.position), aD.rotationQuaternion ? aD.rotationQuaternion.ODD(ED) : ED.toEulerAnglesToRef(aD.rotation)
```

#### 1883. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25585` → after: `L25585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25585) · [Before (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25585)

```diff
-           this.Vy.copyFromFloats(1, 1, 1), this.position.copyFromFloats(0, 0, 0), this.rotation.copyFromFloats(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = ym.f.Identity()), this._worldMatrix = ym.b.Identity()
+           this.ey.copyFromFloats(1, 1, 1), this.position.copyFromFloats(0, 0, 0), this.rotation.copyFromFloats(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = uD.g.Identity()), this._worldMatrix = uD.e.Identity()
```

#### 1884. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25596` → after: `L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25596) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25596)

```diff
-           return mm || (mm = this.Vxm().activeCamera), ym.n.TransformCoordinates(this.getAbsolutePosition(), mm.getViewMatrix())
+           return DD || (DD = this.ZED().activeCamera), uD.p.TransformCoordinates(this.getAbsolutePosition(), DD.getViewMatrix())
```

#### 1885. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25600` → after: `L25600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25600) · [Before (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25600)

```diff
-           return mm || (mm = this.Vxm().activeCamera), this.getAbsolutePosition().subtract(mm.globalPosition).length()
+           return DD || (DD = this.ZED().activeCamera), this.getAbsolutePosition().subtract(DD.globalPosition).length()
```

#### 1886. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25603` → after: `L25603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25603) · [Before (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25603)

```diff
-           const Xm = cm.d.Clone((() => new mm(xm, this.Vxm())), this);
+           const mD = sD.c.Clone((() => new DD(ED, this.ZED())), this);
```

#### 1887. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25614-L25615` → after: `L25614-L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25614-L25615) · [Before (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25614-L25615)

```diff
-           const xm = cm.d.Serialize(this, mm);
-           return xm.type = this.getClassName(), xm.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(xm), xm.localMatrix = this.getPivotMatrix().bxm(), xm.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (xm.freezeWorldMatrix = !0), cm.d.AppendSeri … [truncated]
+           const ED = sD.c.Serialize(this, DD);
+           return ED.type = this.getClassName(), ED.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(ED), ED.localMatrix = this.getPivotMatrix().gED(), ED.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (ED.freezeWorldMatrix = !0), sD.c.AppendSeri … [truncated]
```

#### 1888. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25623` → after: `L25623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25623) · [Before (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25623)

```diff
-           if (this.Vxm().stopAnimation(this), this.Vxm().removeTransformNode(this), this._parentContainer) {
+           if (this.ZED().stopAnimation(this), this.ZED().removeTransformNode(this), this._parentContainer) {
```

#### 1889. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25645` → after: `L25645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25645) · [Before (L25645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25645)

```diff
-           return this.Vy.scaleInPlace(Ym), xm && (this.rotationQuaternion && Xm ? this.rotationQuaternion.Dmm(Xm) : this.rotation && am && this.rotation.Dmm(am)), this
+           return this.ey.scaleInPlace(nD), ED && (this.rotationQuaternion && mD ? this.rotationQuaternion.ODD(mD) : this.rotation && cD && this.rotation.ODD(cD)), this
```

#### 1890. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25652` → after: `L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25652) · [Before (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25652)

```diff
-         xm = [(0, Ym.B)("position")], Qm = [(0, Ym.B)("rotation")], am = [(0, Ym.v)("rotationQuaternion")], Xm = [(0, Ym.B)("Vy")], Om = [(0, Ym.D)("billboardMode")], nm = [(0, Ym.D)()], Fm = [(0, Ym.D)("infiniteDistance")], bm = [(0, Ym.D)()], Vm = [(0, Ym.D)()], (0, gm.i)(null, … [truncated]
+         ED = [(0, nD.s)("position")], aD = [(0, nD.s)("rotation")], cD = [(0, nD.p)("rotationQuaternion")], mD = [(0, nD.s)("ey")], kD = [(0, nD.u)("billboardMode")], TD = [(0, nD.u)()], SD = [(0, nD.u)("infiniteDistance")], CD = [(0, nD.u)()], FD = [(0, nD.u)()], (0, vD.g)(null, … [truncated]
```

#### 1891. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25665` → after: `L25665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25665) · [Before (L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25665)

```diff
-         }, um, Pm), (0, gm.i)(null, null, Qm, {
+         }, VD, eD), (0, vD.g)(null, null, aD, {
```

#### 1892. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25678` → after: `L25678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25678) · [Before (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25678)

```diff
-         }, tm, Jm), (0, gm.i)(null, null, am, {
+         }, bD, WD), (0, vD.g)(null, null, cD, {
```

#### 1893. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25691` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25691) · [Before (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25691)

```diff
-         }, Am, Zm), (0, gm.i)(null, null, Xm, {
+         }, wD, MD), (0, vD.g)(null, null, mD, {
```

#### 1894. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25704` → after: `L25704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25704) · [Before (L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25704)

```diff
-         }, km, om), (0, gm.i)(null, null, Om, {
+         }, AD, PD), (0, vD.g)(null, null, kD, {
```

#### 1895. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25717` → after: `L25717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25717) · [Before (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25717)

```diff
-         }, Sm, Tm), (0, gm.i)(null, null, nm, {
+         }, ND, GD), (0, vD.g)(null, null, TD, {
```

#### 1896. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25730` → after: `L25730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25730) · [Before (L25730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25730)

```diff
-         }, rm, dm), (0, gm.i)(null, null, Fm, {
+         }, tD, KD), (0, vD.g)(null, null, SD, {
```

#### 1897. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25743` → after: `L25743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25743) · [Before (L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25743)

```diff
-         }, sm, Gm), (0, gm.i)(null, null, bm, {
+         }, HD, QD), (0, vD.g)(null, null, CD, {
```

#### 1898. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25756` → after: `L25756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25756) · [Before (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25756)

```diff
-         }, fm, hm), (0, gm.i)(null, null, Vm, {
+         }, rD, qD), (0, vD.g)(null, null, FD, {
```

#### 1899. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25775` → after: `L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25775) · [Before (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25775)

```diff
-       })(), mm.BILLBOARDMODE_NONE = 0, mm.BILLBOARDMODE_X = 1, mm.BILLBOARDMODE_Y = 2, mm.BILLBOARDMODE_Z = 4, mm.BILLBOARDMODE_ALL = 7, mm.BILLBOARDMODE_USE_POSITION = 128, mm.BillboardUseParentOrientation = !1, mm._TmpRotation = ym.f.Zero(), mm._TmpScaling = ym.n.Zero(), mm._Tm … [truncated]
+       })(), DD.BILLBOARDMODE_NONE = 0, DD.BILLBOARDMODE_X = 1, DD.BILLBOARDMODE_Y = 2, DD.BILLBOARDMODE_Z = 4, DD.BILLBOARDMODE_ALL = 7, DD.BILLBOARDMODE_USE_POSITION = 128, DD.BillboardUseParentOrientation = !1, DD._TmpRotation = uD.g.Zero(), DD._TmpScaling = uD.p.Zero(), DD._Tm … [truncated]
```

#### 1900. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25777` → after: `L25777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25777) · [Before (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25777)

```diff
-     (am = bm.prototype).Nxm ?? (am.Nxm = (0, Fm.h)("TransformNode", "Nxm")), (Xm = bm.prototype).applyImpulse ?? (Xm.applyImpulse = (0, Fm.h)("TransformNode", "applyImpulse")), (Om = bm.prototype).applyAngularImpulse ?? (Om.applyAngularImpulse = (0, Fm.h)("TransformNode", "applyA … [truncated]
+     (cD = CD.prototype).jaD ?? (cD.jaD = (0, SD.j)("TransformNode", "jaD")), (mD = CD.prototype).applyImpulse ?? (mD.applyImpulse = (0, SD.j)("TransformNode", "applyImpulse")), (kD = CD.prototype).applyAngularImpulse ?? (kD.applyAngularImpulse = (0, SD.j)("TransformNode", "applyA … [truncated]
```

#### 1901. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25779` → after: `L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25779) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25779)

```diff
-   43888: (mm, xm, Qm) => {
+   44257: (DD, ED, aD) => {
```

#### 1902. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25792` → after: `L25792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25792) · [Before (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25792)

```diff
-       j: () => nm
+       l: () => TD
```

#### 1903. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25817` → after: `L25817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25817) · [Before (L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25817)

```diff
-   44230: (mm, xm, Qm) => {
+   44605: (DD, ED, aD) => {
```

#### 1904. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25871-L25873` → after: `L25872-L25873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25872-L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25872-L25873) · [Before (L25871-L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25871-L25873)

```diff
-       i: () => Ym,
-       l: () => gm,
-       p: () => nm
+       g: () => vD,
+       i: () => TD
```

#### 1905. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25876` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25876) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25876)

```diff
-   43924: (mm, xm, Qm) => {
+   44286: (DD, ED, aD) => {
```

#### 1906. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25879` → after: `L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25879) · [Before (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25879)

```diff
-       h: () => cm
+       g: () => sD
```

#### 1907. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25897` → after: `L25897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25897) · [Before (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25897)

```diff
-       return "function" === typeof mm ? mm : mm?.constructor
+       return "function" === typeof DD ? DD : DD?.constructor
```

#### 1908. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25901` → after: `L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25901) · [Before (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25901)

```diff
-       if (!mm) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(nm)}) polyfill must run before decorated classes are evaluated.`);
+       if (!DD) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(TD)}) polyfill must run before decorated classes are evaluated.`);
```

#### 1909. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25922` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25922) · [Before (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25922)

```diff
-   43921: (mm, xm, Qm) => {
+   44284: (DD, ED, aD) => {
```

#### 1910. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25924-L25928` → after: `L25924-L25925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25924-L25925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25924-L25925) · [Before (L25924-L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25924-L25928)

```diff
-       B: () => Km,
-       D: () => nm,
-       d: () => Om,
-       f: () => Dm,
-       h: () => em,
+       e: () => kD,
+       g: () => jD,
```

#### 1911. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25932-L25934` → after: `L25931-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25931-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25931-L25934) · [Before (L25932-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25932-L25934)

```diff
-       r: () => ym,
-       v: () => bm,
-       z: () => gm
+       p: () => CD,
+       q: () => vD,
+       s: () => ID,
+       u: () => TD
```

#### 1912. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25936` → after: `L25936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L25936) · [Before (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L25936)

```diff
-     var am = Qm(43924);
+     var cD = aD(44286);
```

#### 1913. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26031` → after: `L26031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26031) · [Before (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26031)

```diff
-   43934: (mm, xm, Qm) => {
+   44295: (DD, ED, aD) => {
```

#### 1914. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26033` → after: `L26033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26033) · [Before (L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26033)

```diff
-       d: () => cm
+       c: () => sD
```

#### 1915. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26035-L26039` → after: `L26035-L26039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26035-L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26035-L26039) · [Before (L26035-L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26035-L26039)

```diff
-     var am = Qm(43785),
-       Xm = Qm(43942),
-       Om = Qm(43950),
-       nm = Qm(43874),
-       gm = Qm(43924);
+     var cD = aD(44141),
+       mD = aD(44299),
+       kD = aD(44308),
+       TD = aD(44245),
+       vD = aD(44286);
```

#### 1916. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26043-L26044` → after: `L26043-L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26043-L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26043-L26044) · [Before (L26043-L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26043-L26044)

```diff
-       Xm.b && Xm.b.HasTags(xm) && Xm.b.AddTagsTo(Om, Xm.b.GetTags(xm, !0));
-       const nm = (0, gm.h)(Om),
+       mD.e && mD.e.HasTags(ED) && mD.e.AddTagsTo(kD, mD.e.GetTags(ED, !0));
+       const TD = (0, vD.g)(kD),
```

#### 1917. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26058` → after: `L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26058) · [Before (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26058)

```diff
-             am.cloneTexturesOnlyOnce && Ym[gm.uniqueId] ? Om[Xm] = Ym[gm.uniqueId] : (Om[Xm] = Qm || gm.isRenderTarget ? gm : gm.clone(), Ym[gm.uniqueId] = Om[Xm]);
+             cD.cloneTexturesOnlyOnce && nD[vD.uniqueId] ? kD[mD] = nD[vD.uniqueId] : (kD[mD] = aD || vD.isRenderTarget ? vD : vD.clone(), nD[vD.uniqueId] = kD[mD]);
```

#### 1918. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26069` → after: `L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26069) · [Before (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26069)

```diff
-             Om[Xm] = Qm ? gm : gm.clone()
+             kD[mD] = aD ? vD : vD.clone()
```

#### 1919. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26085-L26086` → after: `L26085-L26086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26085-L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26085-L26086) · [Before (L26085-L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26085-L26086)

```diff
-         xm || (xm = {}), Xm.b && (xm.tags = Xm.b.GetTags(mm));
-         const Qm = (0, gm.h)(mm);
+         ED || (ED = {}), mD.e && (ED.tags = mD.e.GetTags(DD));
+         const aD = (0, vD.g)(DD);
```

#### 1920. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26109` → after: `L26109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26109) · [Before (L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26109)

```diff
-               xm[Om] = gm.bxm();
+               ED[kD] = vD.gED();
```

#### 1921. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26120` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26120) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26120)

```diff
-         const Xm = (0, gm.h)(xm);
+         const mD = (0, vD.g)(ED);
```

#### 1922. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26135` → after: `L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26135) · [Before (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26135)

```diff
-                 mm[gm] = Om.e.FromArray(Km);
+                 DD[vD] = kD.b.FromArray(ID);
```

#### 1923. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26141` → after: `L26141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26141) · [Before (L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26141)

```diff
-                 mm[gm] = nm.m.FromArray(Km);
+                 DD[vD] = TD.o.FromArray(ID);
```

#### 1924. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26144` → after: `L26144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26144) · [Before (L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26144)

```diff
-                 mm[gm] = nm.n.FromArray(Km);
+                 DD[vD] = TD.p.FromArray(ID);
```

#### 1925. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26153` → after: `L26153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26153) · [Before (L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26153)

```diff
-                 mm[gm] = Om.i.FromArray(Km);
+                 DD[vD] = kD.e.FromArray(ID);
```

#### 1926. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26159` → after: `L26159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26159) · [Before (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26159)

```diff
-                 mm[gm] = nm.f.FromArray(Km);
+                 DD[vD] = TD.g.FromArray(ID);
```

#### 1927. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26165` → after: `L26165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26165) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26165)

```diff
-                 mm[gm] = nm.b.FromArray(Km);
+                 DD[vD] = TD.e.FromArray(ID);
```

#### 1928. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26168` → after: `L26168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26168) · [Before (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26168)

```diff
-                 mm[gm] = nm.q.FromArray(Km)
+                 DD[vD] = TD.r.FromArray(ID)
```

#### 1929. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26176` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26176) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26176)

```diff
-         return Xm.b && Xm.b.AddTagsTo(Om, xm.tags), cm.ParseProperties(xm, Om, Qm, am), Om
+         return mD.e && mD.e.AddTagsTo(kD, ED.tags), sD.ParseProperties(ED, kD, aD, cD), kD
```

#### 1930. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26186` → after: `L26186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26186) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26186)

```diff
-       throw (0, am.j)("ImageProcessingConfiguration")
+       throw (0, cD.m)("ImageProcessingConfiguration")
```

#### 1931. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26188` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26188) · [Before (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26188)

```diff
-       throw (0, am.j)("FresnelParameters")
+       throw (0, cD.m)("FresnelParameters")
```

#### 1932. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26190` → after: `L26190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26190) · [Before (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26190)

```diff
-       throw (0, am.j)("ColorCurves")
+       throw (0, cD.m)("ColorCurves")
```

#### 1933. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26192` → after: `L26192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26192) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26192)

```diff
-       throw (0, am.j)("Texture")
+       throw (0, cD.m)("Texture")
```

#### 1934. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26195` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26195) · [Before (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26195)

```diff
-   44005: (mm, xm, Qm) => {
+   44359: (DD, ED, aD) => {
```

#### 1935. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26197` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26197) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26197)

```diff
-       e: () => Om
+       b: () => kD
```

#### 1936. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26199` → after: `L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26199) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26199)

```diff
-     var am = Qm(43756);
+     var cD = aD(44106);
```

#### 1937. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26232` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26232) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26232)

```diff
-             am.c.Warn(Ym.message)
+             cD.b.Warn(nD.message)
```

#### 1938. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26238` → after: `L26238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26238) · [Before (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26238)

```diff
-   43785: (mm, xm, Qm) => {
+   44141: (DD, ED, aD) => {
```

#### 1939. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26240-L26243` → after: `L26240-L26243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26240-L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26240-L26243) · [Before (L26240-L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26240-L26243)

```diff
-       b: () => cm,
-       f: () => Km,
-       h: () => Ym,
-       j: () => Xm
+       c: () => sD,
+       g: () => ID,
+       j: () => nD,
+       m: () => mD
```

#### 1940. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26248` → after: `L26248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26248) · [Before (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26248)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !am[mm]) return am[mm] = !0, `${mm} needs to be imported before as it contains a side-effect required by your code.`
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !cD[DD]) return cD[DD] = !0, `${DD} needs to be imported before as it contains a side-effect required by your code.`
```

#### 1941. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L26258-L26259` → after: `L26258-L26259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L26258-L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/340.js#L26258-L26259) · [Before (L26258-L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/340.js#L26258-L26259)

```diff
-           const Qm = `${mm}.${xm}`;
-           Om[Qm] || (Om[Qm] = !0, console.warn(`[Babylon.js] ${Qm}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+           const aD = `${DD}.${ED}`;
+           kD[aD] || (kD[aD] = !0, console.warn(`[Babylon.js] ${aD}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```
