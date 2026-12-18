# Changed — Bundle Modifications Report (Part 066 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `66 / 133` (**384** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (2056 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1295. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21125-L21126` → after: `L21125-L21126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21125-L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21125-L21126) · [Before (L21125-L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21125-L21126)

```diff
-         TO.parent = OO || this.parent, TO.position = this.position.clone(), TO.yL = this.yL.clone(), this.rotationQuaternion ? TO.rotationQuaternion = this.rotationQuaternion.clone() : TO.rotation = this.rotation.clone(), MO && MO(this, TO);
-         for (const SO of this.getChildTransformNodes(!0)) "InstancedMesh" === SO.getClassName() && "Mesh" === TO.getClassName() && SO.XMO === this ? SO.instantiateHierarchy(TO, {
+         Me.parent = ee || this.parent, Me.position = this.position.clone(), Me.MR = this.MR.clone(), this.rotationQuaternion ? Me.rotationQuaternion = this.rotationQuaternion.clone() : Me.rotation = this.rotation.clone(), Ne && Ne(this, Me);
+         for (const qe of this.getChildTransformNodes(!0)) "InstancedMesh" === qe.getClassName() && "Mesh" === Me.getClassName() && qe.BNe === this ? qe.instantiateHierarchy(Me, {
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21144-L21145` → after: `L21144-L21145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21144-L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21144-L21145) · [Before (L21144-L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21144-L21145)

```diff
-             const OO = this.lTO(),
-               MO = this.getVerticesData(zO.l.PositionKind);
+             const ee = this.tqe(),
+               Ne = this.getVerticesData(Le.o.PositionKind);
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21162` → after: `L21162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21162) · [Before (L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21162)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((DO, MO) => DO.distanceOrScreenCoverage < MO.distanceOrScreenCoverage ? OO : DO.distanceOrScreenCoverage > MO.distanceOrScreenCoverage ? -OO : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((Pe, Ne) => Pe.distanceOrScreenCoverage < Ne.distanceOrScreenCoverage ? ee : Pe.distanceOrScreenCoverage > Ne.distanceOrScreenCoverage ? -ee : 0))
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21165` → after: `L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21165) · [Before (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21165)

```diff
-         if (DO && DO._masterMesh) return qO.e.Warn("You cannot use a mesh as LOD level twice"), this;
+         if (Pe && Pe._masterMesh) return Ee.c.Warn("You cannot use a mesh as LOD level twice"), this;
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21185-L21186` → after: `L21185-L21186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21185-L21186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21185-L21186) · [Before (L21185-L21186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21185-L21186)

```diff
-         const TO = DO || this.YG().STO,
-           SO = OO.mode === aO.b.ORTHOGRAPHIC_CAMERA ? OO.minZ : TO.centerWorld.subtract(OO.globalPosition).length();
+         const Me = Pe || this.o4().vMe,
+           qe = ee.mode === se.d.ORTHOGRAPHIC_CAMERA ? ee.minZ : Me.centerWorld.subtract(ee.globalPosition).length();
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21251-L21252` → after: `L21251-L21252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21251-L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21251-L21252) · [Before (L21251-L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21251-L21252)

```diff
-       lTO(OO, DO) {
-         return this._geometry ? this._geometry.lTO(OO, DO) : []
+       tqe(ee, Pe) {
+         return this._geometry ? this._geometry.tqe(ee, Pe) : []
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21262` → after: `L21262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21262) · [Before (L21262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21262)

```diff
-         if (!this.IU || 0 === this.IU.length) return !0;
+         if (!this.FW || 0 === this.FW.length) return !0;
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21264-L21265` → after: `L21264-L21265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21264-L21265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21264-L21265) · [Before (L21264-L21265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21264-L21265)

```diff
-         const MO = this.Dp(),
-           TO = this.iG(),
+         const Ne = this.IH(),
+           Me = this.W4(),
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21271-L21272` → after: `L21271-L21272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21271-L21272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21271-L21272) · [Before (L21271-L21272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21271-L21272)

```diff
-             for (const uO of this.IU) {
-               const OO = uO.WMO();
+             for (const te of this.FW) {
+               const ee = te.YMe();
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21289-L21290` → after: `L21289-L21290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21289-L21290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21289-L21290) · [Before (L21289-L21290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21289-L21290)

```diff
-                 for (const DO of this.IU)
-                   if (!OO.isReady(DO, SO, DO.WMO()?.needAlphaBlendingForMesh(this) ?? !1)) return MO.currentRenderPassId = IO, !1
+                 for (const Pe of this.FW)
+                   if (!ee.isReady(Pe, qe, Pe.YMe()?.needAlphaBlendingForMesh(this) ?? !1)) return Ne.currentRenderPassId = Ye, !1
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21303` → after: `L21303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21303) · [Before (L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21303)

```diff
-       fMO() {
+       tMe() {
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21320` → after: `L21320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21320) · [Before (L21320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21320)

```diff
-           DO = this.iG().getRenderId();
+           Pe = this.W4().getRenderId();
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21336` → after: `L21336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21336) · [Before (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21336)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.YMO || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.yMe || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21344-L21345` → after: `L21344-L21345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21344-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21344-L21345) · [Before (L21344-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21344-L21345)

```diff
-         if (this.hasBoundingInfo && this.YG().isLocked) return this;
-         OO = "object" === typeof DO ? DO : {
+         if (this.hasBoundingInfo && this.o4().isLocked) return this;
+         ee = "object" === typeof Pe ? Pe : {
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21350` → after: `L21350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21350) · [Before (L21350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21350)

```diff
-         return this._refreshBoundingInfo(this._getData(OO, null, zO.l.PositionKind), TO), this
+         return this._refreshBoundingInfo(this._getData(ee, null, Le.o.PositionKind), Me), this
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21354-L21356` → after: `L21354-L21356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21354-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21354-L21356) · [Before (L21354-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21354-L21356)

```diff
-         if (!DO || !this.lTO()) return null;
-         if (this.IU && this.IU.length > 0) {
-           const MO = this.lTO();
+         if (!Pe || !this.tqe()) return null;
+         if (this.FW && this.FW.length > 0) {
+           const Ne = this.tqe();
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21362` → after: `L21362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21362) · [Before (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21362)

```diff
-             for (const OO of this.IU) {
+             for (const ee of this.FW) {
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21372` → after: `L21372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21372) · [Before (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21372)

```diff
-           if (!SO) return this.IU[0]
+           if (!qe) return this.FW[0]
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21374` → after: `L21374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21374) · [Before (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21374)

```diff
-         return this.releaseSubMeshes(), new XO.e(0, 0, DO, 0, this.getTotalIndices() || (this.isUnIndexed ? DO : 0), this)
+         return this.releaseSubMeshes(), new He.c(0, 0, Pe, 0, this.getTotalIndices() || (this.isUnIndexed ? Pe : 0), this)
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21383` → after: `L21383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21383) · [Before (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21383)

```diff
-         for (let SO = 0; SO < OO && !(TO >= DO); SO++) XO.e.CreateFromIndices(0, TO, TO + MO >= DO ? DO - TO : MO, this, void 0, !1), TO += MO;
+         for (let qe = 0; qe < ee && !(Me >= Pe); qe++) He.c.CreateFromIndices(0, Me, Me + Ne >= Pe ? Pe - Me : Ne, this, void 0, !1), Me += Ne;
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21391` → after: `L21391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21391) · [Before (L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21391)

```diff
-           const TO = new EO.b;
+           const Me = new me.d;
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21393-L21394` → after: `L21393-L21394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21393-L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21393-L21394) · [Before (L21393-L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21393-L21394)

```diff
-           const SO = this.iG();
-           new PO.d(PO.d.RandomId(), SO, TO, MO, this)
+           const qe = this.W4();
+           new he.c(he.c.RandomId(), qe, Me, Ne, this)
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21409` → after: `L21409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21409) · [Before (L21409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21409)

```diff
-         return this._geometry || (this._geometry = PO.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(OO, MO, DO), this
+         return this._geometry || (this._geometry = he.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ee, Ne, Pe), this
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21416` → after: `L21416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21416) · [Before (L21416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21416)

```diff
-         const MO = this.getVerticesData(zO.l.PositionKind);
+         const Ne = this.getVerticesData(Le.o.PositionKind);
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21418-L21420` → after: `L21418-L21420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21418-L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21418-L21420) · [Before (L21418-L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21418-L21420)

```diff
-         if (OO(MO), this.updateVerticesData(zO.l.PositionKind, MO, !1, !1), DO) {
-           const OO = this.lTO(),
-             DO = this.getVerticesData(zO.l.NormalKind);
+         if (ee(Ne), this.updateVerticesData(Le.o.PositionKind, Ne, !1, !1), Pe) {
+           const ee = this.tqe(),
+             Pe = this.getVerticesData(Le.o.NormalKind);
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21422` → after: `L21422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21422) · [Before (L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21422)

```diff
-           EO.b.ComputeNormals(MO, OO, DO), this.updateVerticesData(zO.l.NormalKind, DO, !1, !1)
+           me.d.ComputeNormals(Ne, ee, Pe), this.updateVerticesData(Le.o.NormalKind, Pe, !1, !1)
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21430` → after: `L21430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21430) · [Before (L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21430)

```diff
-           DO = this._geometry.copy(PO.d.RandomId());
+           Pe = this._geometry.copy(he.c.RandomId());
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21436` → after: `L21436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21436) · [Before (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21436)

```diff
-         SO || (SO = new PO.d(PO.d.RandomId(), this.iG(), void 0, void 0, this)), SO.setIndexBuffer(OO, DO, MO, TO)
+         qe || (qe = new he.c(he.c.RandomId(), this.W4(), void 0, void 0, this)), qe.setIndexBuffer(ee, Pe, Ne, Me)
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21444` → after: `L21444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21444) · [Before (L21444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21444)

```diff
-           const TO = new EO.b;
+           const Me = new me.d;
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21446-L21447` → after: `L21446-L21447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21446-L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21446-L21447) · [Before (L21446-L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21446-L21447)

```diff
-           const SO = this.iG();
-           new PO.d(PO.d.RandomId(), SO, TO, MO, this, DO)
+           const qe = this.W4();
+           new he.c(he.c.RandomId(), qe, Me, Ne, this, Pe)
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21461` → after: `L21461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21461) · [Before (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21461)

```diff
-         const SO = this.iG().Dp();
+         const qe = this.W4().IH();
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21464` → after: `L21464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21464) · [Before (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21464)

```diff
-           if (this._getRenderingFillMode(MO) === pO.e.WireFrameFillMode) HO = OO._getLinesIndexBuffer(this.lTO(), SO);
+           if (this._getRenderingFillMode(Ne) === Xe.d.WireFrameFillMode) ye = ee._getLinesIndexBuffer(this.tqe(), qe);
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21467` → after: `L21467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21467) · [Before (L21467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21467)

```diff
-           case pO.e.PointFillMode:
+           case Xe.d.PointFillMode:
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21470-L21471` → after: `L21470-L21471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21470-L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21470-L21471) · [Before (L21470-L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21470-L21471)

```diff
-           case pO.e.WireFrameFillMode:
-             HO = OO._getLinesIndexBuffer(this.lTO(), SO);
+           case Xe.d.WireFrameFillMode:
+             ye = ee._getLinesIndexBuffer(this.tqe(), qe);
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21474` → after: `L21474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21474) · [Before (L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21474)

```diff
-           case pO.e.TriangleFillMode:
+           case Xe.d.TriangleFillMode:
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21494` → after: `L21494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21494) · [Before (L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21494)

```diff
-         const TO = this.iG().Dp(),
+         const Me = this.W4().IH(),
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21497` → after: `L21497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21497) · [Before (L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21497)

```diff
-         return this._unIndexed && DO !== pO.e.WireFrameFillMode || DO == pO.e.PointFillMode ? TO.drawArraysType(DO, OO.verticesStart, OO.verticesCount, this.forcedInstanceCount || MO) : DO == pO.e.WireFrameFillMode ? TO.drawElementsType(DO, 0, OO._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && Pe !== Xe.d.WireFrameFillMode || Pe == Xe.d.PointFillMode ? Me.drawArraysType(Pe, ee.verticesStart, ee.verticesCount, this.forcedInstanceCount || Ne) : Pe == Xe.d.WireFrameFillMode ? Me.drawElementsType(Pe, 0, ee._linesIndexCount, this.forcedInst … [truncated]
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21518` → after: `L21518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21518) · [Before (L21518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21518)

```diff
-         const TO = this.iG(),
+         const Me = this.W4(),
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21546-L21547` → after: `L21546-L21547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21546-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21546-L21547) · [Before (L21546-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21546-L21547)

```diff
-             this._scene.needsPreviousWorldMatrices && (aO.masterMeshPreviousWorldMatrix ? (aO.masterMeshPreviousWorldMatrix.copyToArray(kO.instancesPreviousData, EO), aO.masterMeshPreviousWorldMatrix.lF(DO)) : (aO.masterMeshPreviousWorldMatrix = DO.clone(), aO.masterMeshPreviousW … [truncated]
-             const OO = DO.QMO();
+             this._scene.needsPreviousWorldMatrices && (se.masterMeshPreviousWorldMatrix ? (se.masterMeshPreviousWorldMatrix.copyToArray(le.instancesPreviousData, me), se.masterMeshPreviousWorldMatrix.hC(Pe)) : (se.masterMeshPreviousWorldMatrix = Pe.clone(), se.masterMeshPreviousW … [truncated]
+             const ee = Pe.wNe();
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21551` → after: `L21551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21551) · [Before (L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21551)

```diff
-             if (bO.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && OO.WMO()?.needAlphaBlendingForMesh(OO.getRenderingMesh())) {
+             if (ce.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ee.YMe()?.needAlphaBlendingForMesh(ee.getRenderingMesh())) {
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21555` → after: `L21555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21555) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21555)

```diff
-                 MO._distanceToCamera = QO.p.Distance(MO.YG().STO.centerWorld, OO)
+                 Ne._distanceToCamera = Qe.q.Distance(Ne.o4().vMe.centerWorld, ee)
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21562-L21563` → after: `L21562-L21563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21562-L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21562-L21563) · [Before (L21562-L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21562-L21563)

```diff
-               MO.copyToArray(kO.instancesData, EO), this._scene.needsPreviousWorldMatrices && (DO._previousWorldMatrix ? (DO._previousWorldMatrix.copyToArray(kO.instancesPreviousData, EO), DO._previousWorldMatrix.lF(MO)) : (DO._previousWorldMatrix = MO.clone(), DO._previousWorldM … [truncated]
-               const TO = MO.QMO();
+               Ne.copyToArray(le.instancesData, me), this._scene.needsPreviousWorldMatrices && (Pe._previousWorldMatrix ? (Pe._previousWorldMatrix.copyToArray(le.instancesPreviousData, me), Pe._previousWorldMatrix.hC(Ne)) : (Pe._previousWorldMatrix = Ne.clone(), Pe._previousWorldM … [truncated]
+               const Me = Ne.wNe();
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21570` → after: `L21570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21570) · [Before (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21570)

```diff
-           if (LO && LO.dispose(), gO && gO.dispose(), LO = new zO.e(TO, kO.instancesData, !0, 16, !1, !0), kO.instancesBuffer = LO, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (xe && xe.dispose(), Re && Re.dispose(), xe = new Le.d(Me, le.instancesData, !0, 16, !1, !0), le.instancesBuffer = xe, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21575` → after: `L21575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21575) · [Before (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21575)

```diff
-               vertexArrayObjects: this.Dp().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.IH().getCaps().vertexArrayObject ? {} : void 0
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21582` → after: `L21582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21582) · [Before (L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21582)

```diff
-           OO.world0 = LO.createVertexBuffer("world0", 0, 4), OO.world1 = LO.createVertexBuffer("world1", 4, 4), OO.world2 = LO.createVertexBuffer("world2", 8, 4), OO.world3 = LO.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (gO = new zO.e(TO, kO.i … [truncated]
+           ee.world0 = xe.createVertexBuffer("world0", 0, 4), ee.world1 = xe.createVertexBuffer("world1", 4, 4), ee.world2 = xe.createVertexBuffer("world2", 8, 4), ee.world3 = xe.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Re = new Le.d(Me, le.i … [truncated]
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21584` → after: `L21584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21584) · [Before (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21584)

```diff
-         this._processInstancedBuffers(IO, xO), HO && void 0 !== SO && (this.iG()._activeIndices.addCount(OO.indexCount * PO, !1), TO._currentDrawContext && (TO._currentDrawContext.useInstancing = !0), this._bind(OO, HO, SO), this._draw(OO, SO, PO)), !this._scene.needsPreviousWorl … [truncated]
+         this._processInstancedBuffers(Ye, ue), ye && void 0 !== qe && (this.W4()._activeIndices.addCount(ee.indexCount * he, !1), Me._currentDrawContext && (Me._currentDrawContext.useInstancing = !0), this._bind(ee, ye, qe), this._draw(ee, qe, he)), !this._scene.needsPreviousWorl … [truncated]
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21597` → after: `L21597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21597) · [Before (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21597)

```diff
-         this.iG()._activeIndices.addCount(OO.indexCount * SO, !1), TO._currentDrawContext && (TO._currentDrawContext.useInstancing = !0), this._bind(OO, MO, DO), this._draw(OO, DO, SO), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         this.W4()._activeIndices.addCount(ee.indexCount * qe, !1), Me._currentDrawContext && (Me._currentDrawContext.useInstancing = !0), this._bind(ee, Ne, Pe), this._draw(ee, Pe, qe), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21601-L21602` → after: `L21601-L21602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21601-L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21601-L21602) · [Before (L21601-L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21601-L21602)

```diff
-         const kO = this.iG(),
-           aO = kO.Dp();
+         const le = this.W4(),
+           se = le.IH();
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21653-L21654` → after: `L21653-L21654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21653-L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21653-L21654) · [Before (L21653-L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21653-L21654)

```diff
-         if (this.IU) {
-           for (let OO = 0; OO < this.IU.length; OO++) this._getInstancesRenderList(OO);
+         if (this.FW) {
+           for (let ee = 0; ee < this.FW.length; ee++) this._getInstancesRenderList(ee);
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21667` → after: `L21667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21667) · [Before (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21667)

```diff
-         const HO = this._scene.Dp(),
+         const ye = this._scene.IH(),
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21671-L21672` → after: `L21671-L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21671-L21672) · [Before (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21671-L21672)

```diff
-           for (let uO = 0; uO < this.IU.length; uO++) {
-             const OO = this.IU[uO];
+           for (let te = 0; te < this.FW.length; te++) {
+             const ee = this.FW[te];
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21678-L21679` → after: `L21678-L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21678-L21679) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21678-L21679)

```diff
-         if (!this.IU) return this;
-         for (const OO of this.IU) this.render(OO, !1);
+         if (!this.FW) return this;
+         for (const ee of this.FW) this.render(ee, !1);
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21683-L21684` → after: `L21683-L21684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21683-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21683-L21684) · [Before (L21683-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21683-L21684)

```diff
-         const TO = this.iG(),
-           SO = TO.Dp();
+         const Me = this.W4(),
+           qe = Me.IH();
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21699` → after: `L21699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21699) · [Before (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21699)

```diff
-           EO = OO.WMO();
+           me = ee.YMe();
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21715` → after: `L21715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21715) · [Before (L21715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21715)

```diff
-               SO.setAlphaMode(void 0 !== MO ? MO : 2, !1, DO)
+               qe.setAlphaMode(void 0 !== Ne ? Ne : 2, !1, Pe)
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21729` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21729) · [Before (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21729)

```diff
-           CO = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), OO < 0 && (CO = CO === pO.e.ClockWiseSideOrientation ? pO.e.CounterClockWiseSideOrientation : pO.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = CO
+           Ve = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ee < 0 && (Ve = Ve === Xe.d.ClockWiseSideOrientation ? Xe.d.CounterClockWiseSideOrientation : Xe.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Ve
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21739` → after: `L21739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21739) · [Before (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21739)

```diff
-           wO.d._BindAttachmentsForEffect(SO, xO) && (!KO.backFaceCulling && KO.separateCullingPass && (SO.setState(!0, KO.zOffset, !1, !ZO, KO.cullBackFaces, KO.stencil, KO.zOffsetUnits), this._processRendering(this, OO, xO, UO, kO, gO, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           de.c._BindAttachmentsForEffect(qe, ue) && (!Se.backFaceCulling && Se.separateCullingPass && (qe.setState(!0, Se.zOffset, !1, !Fe, Se.cullBackFaces, Se.stencil, Se.zOffsetUnits), this._processRendering(this, ee, ue, Ze, le, Re, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21741` → after: `L21741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21741) · [Before (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21741)

```diff
-           wO.d._RestoreAttachments(SO)
+           de.c._RestoreAttachments(qe)
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21753` → after: `L21753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21753) · [Before (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21753)

```diff
-         const SO = OO.WMO();
+         const qe = ee.YMe();
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21764` → after: `L21764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21764) · [Before (L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21764)

```diff
-         if (void 0 !== aO && aO !== xO.d.OCCLUSION_TYPE_NONE || !SO._canBindRunFollower(MO, TO, this, OO, IO)) return !1;
+         if (void 0 !== se && se !== ue.b.OCCLUSION_TYPE_NONE || !qe._canBindRunFollower(Ne, Me, this, ee, Ye)) return !1;
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21779` → after: `L21779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21779) · [Before (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21779)

```diff
-               TO.setAlphaMode(void 0 !== OO ? OO : 2, !1, PO)
+               Me.setAlphaMode(void 0 !== ee ? ee : 2, !1, he)
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21784` → after: `L21784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21784) · [Before (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21784)

```diff
-           OO < 0 && (DO = DO === pO.e.ClockWiseSideOrientation ? pO.e.CounterClockWiseSideOrientation : pO.e.ClockWiseSideOrientation), kO._effectiveSideOrientation = DO
+           ee < 0 && (Pe = Pe === Xe.d.ClockWiseSideOrientation ? Xe.d.CounterClockWiseSideOrientation : Xe.d.ClockWiseSideOrientation), le._effectiveSideOrientation = Pe
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21791` → after: `L21791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21791) · [Before (L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21791)

```diff
-         this.isVerticesDataPresent(zO.l.MatricesWeightsKind) && (this.isVerticesDataPresent(zO.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(Le.o.MatricesWeightsKind) && (this.isVerticesDataPresent(Le.o.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21794` → after: `L21794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21794) · [Before (L21794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21794)

```diff
-         const OO = this.getVerticesData(zO.l.MatricesWeightsKind),
+         const ee = this.getVerticesData(Le.o.MatricesWeightsKind),
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21804` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21804) · [Before (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21804)

```diff
-         this.setVerticesData(zO.l.MatricesWeightsKind, OO)
+         this.setVerticesData(Le.o.MatricesWeightsKind, ee)
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21807-L21808` → after: `L21807-L21808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21807-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21807-L21808) · [Before (L21807-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21807-L21808)

```diff
-         const OO = this.getVerticesData(zO.l.MatricesWeightsExtraKind),
-           DO = this.getVerticesData(zO.l.MatricesWeightsKind),
+         const ee = this.getVerticesData(Le.o.MatricesWeightsExtraKind),
+           Pe = this.getVerticesData(Le.o.MatricesWeightsKind),
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21818` → after: `L21818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21818) · [Before (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21818)

```diff
-         this.setVerticesData(zO.l.MatricesWeightsKind, DO), this.setVerticesData(zO.l.MatricesWeightsKind, OO)
+         this.setVerticesData(Le.o.MatricesWeightsKind, Pe), this.setVerticesData(Le.o.MatricesWeightsKind, ee)
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21821-L21822` → after: `L21821-L21822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21821-L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21821-L21822) · [Before (L21821-L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21821-L21822)

```diff
-         const OO = this.getVerticesData(zO.l.MatricesWeightsExtraKind),
-           DO = this.getVerticesData(zO.l.MatricesWeightsKind);
+         const ee = this.getVerticesData(Le.o.MatricesWeightsExtraKind),
+           Pe = this.getVerticesData(Le.o.MatricesWeightsKind);
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21826` → after: `L21826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21826) · [Before (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21826)

```diff
-           xL: "not skinned"
+           Tx: "not skinned"
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21853-L21854` → after: `L21853-L21854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21853-L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21853-L21854) · [Before (L21853-L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21853-L21854)

```diff
-           QO = this.getVerticesData(zO.l.MatricesIndicesKind),
-           LO = this.getVerticesData(zO.l.MatricesIndicesExtraKind);
+           Qe = this.getVerticesData(Le.o.MatricesIndicesKind),
+           xe = this.getVerticesData(Le.o.MatricesIndicesExtraKind);
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21864` → after: `L21864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21864) · [Before (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21864)

```diff
-           xL: "Number of Weights = " + MO / 4 + "\nMaximum influences = " + HO + "\nMissing Weights = " + SO + "\nNot Sorted = " + TO + "\nNot Normalized = " + IO + "\nWeightCounts = [" + kO + "]\nNumber of bones = " + aO + "\nBad Bone Indices = " + gO
+           Tx: "Number of Weights = " + Ne / 4 + "\nMaximum influences = " + ye + "\nMissing Weights = " + qe + "\nNot Sorted = " + Me + "\nNot Normalized = " + Ye + "\nWeightCounts = [" + le + "]\nNumber of bones = " + se + "\nBad Bone Indices = " + Re
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21868` → after: `L21868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21868) · [Before (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21868)

```diff
-         const OO = this.iG();
+         const ee = this.W4();
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21881` → after: `L21881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21881) · [Before (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21881)

```diff
-             OO.removePendingData(this), OO.mF || qO.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${MO}`)
+             ee.removePendingData(this), ee.zC || Ee.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Ne}`)
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21889` → after: `L21889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21889) · [Before (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21889)

```diff
-         const DO = this.iG().materials;
+         const Pe = this.W4().materials;
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21893` → after: `L21893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21893) · [Before (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21893)

```diff
-         const TO = this.iG().multiMaterials;
+         const Me = this.W4().multiMaterials;
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21903-L21904` → after: `L21903-L21904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21903-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21903-L21904) · [Before (L21903-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21903-L21904)

```diff
-         if (!this.isVerticesDataPresent(zO.l.PositionKind)) return this;
-         const DO = this.IU.splice(0);
+         if (!this.isVerticesDataPresent(Le.o.PositionKind)) return this;
+         const Pe = this.FW.splice(0);
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21906-L21907` → after: `L21906-L21907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21906-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21906-L21907) · [Before (L21906-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21906-L21907)

```diff
-         let MO = this.getVerticesData(zO.l.PositionKind);
-         const TO = QO.p.Zero();
+         let Ne = this.getVerticesData(Le.o.PositionKind);
+         const Me = Qe.q.Zero();
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21909-L21912` → after: `L21909-L21912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21909-L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21909-L21912) · [Before (L21909-L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21909-L21912)

```diff
-         for (SO = 0; SO < MO.length; SO += 3) QO.p.TransformCoordinatesFromFloatsToRef(MO[SO], MO[SO + 1], MO[SO + 2], OO, TO).toArray(MO, SO);
-         if (this.setVerticesData(zO.l.PositionKind, MO, this.getVertexBuffer(zO.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(zO.l.NormalKind)) {
-           for (MO = this.getVerticesData(zO.l.NormalKind), SO = 0; SO < MO.length; SO += 3) QO.p.TransformNormalFromFloatsToRef(MO[SO], MO[SO + 1], MO[SO + 2], OO, TO).normalize().toArray(MO, SO);
-           this.setVerticesData(zO.l.NormalKind, MO, this.getVertexBuffer(zO.l.NormalKind).isUpdatable())
+         for (qe = 0; qe < Ne.length; qe += 3) Qe.q.TransformCoordinatesFromFloatsToRef(Ne[qe], Ne[qe + 1], Ne[qe + 2], ee, Me).toArray(Ne, qe);
+         if (this.setVerticesData(Le.o.PositionKind, Ne, this.getVertexBuffer(Le.o.PositionKind).isUpdatable()), this.isVerticesDataPresent(Le.o.NormalKind)) {
+           for (Ne = this.getVerticesData(Le.o.NormalKind), qe = 0; qe < Ne.length; qe += 3) Qe.q.TransformNormalFromFloatsToRef(Ne[qe], Ne[qe + 1], Ne[qe + 2], ee, Me).normalize().toArray(Ne, qe);
+           this.setVerticesData(Le.o.NormalKind, Ne, this.getVertexBuffer(Le.o.NormalKind).isUpdatable())
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21914-L21916` → after: `L21914-L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21914-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21914-L21916) · [Before (L21914-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21914-L21916)

```diff
-         if (this.isVerticesDataPresent(zO.l.TangentKind)) {
-           for (MO = this.getVerticesData(zO.l.TangentKind), SO = 0; SO < MO.length; SO += 4) QO.p.TransformNormalFromFloatsToRef(MO[SO], MO[SO + 1], MO[SO + 2], OO, TO).normalize().toArray(MO, SO);
-           this.setVerticesData(zO.l.TangentKind, MO, this.getVertexBuffer(zO.l.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(Le.o.TangentKind)) {
+           for (Ne = this.getVerticesData(Le.o.TangentKind), qe = 0; qe < Ne.length; qe += 4) Qe.q.TransformNormalFromFloatsToRef(Ne[qe], Ne[qe + 1], Ne[qe + 2], ee, Me).normalize().toArray(Ne, qe);
+           this.setVerticesData(Le.o.TangentKind, Ne, this.getVertexBuffer(Le.o.TangentKind).isUpdatable())
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21918` → after: `L21918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21918) · [Before (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21918)

```diff
-         return OO.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.IU = DO, this
+         return ee.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.FW = Pe, this
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21940` → after: `L21940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21940) · [Before (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21940)

```diff
-           return VO.source = this, VO.doNotCloneChildren = MO.doNotCloneChildren, VO.clonePhysicsImpostor = MO.clonePhysicsImpostor, VO.cloneThinInstances = MO.cloneThinInstances, new bO(OO, this.iG(), VO)
+           return Oe.source = this, Oe.doNotCloneChildren = Ne.doNotCloneChildren, Oe.clonePhysicsImpostor = Ne.clonePhysicsImpostor, Oe.cloneThinInstances = Ne.cloneThinInstances, new ce(ee, this.W4(), Oe)
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21942` → after: `L21942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21942) · [Before (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21942)

```diff
-         return new bO(OO, this.iG(), DO, this, MO, TO)
+         return new ce(ee, this.W4(), Pe, this, Ne, Me)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21956` → after: `L21956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21956) · [Before (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21956)

```diff
-           const OO = this.iG().meshes;
+           const ee = this.W4().meshes;
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21970-L21971` → after: `L21970-L21971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21970-L21971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21970-L21971) · [Before (L21970-L21971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21970-L21971)

```diff
-         const aO = this.iG();
-         return (0, HO.p)(OO, (OO => {
+         const se = this.W4();
+         return (0, ye.r)(ee, (ee => {
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21974` → after: `L21974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21974) · [Before (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21974)

```diff
-             aO = this.Dp().createCanvas(HO, kO).getContext("2d");
+             se = this.IH().createCanvas(ye, le).getContext("2d");
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21982-L21989` → after: `L21982-L21989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21982-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21982-L21989) · [Before (L21982-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21982-L21989)

```diff
-         if (!this.isVerticesDataPresent(zO.l.PositionKind) || !this.isVerticesDataPresent(zO.l.NormalKind) || !this.isVerticesDataPresent(zO.l.UVKind)) return qO.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const kO = this.getVerticesData(zO.l.PositionKind, !0, !0),
-           aO = this.getVerticesData(zO.l.NormalKind),
-           LO = this.getVerticesData(zO.l.UVKind);
-         let gO = QO.p.Zero();
-         const PO = QO.p.Zero(),
-           xO = QO.m.Zero();
-         HO = HO || QO.m.Zero(), IO = IO || new QO.m(1, 1);
+         if (!this.isVerticesDataPresent(Le.o.PositionKind) || !this.isVerticesDataPresent(Le.o.NormalKind) || !this.isVerticesDataPresent(Le.o.UVKind)) return Ee.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const le = this.getVerticesData(Le.o.PositionKind, !0, !0),
+           se = this.getVerticesData(Le.o.NormalKind),
+           xe = this.getVerticesData(Le.o.UVKind);
+         let Re = Qe.q.Zero();
+         const he = Qe.q.Zero(),
+           ue = Qe.o.Zero();
+         ye = ye || Qe.o.Zero(), Ye = Ye || new Qe.o(1, 1);
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21991` → after: `L21991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21991) · [Before (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21991)

```diff
-           QO.p.FromArrayToRef(kO, zO, gO), QO.p.FromArrayToRef(aO, zO, PO), QO.m.FromArrayToRef(LO, zO / 3 * 2, xO);
+           Qe.q.FromArrayToRef(le, Le, Re), Qe.q.FromArrayToRef(se, Le, he), Qe.o.FromArrayToRef(xe, Le / 3 * 2, ue);
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L21996` → after: `L21996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR21996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L21996) · [Before (L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L21996)

```diff
-         return EO.b.ComputeNormals(kO, this.lTO(), aO), uO ? (this.setVerticesData(zO.l.PositionKind, kO), this.setVerticesData(zO.l.NormalKind, aO), this.setVerticesData(zO.l.UVKind, LO)) : (this.updateVerticesData(zO.l.PositionKind, kO), this.updateVerticesData(zO.l.NormalKind, … [truncated]
+         return me.d.ComputeNormals(le, this.tqe(), se), te ? (this.setVerticesData(Le.o.PositionKind, le), this.setVerticesData(Le.o.NormalKind, se), this.setVerticesData(Le.o.UVKind, xe)) : (this.updateVerticesData(Le.o.PositionKind, le), this.updateVerticesData(Le.o.NormalKind, … [truncated]
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22003-L22005` → after: `L22003-L22005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22003-L22005) · [Before (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22003-L22005)

```diff
-           const IO = QO.p.FromArray(DO, 3 * OO[HO]),
-             uO = QO.p.FromArray(DO, 3 * OO[HO + 1]),
-             kO = QO.p.FromArray(DO, 3 * OO[HO + 2]),
+           const Ye = Qe.q.FromArray(Pe, 3 * ee[ye]),
+             te = Qe.q.FromArray(Pe, 3 * ee[ye + 1]),
+             le = Qe.q.FromArray(Pe, 3 * ee[ye + 2]),
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22008` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22008) · [Before (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22008)

```diff
-             gO = QO.p.Normalize(QO.p.Cross(aO, LO));
+             Re = Qe.q.Normalize(Qe.q.Cross(se, xe));
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22017` → after: `L22017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22017) · [Before (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22017)

```diff
-           MO = this.lTO(!1, !0),
+           Ne = this.tqe(!1, !0),
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22026-L22027` → after: `L22026-L22027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22026-L22027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22026-L22027) · [Before (L22026-L22027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22026-L22027)

```diff
-           HO = this.YG(),
-           IO = this.geometry ? this.IU.slice(0) : [];
+           ye = this.o4(),
+           Ye = this.geometry ? this.FW.slice(0) : [];
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22032-L22034` → after: `L22032-L22034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22032-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22032-L22034) · [Before (L22032-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22032-L22034)

```diff
-           if (OO && uO === zO.l.NormalKind) {
-             const OO = this._getFlattenedNormals(MO, TO[zO.l.PositionKind]);
-             this.setVerticesData(zO.l.NormalKind, OO, DO.isUpdatable(), HO)
+           if (ee && te === Le.o.NormalKind) {
+             const ee = this._getFlattenedNormals(Ne, Me[Le.o.PositionKind]);
+             this.setVerticesData(Le.o.NormalKind, ee, Pe.isUpdatable(), ye)
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22041` → after: `L22041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22041) · [Before (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22041)

```diff
-             TO.vTO(SO(HO, 3));
+             Me.Xqe(qe(ye, 3));
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22056-L22057` → after: `L22056-L22057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22056-L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22056-L22057) · [Before (L22056-L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22056-L22057)

```diff
-           const OO = uO.YG();
-           XO.e.AddToMesh(uO.materialIndex, uO.indexStart, uO.indexCount, uO.indexStart, uO.indexCount, this).setBoundingInfo(OO)
+           const ee = te.o4();
+           He.c.AddToMesh(te.materialIndex, te.indexStart, te.indexCount, te.indexStart, te.indexCount, this).setBoundingInfo(ee)
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22069` → after: `L22069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22069) · [Before (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22069)

```diff
-         const DO = EO.b.ExtractFromMesh(this);
+         const Pe = me.d.ExtractFromMesh(this);
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22071` → after: `L22071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22071) · [Before (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22071)

```diff
-         if (OO && this.isVerticesDataPresent(zO.l.NormalKind) && DO.normals) {
+         if (ee && this.isVerticesDataPresent(Le.o.NormalKind) && Pe.normals) {
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22073` → after: `L22073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22073) · [Before (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22073)

```diff
-           this.setVerticesData(zO.l.NormalKind, DO.normals, this.isVertexBufferUpdatable(zO.l.NormalKind))
+           this.setVerticesData(Le.o.NormalKind, Pe.normals, this.isVertexBufferUpdatable(Le.o.NormalKind))
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22078` → after: `L22078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22078) · [Before (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22078)

```diff
-           this.setIndices(DO.indices, null, this.isVertexBufferUpdatable(zO.l.PositionKind), !0)
+           this.setIndices(Pe.indices, null, this.isVertexBufferUpdatable(Le.o.PositionKind), !0)
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22084` → after: `L22084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22084) · [Before (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22084)

```diff
-         const DO = EO.b.ExtractFromMesh(this),
+         const Pe = me.d.ExtractFromMesh(this),
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22095-L22097` → after: `L22095-L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22095-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22095-L22097) · [Before (L22095-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22095-L22097)

```diff
-           const LO = new QO.p(0, 0, 0),
-             gO = new QO.p(0, 0, 0),
-             EO = new QO.m(0, 0),
+           const xe = new Qe.q(0, 0, 0),
+             Re = new Qe.q(0, 0, 0),
+             me = new Qe.o(0, 0),
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22123-L22124` → after: `L22123-L22124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22123-L22124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22123-L22124) · [Before (L22123-L22124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22123-L22124)

```diff
-           DO.indices = PO, DO.applyToMesh(this, this.isVertexBufferUpdatable(zO.l.PositionKind))
-         } else qO.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
+           Pe.indices = he, Pe.applyToMesh(this, this.isVertexBufferUpdatable(Le.o.PositionKind))
+         } else Ee.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22127` → after: `L22127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22127) · [Before (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22127)

```diff
-         const OO = EO.b.ExtractFromMesh(this),
+         const ee = me.d.ExtractFromMesh(this),
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22136` → after: `L22136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22136) · [Before (L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22136)

```diff
-         if (void 0 === MO || void 0 === TO || null === MO || null === TO) qO.e.Warn("VertexData contains empty entries");
+         if (void 0 === Ne || void 0 === Me || null === Ne || null === Me) Ee.c.Warn("VertexData contains empty entries");
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22177` → after: `L22177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22177) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22177)

```diff
-           EO.b.ComputeNormals(aO, QO, sO), OO.positions = aO, OO.indices = QO, OO.normals = sO, null !== DO && void 0 !== DO && (OO.uvs = LO), null !== SO && void 0 !== SO && (OO.colors = gO), null !== HO && void 0 !== HO && (OO.matricesIndices = PO), null !== IO && void 0 !== IO … [truncated]
+           me.d.ComputeNormals(se, Qe, je), ee.positions = se, ee.indices = Qe, ee.normals = je, null !== Pe && void 0 !== Pe && (ee.uvs = xe), null !== qe && void 0 !== qe && (ee.colors = Re), null !== ye && void 0 !== ye && (ee.matricesIndices = he), null !== Ye && void 0 !== Ye … [truncated]
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22181` → after: `L22181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22181) · [Before (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22181)

```diff
-         throw (0, rO.j)("InstancedMesh")
+         throw (0, oe.m)("InstancedMesh")
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22184` → after: `L22184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22184) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22184)

```diff
-         throw (0, rO.j)("PhysicsImpostor")
+         throw (0, oe.m)("PhysicsImpostor")
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22197-L22198` → after: `L22197-L22198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22197-L22198) · [Before (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22197-L22198)

```diff
-         const DO = this.lTO(),
-           MO = this.getVerticesData(zO.l.PositionKind);
+         const Pe = this.tqe(),
+           Ne = this.getVerticesData(Le.o.PositionKind);
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22201` → after: `L22201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22201) · [Before (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22201)

```diff
-         for (let SO = 0; SO < MO.length; SO += 3) TO.push(QO.p.FromArray(MO, SO));
+         for (let qe = 0; qe < Ne.length; qe += 3) Me.push(Qe.q.FromArray(Ne, qe));
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22203` → after: `L22203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22203) · [Before (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22203)

```diff
-         return SO.b.SyncAsyncForLoop(TO.length, 40, (OO => {
+         return qe.d.SyncAsyncForLoop(Me.length, 40, (ee => {
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22215-L22216` → after: `L22215-L22216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22215-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22215-L22216) · [Before (L22215-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22215-L22216)

```diff
-           const MO = this.IU.slice(0);
-           this.setIndices(DO), this.IU = MO, OO && OO(this)
+           const Ne = this.FW.slice(0);
+           this.setIndices(Pe), this.FW = Ne, ee && ee(this)
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22221` → after: `L22221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22221) · [Before (L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22221)

```diff
-         OO.name = this.name, OO.id = this.id, OO.uniqueId = this.uniqueId, OO.type = this.getClassName(), uO.c && uO.c.HasTags(this) && (OO.tags = uO.c.GetTags(this)), OO.position = this.position.QMO(), this.rotationQuaternion ? OO.rotationQuaternion = this.rotationQuaternion.QMO … [truncated]
+         ee.name = this.name, ee.id = this.id, ee.uniqueId = this.uniqueId, ee.type = this.getClassName(), te.e && te.e.HasTags(this) && (ee.tags = te.e.GetTags(this)), ee.position = this.position.wNe(), this.rotationQuaternion ? ee.rotationQuaternion = this.rotationQuaternion.wNe … [truncated]
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22223-L22227` → after: `L22223-L22227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22223-L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22223-L22227) · [Before (L22223-L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22223-L22227)

```diff
-         if (DO && this.IU) {
-           OO.geometryUniqueId = DO.uniqueId, OO.geometryId = DO.id, OO.IU = [];
-           for (let DO = 0; DO < this.IU.length; DO++) {
-             const MO = this.IU[DO];
-             OO.IU.push({
+         if (Pe && this.FW) {
+           ee.geometryUniqueId = Pe.uniqueId, ee.geometryId = Pe.id, ee.FW = [];
+           for (let Pe = 0; Pe < this.FW.length; Pe++) {
+             const Ne = this.FW[Pe];
+             ee.FW.push({
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22236` → after: `L22236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22236) · [Before (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22236)

```diff
-         if (this.material ? this.material.doNotSerialize || (OO.materialUniqueId = this.material.uniqueId, OO.materialId = this.material.id) : (this.material = null, OO.materialUniqueId = this._scene.defaultMaterial.uniqueId, OO.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (ee.materialUniqueId = this.material.uniqueId, ee.materialId = this.material.id) : (this.material = null, ee.materialUniqueId = this._scene.defaultMaterial.uniqueId, ee.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22238` → after: `L22238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22238) · [Before (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22238)

```diff
-           DO && (OO.physicsMass = DO.getParam("IQ"), OO.physicsFriction = DO.getParam("friction"), OO.physicsRestitution = DO.getParam("IQ"), OO.physicsImpostor = DO.type)
+           Pe && (ee.physicsMass = Pe.getParam("Nx"), ee.physicsFriction = Pe.getParam("friction"), ee.physicsRestitution = Pe.getParam("Nx"), ee.physicsImpostor = Pe.type)
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22249` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22249) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22249)

```diff
-             dW: DO.dW,
+             pU: Pe.pU,
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22251-L22252` → after: `L22251-L22252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22251-L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22251-L22252) · [Before (L22251-L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22251-L22252)

```diff
-             position: DO.position.QMO(),
-             yL: DO.yL.QMO()
+             position: Pe.position.wNe(),
+             MR: Pe.MR.wNe()
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22254` → after: `L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22254) · [Before (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22254)

```diff
-           if (DO.parent && DO.parent._serializeAsParent(TO), DO.rotationQuaternion ? TO.rotationQuaternion = DO.rotationQuaternion.QMO() : DO.rotation && (TO.rotation = DO.rotation.QMO()), this.iG()._getComponent(cO.d.NAME_PHYSICSENGINE)) {
+           if (Pe.parent && Pe.parent._serializeAsParent(Me), Pe.rotationQuaternion ? Me.rotationQuaternion = Pe.rotationQuaternion.wNe() : Pe.rotation && (Me.rotation = Pe.rotation.wNe()), this.W4()._getComponent(ge.b.NAME_PHYSICSENGINE)) {
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22256` → after: `L22256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22256) · [Before (L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22256)

```diff
-             OO && (TO.physicsMass = OO.getParam("IQ"), TO.physicsFriction = OO.getParam("friction"), TO.physicsRestitution = OO.getParam("IQ"), TO.physicsImpostor = OO.type)
+             ee && (Me.physicsMass = ee.getParam("Nx"), Me.physicsFriction = ee.getParam("friction"), Me.physicsRestitution = ee.getParam("Nx"), Me.physicsImpostor = ee.type)
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22258` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22258) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22258)

```diff
-           DO.metadata && (TO.metadata = DO.metadata), DO.actionManager && (TO.actions = DO.actionManager.serialize(DO.name)), OO.instances.push(TO), dO.d.AppendSerializedAnimations(DO, TO), TO.nL = DO.serializeAnimationRanges()
+           Pe.metadata && (Me.metadata = Pe.metadata), Pe.actionManager && (Me.actions = Pe.actionManager.serialize(Pe.name)), ee.instances.push(Me), we.e.AppendSerializedAnimations(Pe, Me), Me.FR = Pe.serializeAnimationRanges()
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22264` → after: `L22264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22264) · [Before (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22264)

```diff
-             enablePicking: this.bTO
+             enablePicking: this.Vqe
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22274` → after: `L22274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22274) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22274)

```diff
-         return dO.d.AppendSerializedAnimations(this, OO), OO.nL = this.serializeAnimationRanges(), OO.layerMask = this.layerMask, OO.alphaIndex = this.alphaIndex, OO.hasVertexAlpha = this.hasVertexAlpha, OO.overlayAlpha = this.overlayAlpha, OO.overlayColor = this.overlayColor.QMO … [truncated]
+         return we.e.AppendSerializedAnimations(this, ee), ee.FR = this.serializeAnimationRanges(), ee.layerMask = this.layerMask, ee.alphaIndex = this.alphaIndex, ee.hasVertexAlpha = this.hasVertexAlpha, ee.overlayAlpha = this.overlayAlpha, ee.overlayColor = this.overlayColor.wNe … [truncated]
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22281` → after: `L22281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22281) · [Before (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22281)

```diff
-           if (OO.vertexCount !== this.getTotalVertices()) return qO.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (ee.vertexCount !== this.getTotalVertices()) return Ee.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22286-L22287` → after: `L22286-L22287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22286-L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22286-L22287) · [Before (L22286-L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22286-L22287)

```diff
-             if (!TO) return void qO.e.Error("Invalid morph target. Target must have positions.");
-             this.geometry.setVerticesData(zO.l.PositionKind + DO, TO, !1, 3);
+             if (!Me) return void Ee.c.Error("Invalid morph target. Target must have positions.");
+             this.geometry.setVerticesData(Le.o.PositionKind + Pe, Me, !1, 3);
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22289` → after: `L22289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22289) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22289)

```diff
-             SO && this.geometry.setVerticesData(zO.l.NormalKind + DO, SO, !1, 3);
+             qe && this.geometry.setVerticesData(Le.o.NormalKind + Pe, qe, !1, 3);
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22291` → after: `L22291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22291) · [Before (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22291)

```diff
-             HO && this.geometry.setVerticesData(zO.l.TangentKind + DO, HO, !1, 3);
+             ye && this.geometry.setVerticesData(Le.o.TangentKind + Pe, ye, !1, 3);
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22293` → after: `L22293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22293) · [Before (L22293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22293)

```diff
-             IO && this.geometry.setVerticesData(zO.l.UVKind + "_" + DO, IO, !1, 2);
+             Ye && this.geometry.setVerticesData(Le.o.UVKind + "_" + Pe, Ye, !1, 2);
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22295` → after: `L22295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22295) · [Before (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22295)

```diff
-             uO && this.geometry.setVerticesData(zO.l.UV2Kind + "_" + DO, uO, !1, 2);
+             te && this.geometry.setVerticesData(Le.o.UV2Kind + "_" + Pe, te, !1, 2);
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22297` → after: `L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22297) · [Before (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22297)

```diff
-             kO && this.geometry.setVerticesData(zO.l.ColorKind + DO, kO, !1, 4)
+             le && this.geometry.setVerticesData(Le.o.ColorKind + Pe, le, !1, 4)
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22301` → after: `L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22301) · [Before (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22301)

```diff
-           for (; this.geometry.isVerticesDataPresent(zO.l.PositionKind + OO);) this.geometry.removeVerticesData(zO.l.PositionKind + OO), this.geometry.isVerticesDataPresent(zO.l.NormalKind + OO) && this.geometry.removeVerticesData(zO.l.NormalKind + OO), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(Le.o.PositionKind + ee);) this.geometry.removeVerticesData(Le.o.PositionKind + ee), this.geometry.isVerticesDataPresent(Le.o.NormalKind + ee) && this.geometry.removeVerticesData(Le.o.NormalKind + ee), this.geometry.isVerticesDa … [truncated]
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22306` → after: `L22306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22306) · [Before (L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22306)

```diff
-         if (OO.type && "LinesMesh" === OO.type ? TO = bO._LinesMeshParser(OO, DO) : OO.type && "GroundMesh" === OO.type ? TO = bO._GroundMeshParser(OO, DO) : OO.type && "GoldbergMesh" === OO.type ? TO = bO._GoldbergMeshParser(OO, DO) : OO.type && "GreasedLineMesh" === OO.type ? T … [truncated]
+         if (ee.type && "LinesMesh" === ee.type ? Me = ce._LinesMeshParser(ee, Pe) : ee.type && "GroundMesh" === ee.type ? Me = ce._GroundMeshParser(ee, Pe) : ee.type && "GoldbergMesh" === ee.type ? Me = ce._GoldbergMeshParser(ee, Pe) : ee.type && "GreasedLineMesh" === ee.type ? M … [truncated]
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22309` → after: `L22309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22309) · [Before (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22309)

```diff
-               SO = (0, hO.b)("BABYLON.Animation");
+               qe = (0, Te.d)("BABYLON.Animation");
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22312` → after: `L22312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22312) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22312)

```diff
-           gO.d.ParseAnimationRanges(TO, OO, DO)
+           Re.b.ParseAnimationRanges(Me, ee, Pe)
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22322` → after: `L22322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22322) · [Before (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22322)

```diff
-             if (MO.id && (SO.id = MO.id), uO.c && (MO.tags ? uO.c.AddTagsTo(SO, MO.tags) : uO.c.AddTagsTo(SO, OO.tags)), SO.position = QO.p.FromArray(MO.position), void 0 !== MO.metadata && (SO.metadata = MO.metadata), void 0 !== MO.parentId && (SO._waitingParentId = MO.parentId) … [truncated]
+             if (Ne.id && (qe.id = Ne.id), te.e && (Ne.tags ? te.e.AddTagsTo(qe, Ne.tags) : te.e.AddTagsTo(qe, ee.tags)), qe.position = Qe.q.FromArray(Ne.position), void 0 !== Ne.metadata && (qe.metadata = Ne.metadata), void 0 !== Ne.parentId && (qe._waitingParentId = Ne.parentId) … [truncated]
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22325` → after: `L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22325) · [Before (L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22325)

```diff
-                   TO = (0, hO.b)("BABYLON.Animation");
+                   Me = (0, Te.d)("BABYLON.Animation");
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22328` → after: `L22328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22328) · [Before (L22328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22328)

```diff
-               gO.d.ParseAnimationRanges(SO, MO, DO), MO.autoAnimate && DO.beginAnimation(SO, MO.autoAnimateFrom, MO.autoAnimateTo, MO.autoAnimateLoop, MO.autoAnimateSpeed || 1)
+               Re.b.ParseAnimationRanges(qe, Ne, Pe), Ne.autoAnimate && Pe.beginAnimation(qe, Ne.autoAnimateFrom, Ne.autoAnimateTo, Ne.autoAnimateLoop, Ne.autoAnimateSpeed || 1)
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22333` → after: `L22333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22333) · [Before (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22333)

```diff
-           if (TO.bTO = !!DO.enablePicking, DO.matrixData ? (TO.kN("matrix", new Float32Array(DO.matrixData), 16, !1), TO._thinInstanceDataStorage.matrixBufferSize = DO.matrixBufferSize, TO._thinInstanceDataStorage.instancesCount = DO.instancesCount) : TO._thinInstanceDataStorage. … [truncated]
+           if (Me.Vqe = !!Pe.enablePicking, Pe.matrixData ? (Me.IU("matrix", new Float32Array(Pe.matrixData), 16, !1), Me._thinInstanceDataStorage.matrixBufferSize = Pe.matrixBufferSize, Me._thinInstanceDataStorage.instancesCount = Pe.instancesCount) : Me._thinInstanceDataStorage. … [truncated]
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22335` → after: `L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22335) · [Before (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22335)

```diff
-             for (const OO in DO.data) TO.kN(OO, new Float32Array(DO.data[OO]), DO.strides[OO], !1), TO._userThinInstanceBuffersStorage.sizes[OO] = DO.sizes[OO]
+             for (const ee in Pe.data) Me.IU(ee, new Float32Array(Pe.data[ee]), Pe.strides[ee], !1), Me._userThinInstanceBuffersStorage.sizes[ee] = Pe.sizes[ee]
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22343` → after: `L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22343) · [Before (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22343)

```diff
-           const DO = this.getVerticesData(zO.l.PositionKind);
+           const Pe = this.getVerticesData(Le.o.PositionKind);
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22345` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22345) · [Before (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22345)

```diff
-           OO._sourcePositions = new Float32Array(DO), this.isVertexBufferUpdatable(zO.l.PositionKind) || this.setVerticesData(zO.l.PositionKind, DO, !0)
+           ee._sourcePositions = new Float32Array(Pe), this.isVertexBufferUpdatable(Le.o.PositionKind) || this.setVerticesData(Le.o.PositionKind, Pe, !0)
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22352` → after: `L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22352) · [Before (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22352)

```diff
-           const DO = this.getVerticesData(zO.l.NormalKind);
+           const Pe = this.getVerticesData(Le.o.NormalKind);
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22354` → after: `L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22354) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22354)

```diff
-           OO._sourceNormals = new Float32Array(DO), this.isVertexBufferUpdatable(zO.l.NormalKind) || this.setVerticesData(zO.l.NormalKind, DO, !0)
+           ee._sourceNormals = new Float32Array(Pe), this.isVertexBufferUpdatable(Le.o.NormalKind) || this.setVerticesData(Le.o.NormalKind, Pe, !0)
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22360-L22364` → after: `L22360-L22364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22360-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22360-L22364) · [Before (L22360-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22360-L22364)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.iG().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.iG().getFrameId(), !this.isVerticesDataPresent(zO.l.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(zO.l.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(zO.l.MatricesWeightsKind)) return this;
-         const DO = this.isVerticesDataPresent(zO.l.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.W4().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.W4().getFrameId(), !this.isVerticesDataPresent(Le.o.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(Le.o.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(Le.o.MatricesWeightsKind)) return this;
+         const Pe = this.isVerticesDataPresent(Le.o.NormalKind),
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22367-L22368` → after: `L22367-L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22367-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22367-L22368) · [Before (L22367-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22367-L22368)

```diff
-           const OO = this.IU.slice();
-           this.setPositionsForCPUSkinning(), this.IU = OO
+           const ee = this.FW.slice();
+           this.setPositionsForCPUSkinning(), this.FW = ee
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22371` → after: `L22371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22371) · [Before (L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22371)

```diff
-         let TO = this.getVerticesData(zO.l.PositionKind);
+         let Me = this.getVerticesData(Le.o.PositionKind);
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22374` → after: `L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22374) · [Before (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22374)

```diff
-         let SO = this.getVerticesData(zO.l.NormalKind);
+         let qe = this.getVerticesData(Le.o.NormalKind);
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22379-L22380` → after: `L22379-L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22379-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22379-L22380) · [Before (L22379-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22379-L22380)

```diff
-         const HO = this.getVerticesData(zO.l.MatricesIndicesKind),
-           IO = this.getVerticesData(zO.l.MatricesWeightsKind);
+         const ye = this.getVerticesData(Le.o.MatricesIndicesKind),
+           Ye = this.getVerticesData(Le.o.MatricesWeightsKind);
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22383-L22384` → after: `L22383-L22384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22383-L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22383-L22384) · [Before (L22383-L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22383-L22384)

```diff
-           kO = uO ? this.getVerticesData(zO.l.MatricesIndicesExtraKind) : null,
-           aO = uO ? this.getVerticesData(zO.l.MatricesWeightsExtraKind) : null,
+           le = te ? this.getVerticesData(Le.o.MatricesIndicesExtraKind) : null,
+           se = te ? this.getVerticesData(Le.o.MatricesWeightsExtraKind) : null,
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22386-L22388` → after: `L22386-L22388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22386-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22386-L22388) · [Before (L22386-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22386-L22388)

```diff
-           gO = QO.p.Zero(),
-           EO = new QO.d,
-           PO = new QO.d;
+           Re = Qe.q.Zero(),
+           me = new Qe.c,
+           he = new Qe.c;
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22392` → after: `L22392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22392) · [Before (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22392)

```diff
-           for (xO = 0; xO < 4; xO++) OO = IO[XO + xO], OO > 0 && (QO.d.FromFloat32ArrayToRefScaled(LO, Math.floor(16 * HO[XO + xO]), OO, PO), EO.addToSelf(PO));
+           for (ue = 0; ue < 4; ue++) ee = Ye[He + ue], ee > 0 && (Qe.c.FromFloat32ArrayToRefScaled(xe, Math.floor(16 * ye[He + ue]), ee, he), me.addToSelf(he));
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22394-L22395` → after: `L22394-L22395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22394-L22395) · [Before (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22394-L22395)

```diff
-             for (xO = 0; xO < 4; xO++) OO = aO[XO + xO], OO > 0 && (QO.d.FromFloat32ArrayToRefScaled(LO, Math.floor(16 * kO[XO + xO]), OO, PO), EO.addToSelf(PO));
-           QO.p.TransformCoordinatesFromFloatsToRef(MO._sourcePositions[zO], MO._sourcePositions[zO + 1], MO._sourcePositions[zO + 2], EO, gO), gO.toArray(TO, zO), DO && (QO.p.TransformNormalFromFloatsToRef(MO._sourceNormals[zO], MO._sourceNormals[zO + 1], MO._sourceNormals[zO + 2 … [truncated]
+             for (ue = 0; ue < 4; ue++) ee = se[He + ue], ee > 0 && (Qe.c.FromFloat32ArrayToRefScaled(xe, Math.floor(16 * le[He + ue]), ee, he), me.addToSelf(he));
+           Qe.q.TransformCoordinatesFromFloatsToRef(Ne._sourcePositions[Le], Ne._sourcePositions[Le + 1], Ne._sourcePositions[Le + 2], me, Re), Re.toArray(Me, Le), Pe && (Qe.q.TransformNormalFromFloatsToRef(Ne._sourceNormals[Le], Ne._sourceNormals[Le + 1], Ne._sourceNormals[Le + 2 … [truncated]
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22397` → after: `L22397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22397) · [Before (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22397)

```diff
-         return this.updateVerticesData(zO.l.PositionKind, TO), DO && this.updateVerticesData(zO.l.NormalKind, SO), this
+         return this.updateVerticesData(Le.o.PositionKind, Me), Pe && this.updateVerticesData(Le.o.NormalKind, qe), this
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22403` → after: `L22403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22403) · [Before (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22403)

```diff
-           const OO = TO.YG().boundingBox;
+           const ee = Me.o4().boundingBox;
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22410-L22411` → after: `L22410-L22411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22410-L22411) · [Before (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22410-L22411)

```diff
-           min: QO.p.Zero(),
-           max: QO.p.Zero()
+           min: Qe.q.Zero(),
+           max: Qe.q.Zero()
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22416` → after: `L22416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22416) · [Before (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22416)

```diff
-         return QO.p.Center(DO.min, DO.max)
+         return Qe.q.Center(Pe.min, Pe.max)
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22424` → after: `L22424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22424) · [Before (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22424)

```diff
-         return (0, kO.k)(bO._MergeMeshesCoroutine(OO, DO, MO, TO, SO, HO, !1))
+         return (0, le.j)(ce._MergeMeshesCoroutine(ee, Pe, Ne, Me, qe, ye, !1))
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22445` → after: `L22445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22445) · [Before (L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22445)

```diff
-             if (MO += OO[DO].getTotalVertices(), MO >= 65536) return qO.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+             if (Ne += ee[Pe].getTotalVertices(), Ne >= 65536) return Ee.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22455-L22456` → after: `L22455-L22456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22455-L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22455-L22456) · [Before (L22455-L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22455-L22456)

```diff
-           if (MO.xMO) return qO.e.Warn("Cannot merge instance meshes."), null;
-           if (gO !== MO.sideOrientation) return qO.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (Ne.rNe) return Ee.c.Warn("Cannot merge instance meshes."), null;
+           if (Re !== Ne.sideOrientation) return Ee.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22463-L22466` → after: `L22463-L22466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22463-L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22463-L22466) · [Before (L22463-L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22463-L22466)

```diff
-                   for (let OO = 0; OO < DO.oTO.length; OO++) aO.indexOf(DO.oTO[OO]) < 0 && aO.push(DO.oTO[OO]);
-                   for (let TO = 0; TO < MO.IU.length; TO++) QO.push(aO.indexOf(DO.oTO[MO.IU[TO].materialIndex])), LO.push({
-                     start: OO + MO.IU[TO].indexStart,
-                     count: MO.IU[TO].indexCount
+                   for (let ee = 0; ee < Pe.Hqe.length; ee++) se.indexOf(Pe.Hqe[ee]) < 0 && se.push(Pe.Hqe[ee]);
+                   for (let Me = 0; Me < Ne.FW.length; Me++) Qe.push(se.indexOf(Pe.Hqe[Ne.FW[Me].materialIndex])), xe.push({
+                     start: ee + Ne.FW[Me].indexStart,
+                     count: Ne.FW[Me].indexCount
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22470-L22472` → after: `L22470-L22472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22470-L22472) · [Before (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22470-L22472)

```diff
-                   for (let TO = 0; TO < MO.IU.length; TO++) QO.push(aO.indexOf(DO)), LO.push({
-                     start: OO + MO.IU[TO].indexStart,
-                     count: MO.IU[TO].indexCount
+                   for (let Me = 0; Me < Ne.FW.length; Me++) Qe.push(se.indexOf(Pe)), xe.push({
+                     start: ee + Ne.FW[Me].indexStart,
+                     count: Ne.FW[Me].indexCount
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22476-L22478` → after: `L22476-L22478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22476-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22476-L22478) · [Before (L22476-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22476-L22478)

```diff
-                 for (let DO = 0; DO < MO.IU.length; DO++) QO.push(0), LO.push({
-                   start: OO + MO.IU[DO].indexStart,
-                   count: MO.IU[DO].indexCount
+                 for (let Pe = 0; Pe < Ne.FW.length; Pe++) Qe.push(0), xe.push({
+                   start: ee + Ne.FW[Pe].indexStart,
+                   count: Ne.FW[Pe].indexCount
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22498` → after: `L22498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22498) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22498)

```diff
-               vertexData: EO.b.ExtractFromMesh(OO, !1, !1),
+               vertexData: me.d.ExtractFromMesh(ee, !1, !1),
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22513` → after: `L22513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22513) · [Before (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22513)

```diff
-         SO || (SO = new bO(kO.name + "_merged", kO.iG()));
+         qe || (qe = new ce(le.name + "_merged", le.W4()));
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22520-L22521` → after: `L22520-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22520-L22521) · [Before (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22520-L22521)

```diff
-           for (SO.releaseSubMeshes(), DO = 0; DO < LO.length;) XO.e.CreateFromIndices(0, LO[DO].start, LO[DO].count, SO, void 0, !1), DO++;
-           for (const OO of SO.IU) OO.refreshBoundingInfo();
+           for (qe.releaseSubMeshes(), Pe = 0; Pe < xe.length;) He.c.CreateFromIndices(0, xe[Pe].start, xe[Pe].count, qe, void 0, !1), Pe++;
+           for (const ee of qe.FW) ee.refreshBoundingInfo();
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22525-L22527` → after: `L22525-L22527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22525-L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22525-L22527) · [Before (L22525-L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22525-L22527)

```diff
-           const OO = new CO(kO.name + "_merged", kO.iG());
-           OO.oTO = aO;
-           for (let DO = 0; DO < SO.IU.length; DO++) SO.IU[DO].materialIndex = QO[DO];
+           const ee = new Ve(le.name + "_merged", le.W4());
+           ee.Hqe = se;
+           for (let Pe = 0; Pe < qe.FW.length; Pe++) qe.FW[Pe].materialIndex = Qe[Pe];
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22532` → after: `L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22532) · [Before (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22532)

```diff
-       BTO(OO) {
+       Lqe(ee) {
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22535` → after: `L22535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22535) · [Before (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22535)

```diff
-       FTO(OO) {
+       hqe(ee) {
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22546` → after: `L22546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22546) · [Before (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22546)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === pO.e.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === Xe.d.CounterClockWiseSideOrientation
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22549-L22550` → after: `L22549-L22550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22549-L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22549-L22550) · [Before (L22549-L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22549-L22550)

```diff
-         const DO = this.iG();
-         return DO.forcePointsCloud ? pO.e.PointFillMode : DO.forceWireframe ? pO.e.WireFrameFillMode : this.overrideRenderingFillMode ?? OO
+         const Pe = this.W4();
+         return Pe.forcePointsCloud ? Xe.d.PointFillMode : Pe.forceWireframe ? Xe.d.WireFrameFillMode : this.overrideRenderingFillMode ?? ee
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22631-L22632` → after: `L22631-L22632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22631-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22631-L22632) · [Before (L22631-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22631-L22632)

```diff
-     bO.FRONTSIDE = EO.b.FRONTSIDE, bO.BACKSIDE = EO.b.BACKSIDE, bO.DOUBLESIDE = EO.b.DOUBLESIDE, bO.DEFAULTSIDE = EO.b.DEFAULTSIDE, bO.NO_CAP = 0, bO.CAP_START = 1, bO.CAP_END = 2, bO.CAP_ALL = 3, bO.NO_FLIP = 0, bO.FLIP_TILE = 1, bO.ROTATE_TILE = 2, bO.FLIP_ROW = 3, bO.ROTATE_RO … [truncated]
-       throw (0, rO.j)("GroundMesh")
+     ce.FRONTSIDE = me.d.FRONTSIDE, ce.BACKSIDE = me.d.BACKSIDE, ce.DOUBLESIDE = me.d.DOUBLESIDE, ce.DEFAULTSIDE = me.d.DEFAULTSIDE, ce.NO_CAP = 0, ce.CAP_START = 1, ce.CAP_END = 2, ce.CAP_ALL = 3, ce.NO_FLIP = 0, ce.FLIP_TILE = 1, ce.ROTATE_TILE = 2, ce.FLIP_ROW = 3, ce.ROTATE_RO … [truncated]
+       throw (0, oe.m)("GroundMesh")
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22634` → after: `L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22634) · [Before (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22634)

```diff
-       throw (0, rO.j)("GoldbergMesh")
+       throw (0, oe.m)("GoldbergMesh")
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22636` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22636) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22636)

```diff
-       throw (0, rO.j)("LinesMesh")
+       throw (0, oe.m)("LinesMesh")
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22638` → after: `L22638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22638) · [Before (L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22638)

```diff
-       throw (0, rO.j)("GreasedLineMesh")
+       throw (0, oe.m)("GreasedLineMesh")
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22640` → after: `L22640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22640) · [Before (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22640)

```diff
-       throw (0, rO.j)("GreasedLineRibbonMesh")
+       throw (0, oe.m)("GreasedLineRibbonMesh")
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22642` → after: `L22642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22642) · [Before (L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22642)

```diff
-       throw (0, rO.j)("TrailMesh")
+       throw (0, oe.m)("TrailMesh")
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22644` → after: `L22644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22644) · [Before (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22644)

```diff
-       throw (0, rO.j)("GaussianSplattingMesh")
+       throw (0, oe.m)("GaussianSplattingMesh")
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22646` → after: `L22646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22646) · [Before (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22646)

```diff
-       throw (0, rO.j)("GaussianSplattingPartProxyMesh")
+       throw (0, oe.m)("GaussianSplattingPartProxyMesh")
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22648` → after: `L22648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22648) · [Before (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22648)

```diff
-       throw (0, rO.j)("GaussianSplattingCompoundMesh")
+       throw (0, oe.m)("GaussianSplattingCompoundMesh")
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22653-L22654` → after: `L22653-L22654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22653-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22653-L22654) · [Before (L22653-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22653-L22654)

```diff
-       GO || (GO = !0, (0, hO.d)("BABYLON.Mesh", bO))
-     }(ZO = bO.prototype).tTO ?? (ZO.tTO = (0, rO.h)("Mesh", "tTO")), (KO = bO.prototype).simplify ?? (KO.simplify = (0, rO.h)("Mesh", "simplify")), (UO = bO.prototype).thinInstanceAdd ?? (UO.thinInstanceAdd = (0, rO.h)("Mesh", "thinInstanceAdd")), (sO = bO.prototype).thinInstance … [truncated]
+       ae || (ae = !0, (0, Te.g)("BABYLON.Mesh", ce))
+     }(Fe = ce.prototype).uqe ?? (Fe.uqe = (0, oe.k)("Mesh", "uqe")), (Se = ce.prototype).simplify ?? (Se.simplify = (0, oe.k)("Mesh", "simplify")), (Ze = ce.prototype).thinInstanceAdd ?? (Ze.thinInstanceAdd = (0, oe.k)("Mesh", "thinInstanceAdd")), (je = ce.prototype).thinInstance … [truncated]
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22656` → after: `L22656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22656) · [Before (L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22656)

```diff
-   43647: (OO, DO, MO) => {
+   43539: (ee, Pe, Ne) => {
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22658` → after: `L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22658) · [Before (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22658)

```diff
-       b: () => EO
+       d: () => me
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22660-L22669` → after: `L22660-L22669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22660-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22660-L22669) · [Before (L22660-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22660-L22669)

```diff
-     var TO = MO(43223),
-       SO = MO(43183),
-       HO = MO(43360),
-       IO = MO(43074),
-       uO = MO(43256),
-       kO = MO(43048),
-       aO = MO(43227),
-       QO = MO(43643),
-       LO = MO(43274),
-       gO = MO(43539);
+     var Me = Ne(43148),
+       qe = Ne(43110),
+       ye = Ne(43286),
+       Ye = Ne(43e3),
+       te = Ne(43184),
+       le = Ne(42956),
+       se = Ne(43155),
+       Qe = Ne(43537),
+       xe = Ne(43208),
+       Re = Ne(43435);
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22679-L22680` → after: `L22679-L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22679-L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22679-L22680) · [Before (L22679-L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22679-L22680)

```diff
-           switch (OO.length || kO.e.Warn(`Setting vertex data kind '${DO}' with an empty array`), DO) {
-             case HO.l.PositionKind:
+           switch (ee.length || le.c.Warn(`Setting vertex data kind '${Pe}' with an empty array`), Pe) {
+             case ye.o.PositionKind:
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22683` → after: `L22683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22683) · [Before (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22683)

```diff
-             case HO.l.NormalKind:
+             case ye.o.NormalKind:
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22686` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22686) · [Before (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22686)

```diff
-             case HO.l.TangentKind:
+             case ye.o.TangentKind:
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22689` → after: `L22689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22689) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22689)

```diff
-             case HO.l.UVKind:
+             case ye.o.UVKind:
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22692` → after: `L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22692) · [Before (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22692)

```diff
-             case HO.l.UV2Kind:
+             case ye.o.UV2Kind:
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22695` → after: `L22695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22695) · [Before (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22695)

```diff
-             case HO.l.UV3Kind:
+             case ye.o.UV3Kind:
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22698` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22698) · [Before (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22698)

```diff
-             case HO.l.UV4Kind:
+             case ye.o.UV4Kind:
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22701` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22701) · [Before (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22701)

```diff
-             case HO.l.UV5Kind:
+             case ye.o.UV5Kind:
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22704` → after: `L22704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22704) · [Before (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22704)

```diff
-             case HO.l.UV6Kind:
+             case ye.o.UV6Kind:
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22707` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22707) · [Before (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22707)

```diff
-             case HO.l.ColorKind:
+             case ye.o.ColorKind:
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22710` → after: `L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22710) · [Before (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22710)

```diff
-             case HO.l.MatricesIndicesKind:
+             case ye.o.MatricesIndicesKind:
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22713` → after: `L22713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22713) · [Before (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22713)

```diff
-             case HO.l.MatricesWeightsKind:
+             case ye.o.MatricesWeightsKind:
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22716` → after: `L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22716) · [Before (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22716)

```diff
-             case HO.l.MatricesIndicesExtraKind:
+             case ye.o.MatricesIndicesExtraKind:
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22719` → after: `L22719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22719) · [Before (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22719)

```diff
-             case HO.l.MatricesWeightsExtraKind:
+             case ye.o.MatricesWeightsExtraKind:
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22737` → after: `L22737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22737) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22737)

```diff
-           if (this.positions && (OO.setVerticesData(HO.l.PositionKind, this.positions, DO), MO && (yield)), this.normals && (OO.setVerticesData(HO.l.NormalKind, this.normals, DO), MO && (yield)), this.tangents && (OO.setVerticesData(HO.l.TangentKind, this.tangents, DO), MO && (yi … [truncated]
+           if (this.positions && (ee.setVerticesData(ye.o.PositionKind, this.positions, Pe), Ne && (yield)), this.normals && (ee.setVerticesData(ye.o.NormalKind, this.normals, Pe), Ne && (yield)), this.tangents && (ee.setVerticesData(ye.o.TangentKind, this.tangents, Pe), Ne && (yi … [truncated]
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22739` → after: `L22739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22739) · [Before (L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22739)

```diff
-             OO.setVerticesData(HO.l.ColorKind, this.colors, DO, TO), this.hasVertexAlpha && void 0 !== OO.hasVertexAlpha && (OO.hasVertexAlpha = !0), MO && (yield)
+             ee.setVerticesData(ye.o.ColorKind, this.colors, Pe, Me), this.hasVertexAlpha && void 0 !== ee.hasVertexAlpha && (ee.hasVertexAlpha = !0), Ne && (yield)
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22741` → after: `L22741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22741) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22741)

```diff
-           if (this.matricesIndices && (OO.setVerticesData(HO.l.MatricesIndicesKind, this.matricesIndices, DO), MO && (yield)), this.matricesWeights && (OO.setVerticesData(HO.l.MatricesWeightsKind, this.matricesWeights, DO), MO && (yield)), this.matricesIndicesExtra && (OO.setVert … [truncated]
+           if (this.matricesIndices && (ee.setVerticesData(ye.o.MatricesIndicesKind, this.matricesIndices, Pe), Ne && (yield)), this.matricesWeights && (ee.setVerticesData(ye.o.MatricesWeightsKind, this.matricesWeights, Pe), Ne && (yield)), this.matricesIndicesExtra && (ee.setVert … [truncated]
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22743-L22744` → after: `L22743-L22744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22743-L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22743-L22744) · [Before (L22743-L22744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22743-L22744)

```diff
-             DO.IU = [];
-             for (const OO of this.materialInfos) new gO.e(OO.materialIndex, OO.verticesStart, OO.verticesCount, OO.indexStart, OO.indexCount, DO)
+             Pe.FW = [];
+             for (const ee of this.materialInfos) new Re.c(ee.materialIndex, ee.verticesStart, ee.verticesCount, ee.indexStart, ee.indexCount, Pe)
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22749` → after: `L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22749) · [Before (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22749)

```diff
-           return this.positions && OO.updateVerticesData(HO.l.PositionKind, this.positions, DO, MO), this.normals && OO.updateVerticesData(HO.l.NormalKind, this.normals, DO, MO), this.tangents && OO.updateVerticesData(HO.l.TangentKind, this.tangents, DO, MO), this.uvs && OO.updat … [truncated]
+           return this.positions && ee.updateVerticesData(ye.o.PositionKind, this.positions, Pe, Ne), this.normals && ee.updateVerticesData(ye.o.NormalKind, this.normals, Pe, Ne), this.tangents && ee.updateVerticesData(ye.o.TangentKind, this.tangents, Pe, Ne), this.uvs && ee.updat … [truncated]
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22754-L22756` → after: `L22754-L22756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22754-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22754-L22756) · [Before (L22754-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22754-L22756)

```diff
-           const HO = SO.i.rK[0],
-             IO = SO.i.rK[1];
-           for (let uO = MO; uO < MO + TO; uO += 3) SO.p.FromArrayToRef(OO, uO, HO), SO.p.TransformCoordinatesToRef(HO, DO, IO), OO[uO] = IO.x, OO[uO + 1] = IO.y, OO[uO + 2] = IO.z
+           const ye = qe.k.Cz[0],
+             Ye = qe.k.Cz[1];
+           for (let te = Ne; te < Ne + Me; te += 3) qe.q.FromArrayToRef(ee, te, ye), qe.q.TransformCoordinatesToRef(ye, Pe, Ye), ee[te] = Ye.x, ee[te + 1] = Ye.y, ee[te + 2] = Ye.z
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22761-L22763` → after: `L22761-L22763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22761-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22761-L22763) · [Before (L22761-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22761-L22763)

```diff
-           const HO = SO.i.rK[0],
-             IO = SO.i.rK[1];
-           for (let uO = MO; uO < MO + TO; uO += 3) SO.p.FromArrayToRef(OO, uO, HO), SO.p.TransformNormalToRef(HO, DO, IO), OO[uO] = IO.x, OO[uO + 1] = IO.y, OO[uO + 2] = IO.z
+           const ye = qe.k.Cz[0],
+             Ye = qe.k.Cz[1];
+           for (let te = Ne; te < Ne + Me; te += 3) qe.q.FromArrayToRef(ee, te, ye), qe.q.TransformNormalToRef(ye, Pe, Ye), ee[te] = Ye.x, ee[te + 1] = Ye.y, ee[te + 2] = Ye.z
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22768-L22770` → after: `L22768-L22770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22768-L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22768-L22770) · [Before (L22768-L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22768-L22770)

```diff
-           const HO = SO.i.Vector4[0],
-             IO = SO.i.Vector4[1];
-           for (let uO = MO; uO < MO + TO; uO += 4) SO.q.FromArrayToRef(OO, uO, HO), SO.q.TransformNormalToRef(HO, DO, IO), OO[uO] = IO.x, OO[uO + 1] = IO.y, OO[uO + 2] = IO.z, OO[uO + 3] = IO.w
+           const ye = qe.k.Vector4[0],
+             Ye = qe.k.Vector4[1];
+           for (let te = Ne; te < Ne + Me; te += 4) qe.r.FromArrayToRef(ee, te, ye), qe.r.TransformNormalToRef(ye, Pe, Ye), ee[te] = Ye.x, ee[te + 1] = Ye.y, ee[te + 2] = Ye.z, ee[te + 3] = Ye.w
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22808` → after: `L22808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22808) · [Before (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22808)

```diff
-           return (0, QO.k)(this._mergeCoroutine(void 0, HO, DO, !1, MO, TO, SO))
+           return (0, Qe.j)(this._mergeCoroutine(void 0, ye, Pe, !1, Ne, Me, qe))
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22880` → after: `L22880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22880) · [Before (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22880)

```diff
-           return this.indices = gO, this.positions = OO._MergeElement(HO.l.PositionKind, QO.positions, DO, MO.map((OO => [OO.vertexData.positions, OO.transform]))), SO && (yield), QO.normals && (this.normals = OO._MergeElement(HO.l.NormalKind, QO.normals, DO, MO.map((OO => [OO.ve … [truncated]
+           return this.indices = Re, this.positions = ee._MergeElement(ye.o.PositionKind, Qe.positions, Pe, Ne.map((ee => [ee.vertexData.positions, ee.transform]))), qe && (yield), Qe.normals && (this.normals = ee._MergeElement(ye.o.NormalKind, Qe.normals, Pe, Ne.map((ee => [ee.ve … [truncated]
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22887` → after: `L22887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22887) · [Before (L22887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22887)

```diff
-             kO = DO === HO.l.PositionKind ? OO._TransformVector3Coordinates : DO === HO.l.NormalKind ? OO._TransformVector3Normals : DO === HO.l.TangentKind ? OO._TransformVector4Normals : () => {};
+             le = Pe === ye.o.PositionKind ? ee._TransformVector3Coordinates : Pe === ye.o.NormalKind ? ee._TransformVector3Normals : Pe === ye.o.TangentKind ? ee._TransformVector4Normals : () => {};
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22909` → after: `L22909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22909) · [Before (L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22909)

```diff
-               const MO = (0, HO.i)(OO);
+               const Ne = (0, ye.k)(ee);
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22913` → after: `L22913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22913) · [Before (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22913)

```diff
-             DO = OO(HO.l.PositionKind, this.positions),
+             Pe = ee(ye.o.PositionKind, this.positions),
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22918` → after: `L22918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22918) · [Before (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22918)

```diff
-           this.normals && MO(HO.l.NormalKind, this.normals), this.tangents && MO(HO.l.TangentKind, this.tangents), this.uvs && MO(HO.l.UVKind, this.uvs), this.uvs2 && MO(HO.l.UV2Kind, this.uvs2), this.uvs3 && MO(HO.l.UV3Kind, this.uvs3), this.uvs4 && MO(HO.l.UV4Kind, this.uvs4),  … [truncated]
+           this.normals && Ne(ye.o.NormalKind, this.normals), this.tangents && Ne(ye.o.TangentKind, this.tangents), this.uvs && Ne(ye.o.UVKind, this.uvs), this.uvs2 && Ne(ye.o.UV2Kind, this.uvs2), this.uvs3 && Ne(ye.o.UV3Kind, this.uvs3), this.uvs4 && Ne(ye.o.UV4Kind, this.uvs4),  … [truncated]
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22949` → after: `L22949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22949) · [Before (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22949)

```diff
-           if (DO.isVerticesDataPresent(HO.l.PositionKind) && (SO.positions = DO.getVerticesData(HO.l.PositionKind, MO, TO)), DO.isVerticesDataPresent(HO.l.NormalKind) && (SO.normals = DO.getVerticesData(HO.l.NormalKind, MO, TO)), DO.isVerticesDataPresent(HO.l.TangentKind) && (SO. … [truncated]
+           if (Pe.isVerticesDataPresent(ye.o.PositionKind) && (qe.positions = Pe.getVerticesData(ye.o.PositionKind, Ne, Me)), Pe.isVerticesDataPresent(ye.o.NormalKind) && (qe.normals = Pe.getVerticesData(ye.o.NormalKind, Ne, Me)), Pe.isVerticesDataPresent(ye.o.TangentKind) && (qe. … [truncated]
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22951-L22952` → after: `L22951-L22952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22951-L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22951-L22952) · [Before (L22951-L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22951-L22952)

```diff
-               IO = OO.getVertexBuffer(HO.l.ColorKind),
-               uO = OO.getVerticesData(HO.l.ColorKind, MO, TO);
+               Ye = ee.getVertexBuffer(ye.o.ColorKind),
+               te = ee.getVerticesData(ye.o.ColorKind, Ne, Me);
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22958` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22958) · [Before (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22958)

```diff
-               if (4 !== IO.getSize()) throw new Error(`Unexpected number of color components: ${IO.getSize()}`);
+               if (4 !== Ye.getSize()) throw new Error(`Unexpected number of color components: ${Ye.getSize()}`);
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22962` → after: `L22962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22962) · [Before (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22962)

```diff
-           return DO.isVerticesDataPresent(HO.l.MatricesIndicesKind) && (SO.matricesIndices = DO.getVerticesData(HO.l.MatricesIndicesKind, MO, TO)), DO.isVerticesDataPresent(HO.l.MatricesWeightsKind) && (SO.matricesWeights = DO.getVerticesData(HO.l.MatricesWeightsKind, MO, TO)), D … [truncated]
+           return Pe.isVerticesDataPresent(ye.o.MatricesIndicesKind) && (qe.matricesIndices = Pe.getVerticesData(ye.o.MatricesIndicesKind, Ne, Me)), Pe.isVerticesDataPresent(ye.o.MatricesWeightsKind) && (qe.matricesWeights = Pe.getVerticesData(ye.o.MatricesWeightsKind, Ne, Me)), P … [truncated]
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22965` → after: `L22965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22965) · [Before (L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22965)

```diff
-           throw (0, IO.j)("ribbonBuilder")
+           throw (0, Ye.m)("ribbonBuilder")
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22968` → after: `L22968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22968) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22968)

```diff
-           throw (0, IO.j)("boxBuilder")
+           throw (0, Ye.m)("boxBuilder")
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22971` → after: `L22971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22971) · [Before (L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22971)

```diff
-           throw (0, IO.j)("tiledBoxBuilder")
+           throw (0, Ye.m)("tiledBoxBuilder")
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22974` → after: `L22974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22974) · [Before (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22974)

```diff
-           throw (0, IO.j)("tiledPlaneBuilder")
+           throw (0, Ye.m)("tiledPlaneBuilder")
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22977` → after: `L22977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22977) · [Before (L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22977)

```diff
-           throw (0, IO.j)("sphereBuilder")
+           throw (0, Ye.m)("sphereBuilder")
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22980` → after: `L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22980) · [Before (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22980)

```diff
-           throw (0, IO.j)("cylinderBuilder")
+           throw (0, Ye.m)("cylinderBuilder")
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22983` → after: `L22983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22983) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22983)

```diff
-           throw (0, IO.j)("torusBuilder")
+           throw (0, Ye.m)("torusBuilder")
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22986` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22986) · [Before (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22986)

```diff
-           throw (0, IO.j)("linesBuilder")
+           throw (0, Ye.m)("linesBuilder")
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22989` → after: `L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22989) · [Before (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22989)

```diff
-           throw (0, IO.j)("linesBuilder")
+           throw (0, Ye.m)("linesBuilder")
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22992` → after: `L22992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22992) · [Before (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22992)

```diff
-           throw (0, IO.j)("groundBuilder")
+           throw (0, Ye.m)("groundBuilder")
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22995` → after: `L22995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22995) · [Before (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22995)

```diff
-           throw (0, IO.j)("groundBuilder")
+           throw (0, Ye.m)("groundBuilder")
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L22998` → after: `L22998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR22998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L22998) · [Before (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L22998)

```diff
-           throw (0, IO.j)("groundBuilder")
+           throw (0, Ye.m)("groundBuilder")
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23001` → after: `L23001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23001) · [Before (L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23001)

```diff
-           throw (0, IO.j)("planeBuilder")
+           throw (0, Ye.m)("planeBuilder")
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23004` → after: `L23004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23004) · [Before (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23004)

```diff
-           throw (0, IO.j)("discBuilder")
+           throw (0, Ye.m)("discBuilder")
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23007` → after: `L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23007) · [Before (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23007)

```diff
-           throw (0, IO.j)("polygonBuilder")
+           throw (0, Ye.m)("polygonBuilder")
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23010` → after: `L23010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23010) · [Before (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23010)

```diff
-           throw (0, IO.j)("icoSphereBuilder")
+           throw (0, Ye.m)("icoSphereBuilder")
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23013` → after: `L23013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23013) · [Before (L23013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23013)

```diff
-           throw (0, IO.j)("polyhedronBuilder")
+           throw (0, Ye.m)("polyhedronBuilder")
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23016-L23017` → after: `L23016-L23017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23016-L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23016-L23017) · [Before (L23016-L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23016-L23017)

```diff
-           arguments.length > 0 && void 0 !== arguments[0] || SO.p.Up();
-           throw (0, IO.j)("capsuleBuilder")
+           arguments.length > 0 && void 0 !== arguments[0] || qe.q.Up();
+           throw (0, Ye.m)("capsuleBuilder")
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23020` → after: `L23020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23020) · [Before (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23020)

```diff
-           throw (0, IO.j)("torusKnotBuilder")
+           throw (0, Ye.m)("torusKnotBuilder")
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23030` → after: `L23030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23030) · [Before (L23030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23030)

```diff
-           TO && (AO = !!TO.facetNormals, RO = !!TO.facetPositions, jO = !!TO.facetPartitioning, yO = !0 === TO.useRightHandedSystem ? -1 : 1, iO = TO.ratio || 0, eO = !!TO.depthSort, YO = TO.distanceTo, eO && void 0 === YO && (YO = SO.p.Zero()));
+           Me && (Ke = !!Me.facetNormals, ze = !!Me.facetPositions, We = !!Me.facetPartitioning, De = !0 === Me.useRightHandedSystem ? -1 : 1, Je = Me.ratio || 0, ke = !!Me.depthSort, ve = Me.distanceTo, ke && void 0 === ve && (ve = qe.q.Zero()));
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23059` → after: `L23059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23059) · [Before (L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23059)

```diff
-               OO.ind = 3 * HO, OO.sqDistance = SO.p.DistanceSquared(TO.facetPositions[HO], YO)
+               ee.ind = 3 * ye, ee.sqDistance = qe.q.DistanceSquared(Me.facetPositions[ye], ve)
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23088` → after: `L23088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23088) · [Before (L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23088)

```diff
-               for (uO = uO || new SO.q(0, 0, 1, 1), kO = kO || new SO.q(0, 0, 1, 1), EO = 0, LO = 0; LO < zO / 2; LO++) IO[EO] = uO.x + (uO.z - uO.x) * IO[EO], IO[EO + 1] = uO.y + (uO.w - uO.y) * IO[EO + 1], IO[EO + zO] = kO.x + (kO.z - kO.x) * IO[EO + zO], IO[EO + zO + 1] = kO.y … [truncated]
+               for (te = te || new qe.r(0, 0, 1, 1), le = le || new qe.r(0, 0, 1, 1), me = 0, xe = 0; xe < Le / 2; xe++) Ye[me] = te.x + (te.z - te.x) * Ye[me], Ye[me + 1] = te.y + (te.w - te.y) * Ye[me + 1], Ye[me + Le] = le.x + (le.z - le.x) * Ye[me + Le], Ye[me + Le + 1] = le.y … [truncated]
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23096` → after: `L23096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23096) · [Before (L23096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23096)

```diff
-           TO && MO.set(TO, HO.l.PositionKind);
+           Me && Ne.set(Me, ye.o.PositionKind);
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23098` → after: `L23098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23098) · [Before (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23098)

```diff
-           SO && MO.set(SO, HO.l.NormalKind);
+           qe && Ne.set(qe, ye.o.NormalKind);
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23100` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23100) · [Before (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23100)

```diff
-           IO && MO.set(IO, HO.l.TangentKind);
+           Ye && Ne.set(Ye, ye.o.TangentKind);
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23102` → after: `L23102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23102) · [Before (L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23102)

```diff
-           kO && MO.set(kO, HO.l.UVKind);
+           le && Ne.set(le, ye.o.UVKind);
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23104` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23104) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23104)

```diff
-           aO && MO.set(aO, HO.l.UV2Kind);
+           se && Ne.set(se, ye.o.UV2Kind);
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23106` → after: `L23106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23106) · [Before (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23106)

```diff
-           QO && MO.set(QO, HO.l.UV3Kind);
+           Qe && Ne.set(Qe, ye.o.UV3Kind);
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23108` → after: `L23108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23108) · [Before (L23108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23108)

```diff
-           LO && MO.set(LO, HO.l.UV4Kind);
+           xe && Ne.set(xe, ye.o.UV4Kind);
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23110` → after: `L23110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23110) · [Before (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23110)

```diff
-           gO && MO.set(gO, HO.l.UV5Kind);
+           Re && Ne.set(Re, ye.o.UV5Kind);
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23112` → after: `L23112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23112) · [Before (L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23112)

```diff
-           EO && MO.set(EO, HO.l.UV6Kind);
+           me && Ne.set(me, ye.o.UV6Kind);
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23114` → after: `L23114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23114) · [Before (L23114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23114)

```diff
-           PO && (MO.set(uO.e.CheckColors4(PO, TO.length / 3), HO.l.ColorKind), void 0 !== DO.hasVertexAlpha && (MO.hasVertexAlpha = DO.hasVertexAlpha));
+           he && (Ne.set(te.f.CheckColors4(he, Me.length / 3), ye.o.ColorKind), void 0 !== Pe.hasVertexAlpha && (Ne.hasVertexAlpha = Pe.hasVertexAlpha));
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23116` → after: `L23116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23116) · [Before (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23116)

```diff
-           xO && MO.set(xO, HO.l.MatricesIndicesKind);
+           ue && Ne.set(ue, ye.o.MatricesIndicesKind);
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23118` → after: `L23118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23118) · [Before (L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23118)

```diff
-           XO && MO.set(XO, HO.l.MatricesWeightsKind);
+           He && Ne.set(He, ye.o.MatricesWeightsKind);
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23137` → after: `L23137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23137) · [Before (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23137)

```diff
-         DO = [aO.e.filter((function() {
+         Pe = [se.d.filter((function() {
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23139` → after: `L23139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23139) · [Before (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23139)

```diff
-         }))], MO = [aO.e.filter((function() {
+         }))], Ne = [se.d.filter((function() {
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23141` → after: `L23141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23141) · [Before (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23141)

```diff
-         }))], EO = [aO.e.filter((function() {
+         }))], me = [se.d.filter((function() {
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23143` → after: `L23143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23143) · [Before (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23143)

```diff
-         }))], PO = [aO.e.filter((function() {
+         }))], he = [se.d.filter((function() {
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23191` → after: `L23191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23191) · [Before (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23191)

```diff
-       })(), OO.FRONTSIDE = ((0, TO.m)(OO, xO), 0), OO.BACKSIDE = 1, OO.DOUBLESIDE = 2, OO.DEFAULTSIDE = 0, OO._UniqueIdGenerator = 0, OO
+       })(), ee.FRONTSIDE = ((0, Me.l)(ee, ue), 0), ee.BACKSIDE = 1, ee.DOUBLESIDE = 2, ee.DEFAULTSIDE = 0, ee._UniqueIdGenerator = 0, ee
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23194` → after: `L23194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23194) · [Before (L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23194)

```diff
-   43539: (OO, DO, MO) => {
+   43435: (ee, Pe, Ne) => {
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23196` → after: `L23196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23196) · [Before (L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23196)

```diff
-       e: () => QO
+       c: () => Qe
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23198-L23203` → after: `L23198-L23203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23198-L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23198-L23203) · [Before (L23198-L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23198-L23203)

```diff
-     var TO, SO = MO(43360),
-       HO = MO(43547),
-       IO = MO(43553),
-       uO = MO(43560),
-       kO = MO(43566),
-       aO = MO(43074);
+     var Me, qe = Ne(43286),
+       ye = Ne(43440),
+       Ye = Ne(43446),
+       te = Ne(43457),
+       le = Ne(43461),
+       se = Ne(43e3);
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23216` → after: `L23216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23216) · [Before (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23216)

```diff
-         return !MO && DO && (this._drawWrappers[OO] = MO = new kO.b(this._mesh.iG().Dp())), MO
+         return !Ne && Pe && (this._drawWrappers[ee] = Ne = new le.b(this._mesh.W4().IH())), Ne
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23255` → after: `L23255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23255) · [Before (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23255)

```diff
-         this.materialIndex = OO, this.verticesStart = DO, this.verticesCount = MO, this.indexStart = TO, this.indexCount = SO, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+         this.materialIndex = ee, this.verticesStart = Pe, this.verticesCount = Ne, this.indexStart = Me, this.indexCount = qe, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23261` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23261) · [Before (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23261)

```diff
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.YG() : this._boundingInfo
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.o4() : this._boundingInfo
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23279` → after: `L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23279) · [Before (L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23279)

```diff
-       WMO() {
+       YMe() {
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23282` → after: `L23282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23282) · [Before (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23282)

```diff
-         if (!DO) return OO && this._mesh.iG()._hasDefaultMaterial ? this._mesh.iG().defaultMaterial : null;
+         if (!Pe) return ee && this._mesh.W4()._hasDefaultMaterial ? this._mesh.W4().defaultMaterial : null;
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23295-L23296` → after: `L23295-L23296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23295-L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23295-L23296) · [Before (L23295-L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23295-L23296)

```diff
-         if (OO || (OO = this._renderingMesh.getVerticesData(SO.l.PositionKind)), !OO) return this._boundingInfo = this._mesh.YG(), this;
-         const DO = this._renderingMesh.lTO();
+         if (ee || (ee = this._renderingMesh.getVerticesData(qe.o.PositionKind)), !ee) return this._boundingInfo = this._mesh.o4(), this;
+         const Pe = this._renderingMesh.tqe();
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23299` → after: `L23299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23299) · [Before (L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23299)

```diff
-           const OO = this._renderingMesh.YG();
+           const ee = this._renderingMesh.o4();
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23308` → after: `L23308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23308) · [Before (L23308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23308)

```diff
-         return this.YG()._checkCollision(OO)
+         return this.o4()._checkCollision(ee)
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23311-L23312` → after: `L23311-L23312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23311-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23311-L23312) · [Before (L23311-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23311-L23312)

```diff
-         let DO = this.YG();
-         return DO || (this.refreshBoundingInfo(), DO = this.YG()), DO && DO.update(OO), this
+         let Pe = this.o4();
+         return Pe || (this.refreshBoundingInfo(), Pe = this.o4()), Pe && Pe.update(ee), this
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23315` → after: `L23315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23315) · [Before (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23315)

```diff
-         const DO = this.YG();
+         const Pe = this.o4();
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23319` → after: `L23319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23319) · [Before (L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23319)

```diff
-         const DO = this.YG();
+         const Pe = this.o4();
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23339` → after: `L23339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23339) · [Before (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23339)

```diff
-         const DO = this.YG();
+         const Pe = this.o4();
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23343` → after: `L23343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23343) · [Before (L23343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23343)

```diff
-         const HO = this.WMO();
+         const ye = this.YMe();
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23364` → after: `L23364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23364) · [Before (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23364)

```diff
-           if (!(QO < 0) && ((SO || !IO || QO < IO.distance) && (IO = new HO.d(null, null, QO), IO.faceId = uO / 2, SO))) break
+           if (!(Qe < 0) && ((qe || !Ye || Qe < Ye.distance) && (Ye = new ye.b(null, null, Qe), Ye.faceId = te / 2, qe))) break
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23374` → after: `L23374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23374) · [Before (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23374)

```diff
-           if (!(aO < 0) && ((SO || !IO || aO < IO.distance) && (IO = new HO.d(null, null, aO), IO.faceId = uO / 2, SO))) break
+           if (!(se < 0) && ((qe || !Ye || se < Ye.distance) && (Ye = new ye.b(null, null, se), Ye.faceId = te / 2, qe))) break
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23424` → after: `L23424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23424) · [Before (L23424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23424)

```diff
-           const OO = this.YG();
+           const ee = this.o4();
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23432-L23434` → after: `L23432-L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23432-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23432-L23434) · [Before (L23432-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23432-L23434)

```diff
-         this._linesIndexBuffer && (this._mesh.iG().Dp()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const DO = this._mesh.IU.indexOf(this);
-         this._mesh.IU.splice(DO, 1), this.resetDrawCache(void 0, OO)
+         this._linesIndexBuffer && (this._mesh.W4().IH()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const Pe = this._mesh.FW.indexOf(this);
+         this._mesh.FW.splice(Pe, 1), this.resetDrawCache(void 0, ee)
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23443` → after: `L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23443) · [Before (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23443)

```diff
-         const kO = (SO || TO).lTO();
+         const le = (qe || Me).tqe();
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23450` → after: `L23450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23450) · [Before (L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23450)

```diff
-     }(TO = QO.prototype).projectToRef ?? (TO.projectToRef = (0, aO.h)("SubMesh", "projectToRef"))
+     }(Me = Qe.prototype).projectToRef ?? (Me.projectToRef = (0, se.k)("SubMesh", "projectToRef"))
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23452-L23457` → after: `L23452-L23457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23452-L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23452-L23457) · [Before (L23452-L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23452-L23457)

```diff
-   43692: (OO, DO, MO) => {
-     var TO = MO(43183),
-       SO = MO(43048),
-       HO = MO(43553),
-       IO = MO(43635),
-       uO = MO(43360);
+   43577: (ee, Pe, Ne) => {
+     var Me = Ne(43110),
+       qe = Ne(42956),
+       ye = Ne(43446),
+       Ye = Ne(43531),
+       te = Ne(43286);
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23466` → after: `L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23466) · [Before (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23466)

```diff
-       MO.Qv(Number.POSITIVE_INFINITY), TO.Qv(Number.NEGATIVE_INFINITY);
+       Ne.pC(Number.POSITIVE_INFINITY), Me.pC(Number.NEGATIVE_INFINITY);
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23480-L23481` → after: `L23480-L23481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23480-L23481) · [Before (L23480-L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23480-L23481)

```diff
-       const IO = TO.i.rK[7],
-         uO = TO.i.rK[8];
+       const Ye = Me.k.Cz[7],
+         te = Me.k.Cz[8];
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23484` → after: `L23484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23484) · [Before (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23484)

```diff
-           for (let QO = 0; QO < 2; ++QO) IO.set(kO ? DO.x : OO.x, aO ? DO.y : OO.y, QO ? DO.z : OO.z), TO.p.TransformCoordinatesToRef(IO, MO, uO), SO.minimizeInPlace(uO), HO.maximizeInPlace(uO)
+           for (let Qe = 0; Qe < 2; ++Qe) Ye.set(le ? Pe.x : ee.x, se ? Pe.y : ee.y, Qe ? Pe.z : ee.z), Me.q.TransformCoordinatesToRef(Ye, Ne, te), qe.minimizeInPlace(te), ye.maximizeInPlace(te)
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23488-L23489` → after: `L23488-L23489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23488-L23489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23488-L23489) · [Before (L23488-L23489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23488-L23489)

```diff
-       const IO = TO.i.rK[7];
-       for (let uO = 0; uO < 3 * DO; uO += 3) TO.p.TransformCoordinatesFromFloatsToRef(OO[uO], OO[uO + 1], OO[uO + 2], MO, IO), SO.minimizeInPlace(IO), HO.maximizeInPlace(IO)
+       const Ye = Me.k.Cz[7];
+       for (let te = 0; te < 3 * Pe; te += 3) Me.q.TransformCoordinatesFromFloatsToRef(ee[te], ee[te + 1], ee[te + 2], Ne, Ye), qe.minimizeInPlace(Ye), ye.maximizeInPlace(Ye)
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23494` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23494) · [Before (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23494)

```diff
-       if (!this.iG().Dp().getCaps().instancedArrays) return SO.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
+       if (!this.W4().IH().getCaps().instancedArrays) return qe.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23503` → after: `L23503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23503) · [Before (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23503)

```diff
-       return this.thinInstanceAdd(TO.d.IdentityReadOnly, OO)
+       return this.thinInstanceAdd(Me.c.IdentityReadOnly, ee)
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23505` → after: `L23505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23505) · [Before (L23505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23505)

```diff
-       OO === uO.l.ColorKind && (OO = uO.l.ColorInstanceKind), this.removeVerticesData(OO), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[OO] = DO, this._userThinInstanceBuffersStorage.sizes[OO] = DO * Math.max(32, this._thinInstanceDataSt … [truncated]
+       ee === te.o.ColorKind && (ee = te.o.ColorInstanceKind), this.removeVerticesData(ee), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ee] = Pe, this._userThinInstanceBuffersStorage.sizes[ee] = Pe * Math.max(32, this._thinInstanceDataSt … [truncated]
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23510` → after: `L23510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23510) · [Before (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23510)

```diff
-       return DO.copyToArray(TO, 16 * OO), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[OO] = DO), MO && (this.nTO("matrix"), this.YMO || this.thinInstanceRefreshBoundingInfo(!1)), !0
+       return Pe.copyToArray(Me, 16 * ee), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ee] = Pe), Ne && (this.Fqe("matrix"), this.yMe || this.thinInstanceRefreshBoundingInfo(!1)), !0
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23513-L23514` → after: `L23513-L23514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23513-L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23513-L23514) · [Before (L23513-L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23513-L23514)

```diff
-       return OO === uO.l.ColorKind && (OO = uO.l.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[OO] || DO >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(OO, 0), this._userThinInsta … [truncated]
-     }, Object.defineProperty(IO.d.prototype, "OSO", {
+       return ee === te.o.ColorKind && (ee = te.o.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ee] || Pe >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ee, 0), this._userThinInsta … [truncated]
+     }, Object.defineProperty(Ye.d.prototype, "Sqe", {
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23526` → after: `L23526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23526) · [Before (L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23526)

```diff
-       const TO = new uO.e(this.Dp(), DO, !MO, 16, !1, !0);
+       const Me = new te.d(this.IH(), Pe, !Ne, 16, !1, !0);
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23529` → after: `L23529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23529) · [Before (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23529)

```diff
-     }, IO.d.prototype.kN = function(OO, DO) {
+     }, Ye.d.prototype.IU = function(ee, Pe) {
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23532` → after: `L23532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23532) · [Before (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23532)

```diff
-       if (MO = MO || 16, "matrix" === OO) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = DO ? DO.length : 32 * MO, this._thinInstanceDataStorage.matrixData = DO, this._thin … [truncated]
+       if (Ne = Ne || 16, "matrix" === ee) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Pe ? Pe.length : 32 * Ne, this._thinInstanceDataStorage.matrixData = Pe, this._thin … [truncated]
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23536` → after: `L23536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23536) · [Before (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23536)

```diff
-         const TO = new uO.e(this.Dp(), DO, !0, 16, !1, !0);
+         const Me = new te.d(this.IH(), Pe, !0, 16, !1, !0);
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23539-L23541` → after: `L23539-L23541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23539-L23541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23539-L23541) · [Before (L23539-L23541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23539-L23541)

```diff
-       } else OO === uO.l.ColorKind && (OO = uO.l.ColorInstanceKind), null === DO ? this._userThinInstanceBuffersStorage?.data[OO] && (this.removeVerticesData(OO), delete this._userThinInstanceBuffersStorage.data[OO], delete this._userThinInstanceBuffersStorage.strides[OO], delete … [truncated]
-     }, IO.d.prototype.nTO = function(OO) {
-       "matrix" === OO ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(OO), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
+       } else ee === te.o.ColorKind && (ee = te.o.ColorInstanceKind), null === Pe ? this._userThinInstanceBuffersStorage?.data[ee] && (this.removeVerticesData(ee), delete this._userThinInstanceBuffersStorage.data[ee], delete this._userThinInstanceBuffersStorage.strides[ee], delete … [truncated]
+     }, Ye.d.prototype.Fqe = function(ee) {
+       "matrix" === ee ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23544` → after: `L23544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23544) · [Before (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23544)

```diff
-       else if (OO === uO.l.ColorKind && (OO = uO.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[OO]) {
+       else if (ee === te.o.ColorKind && (ee = te.o.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ee]) {
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23556` → after: `L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23556) · [Before (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23556)

```diff
-         for (let DO = 0; DO < this._thinInstanceDataStorage.instancesCount; ++DO) this._thinInstanceDataStorage.worldMatrices[DO] = TO.d.FromArray(OO, 16 * DO)
+         for (let Pe = 0; Pe < this._thinInstanceDataStorage.instancesCount; ++Pe) this._thinInstanceDataStorage.worldMatrices[Pe] = Me.c.FromArray(ee, 16 * Pe)
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23575-L23582` → after: `L23575-L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23575-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23575-L23582) · [Before (L23575-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23575-L23582)

```diff
-               XO = TO.i.Vector4[0],
-               pO = TO.i.rK[1],
-               wO = TO.i.rK[2],
-               CO = TO.i.rK[3],
-               ZO = TO.i.rK[4],
-               KO = TO.i.rK[5],
-               UO = TO.i.rK[6],
-               sO = TO.i.Matrix[2],
+               He = Me.k.Vector4[0],
+               Xe = Me.k.Cz[1],
+               de = Me.k.Cz[2],
+               Ve = Me.k.Cz[3],
+               Fe = Me.k.Cz[4],
+               Se = Me.k.Cz[5],
+               Ze = Me.k.Cz[6],
+               je = Me.k.Matrix[2],
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23585` → after: `L23585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23585) · [Before (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23585)

```diff
-             pO.Qv(Number.POSITIVE_INFINITY), wO.Qv(Number.NEGATIVE_INFINITY), CO.Qv(Number.POSITIVE_INFINITY), ZO.Qv(Number.NEGATIVE_INFINITY);
+             Xe.pC(Number.POSITIVE_INFINITY), de.pC(Number.NEGATIVE_INFINITY), Ve.pC(Number.POSITIVE_INFINITY), Fe.pC(Number.NEGATIVE_INFINITY);
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23595` → after: `L23595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23595) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23595)

```diff
-               }, null, uO.l.PositionKind);
+               }, null, te.o.PositionKind);
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23597` → after: `L23597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23597) · [Before (L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23597)

```diff
-               QO(SO, RO, KO, UO), LO(KO, UO, AO), pO.minimizeInPlace(KO), wO.maximizeInPlace(UO), TO.d.FromArrayToRef(PO, 16 * HO, sO), AO ? gO(KO, UO, sO, CO, ZO) : zO(SO, RO, sO, CO, ZO)
+               Qe(qe, ze, Se, Ze), xe(Se, Ze, Ke), Xe.minimizeInPlace(Se), de.maximizeInPlace(Ze), Me.c.FromArrayToRef(he, 16 * ye, je), Ke ? Re(Se, Ze, je, Ve, Fe) : Le(qe, ze, je, Ve, Fe)
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23599` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23599) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23599)

```diff
-             return !(!isFinite(pO.x) || !isFinite(CO.x)) && (OO.YG().reConstruct(CO, ZO), OO.rawBoundingInfo = new HO.b(pO, wO), function(OO, DO) {
+             return !(!isFinite(Xe.x) || !isFinite(Ve.x)) && (ee.o4().reConstruct(Ve, Fe), ee.rawBoundingInfo = new ye.b(Xe, de), function(ee, Pe) {
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23610` → after: `L23610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23610) · [Before (L23610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23610)

```diff
-         const OO = this.YG();
+         const ee = this.o4();
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23613` → after: `L23613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23613) · [Before (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23613)

```diff
-       const EO = this.YG(),
+       const me = this.o4(),
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23617` → after: `L23617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23617) · [Before (L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23617)

```diff
-       TO.i.rK[0].Qv(Number.POSITIVE_INFINITY), TO.i.rK[1].Qv(Number.NEGATIVE_INFINITY);
+       Me.k.Cz[0].pC(Number.POSITIVE_INFINITY), Me.k.Cz[1].pC(Number.NEGATIVE_INFINITY);
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23619-L23620` → after: `L23619-L23620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23619-L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23619-L23620) · [Before (L23619-L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23619-L23620)

```diff
-         TO.d.FromArrayToRef(PO, 16 * HO, TO.i.Matrix[0]);
-         for (let OO = 0; OO < IO.length; ++OO) TO.p.TransformCoordinatesToRef(IO[OO], TO.i.Matrix[0], TO.i.rK[2]), TO.i.rK[0].minimizeInPlace(TO.i.rK[2]), TO.i.rK[1].maximizeInPlace(TO.i.rK[2])
+         Me.c.FromArrayToRef(he, 16 * ye, Me.k.Matrix[0]);
+         for (let ee = 0; ee < Ye.length; ++ee) Me.q.TransformCoordinatesToRef(Ye[ee], Me.k.Matrix[0], Me.k.Cz[2]), Me.k.Cz[0].minimizeInPlace(Me.k.Cz[2]), Me.k.Cz[1].maximizeInPlace(Me.k.Cz[2])
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23622` → after: `L23622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23622) · [Before (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23622)

```diff
-       EO.reConstruct(TO.i.rK[0], TO.i.rK[1]), this._updateBoundingInfo()
+       me.reConstruct(Me.k.Cz[0], Me.k.Cz[1]), this._updateBoundingInfo()
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23625` → after: `L23625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23625) · [Before (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23625)

```diff
-       "matrix" === OO ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, DO)) : "previousMatrix" === OO ? this._scene.needsPreviousWorldMatr … [truncated]
+       "matrix" === ee ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Pe)) : "previousMatrix" === ee ? this._scene.needsPreviousWorldMatr … [truncated]
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23628` → after: `L23628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23628) · [Before (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23628)

```diff
-       OO === uO.l.ColorKind && (OO = uO.l.ColorInstanceKind);
+       ee === te.o.ColorKind && (ee = te.o.ColorInstanceKind);
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23642` → after: `L23642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23642) · [Before (L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23642)

```diff
-         MO ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", HO, !1), this._thinInstanceDataStorage.matrixData = HO, this._thinInstanceDataStorage.matrixBufferSize = kO, this._scene … [truncated]
+         Ne ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", ye, !1), this._thinInstanceDataStorage.matrixData = ye, this._thinInstanceDataStorage.matrixBufferSize = le, this._scene … [truncated]
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23655` → after: `L23655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23655) · [Before (L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23655)

```diff
-   43675: (OO, DO, MO) => {
+   43567: (ee, Pe, Ne) => {
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23657-L23658` → after: `L23657-L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23657-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23657-L23658) · [Before (L23657-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23657-L23658)

```diff
-       e: () => pO,
-       g: () => PO
+       b: () => Xe,
+       f: () => he
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23660-L23667` → after: `L23660-L23667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23660-L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23660-L23667) · [Before (L23660-L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23660-L23667)

```diff
-     var TO, SO, HO, IO, uO = MO(43223),
-       kO = MO(43227),
-       aO = MO(43247),
-       QO = MO(43027),
-       LO = MO(43183),
-       gO = MO(43467),
-       zO = MO(43214),
-       EO = MO(43074);
+     var Me, qe, ye, Ye, te = Ne(43148),
+       le = Ne(43155),
+       se = Ne(43177),
+       Qe = Ne(42938),
+       xe = Ne(43110),
+       Re = Ne(43372),
+       Le = Ne(43137),
+       me = Ne(43e3);
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23670` → after: `L23670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23670) · [Before (L23670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23670)

```diff
-       let DO, MO, TO, SO, HO, IO, zO, EO, PO, xO = gO.d,
+       let Pe, Ne, Me, qe, ye, Ye, Le, me, he, ue = Re.b,
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23704` → after: `L23704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23704) · [Before (L23704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23704)

```diff
-           super(DO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new LO.p(0, 0, 1), this._up = new LO.p(0, 1, 0), this._right = new LO.p(1, 0, 0), this._position = (0, uO.m)(this, XO, LO.p.Zero()), this._rotation = ((0, uO.m)(this, p … [truncated]
+           super(Pe, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new xe.q(0, 0, 1), this._up = new xe.q(0, 1, 0), this._right = new xe.q(1, 0, 0), this._position = (0, te.l)(this, He, xe.q.Zero()), this._rotation = ((0, te.l)(this, X … [truncated]
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23737` → after: `L23737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23737) · [Before (L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23737)

```diff
-           this._rotationQuaternion = OO, OO && this._rotation.Qv(0), this._markAsDirtyInternal()
+           this._rotationQuaternion = ee, ee && this._rotation.pC(0), this._markAsDirtyInternal()
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23743` → after: `L23743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23743) · [Before (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23743)

```diff
-           return LO.p.TransformNormalFromFloatsToRef(0, 0, this.iG().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+           return xe.q.TransformNormalFromFloatsToRef(0, 0, this.W4().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23746` → after: `L23746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23746) · [Before (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23746)

```diff
-           return LO.p.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
+           return xe.q.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23749` → after: `L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23749) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23749)

```diff
-           return LO.p.TransformNormalFromFloatsToRef(this.iG().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
+           return xe.q.TransformNormalFromFloatsToRef(this.W4().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23752` → after: `L23752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23752) · [Before (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23752)

```diff
-           return this._poseMatrix ? (this._poseMatrix.lF(OO), this) : (this._poseMatrix = OO.clone(), this)
+           return this._poseMatrix ? (this._poseMatrix.hC(ee), this) : (this._poseMatrix = ee.clone(), this)
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23755` → after: `L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23755) · [Before (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23755)

```diff
-           return this._poseMatrix || (this._poseMatrix = LO.d.Identity()), this._poseMatrix
+           return this._poseMatrix || (this._poseMatrix = xe.c.Identity()), this._poseMatrix
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23780` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23780) · [Before (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23780)

```diff
-           return this._pivotMatrix.lF(OO), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = DO, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrix … [truncated]
+           return this._pivotMatrix.hC(ee), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Pe, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrix … [truncated]
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23794` → after: `L23794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23794) · [Before (L23794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23794)

```diff
-         cTO() {
+         xqe() {
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23796` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23796) · [Before (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23796)

```diff
-           return OO ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.Qv(0), this._rotationQuaternion = this._rotationQuaternion || LO.g.Identity(), OO.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0 … [truncated]
+           return ee ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.pC(0), this._rotationQuaternion = this._rotationQuaternion || xe.g.Identity(), ee.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0 … [truncated]
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23801` → after: `L23801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23801) · [Before (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23801)

```diff
-         get mTO() {
+         get mqe() {
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23815-L23816` → after: `L23815-L23816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23815-L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23815-L23816) · [Before (L23815-L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23815-L23816)

```diff
-             const OO = LO.i.Matrix[0];
-             this.parent.getWorldMatrix().invertToRef(OO), LO.p.TransformCoordinatesFromFloatsToRef(DO, MO, TO, OO, this.position)
+             const ee = xe.k.Matrix[0];
+             this.parent.getWorldMatrix().invertToRef(ee), xe.q.TransformCoordinatesFromFloatsToRef(Pe, Ne, Me, ee, this.position)
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23818` → after: `L23818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23818) · [Before (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23818)

```diff
-           return this._absolutePosition.lF(OO), this
+           return this._absolutePosition.hC(ee), this
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23821` → after: `L23821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23821) · [Before (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23821)

```diff
-           return this.computeWorldMatrix(), this.position = LO.p.TransformNormal(OO, this._localMatrix), this
+           return this.computeWorldMatrix(), this.position = xe.q.TransformNormal(ee, this._localMatrix), this
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23825-L23826` → after: `L23825-L23826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23825-L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23825-L23826) · [Before (L23825-L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23825-L23826)

```diff
-           const OO = LO.i.Matrix[0];
-           return this._localMatrix.invertToRef(OO), LO.p.TransformNormal(this.position, OO)
+           const ee = xe.k.Matrix[0];
+           return this._localMatrix.invertToRef(ee), xe.q.TransformNormal(this.position, ee)
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23829` → after: `L23829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23829) · [Before (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23829)

```diff
-           return this.computeWorldMatrix(!0), this.position = LO.p.TransformCoordinates(OO, this._localMatrix), this
+           return this.computeWorldMatrix(!0), this.position = xe.q.TransformCoordinates(ee, this._localMatrix), this
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23840` → after: `L23840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23840) · [Before (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23840)

```diff
-               const OO = LO.i.Matrix[0];
+               const ee = xe.k.Matrix[0];
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23842` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23842) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23842)

```diff
-               const DO = LO.i.Matrix[1];
+               const Pe = xe.k.Matrix[1];
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23845` → after: `L23845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23845) · [Before (L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23845)

```diff
-               const OO = LO.i.Quaternion[0];
+               const ee = xe.k.Quaternion[0];
```

#### 1623. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23847` → after: `L23847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23847) · [Before (L23847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23847)

```diff
-               const DO = LO.i.Matrix[0];
+               const Pe = xe.k.Matrix[0];
```

#### 1624. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23849` → after: `L23849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23849) · [Before (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23849)

```diff
-               const MO = LO.i.Matrix[1];
+               const Ne = xe.k.Matrix[1];
```

#### 1625. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23853-L23854` → after: `L23853-L23854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23853-L23854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23853-L23854) · [Before (L23853-L23854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23853-L23854)

```diff
-         fTO(OO) {
-           const DO = LO.p.Zero();
+         yqe(ee) {
+           const Pe = xe.q.Zero();
```

#### 1626. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23858` → after: `L23858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23858) · [Before (L23858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23858)

```diff
-           return LO.p.TransformNormalToRef(OO, this.getWorldMatrix(), DO), this
+           return xe.q.TransformNormalToRef(ee, this.getWorldMatrix(), Pe), this
```

#### 1627. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23871` → after: `L23871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23871) · [Before (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23871)

```diff
-           0 == this.iG().getRenderId() && this.computeWorldMatrix(!0);
+           0 == this.W4().getRenderId() && this.computeWorldMatrix(!0);
```

#### 1628. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23874-L23875` → after: `L23874-L23875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23874-L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23874-L23875) · [Before (L23874-L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23874-L23875)

```diff
-             const DO = LO.i.Matrix[0];
-             MO.invertToRef(DO), OO = LO.p.TransformCoordinates(OO, DO)
+             const Pe = xe.k.Matrix[0];
+             Ne.invertToRef(Pe), ee = xe.q.TransformCoordinates(ee, Pe)
```

#### 1629. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23877` → after: `L23877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23877) · [Before (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23877)

```diff
-           return this.setPivotMatrix(LO.d.Translation(-OO.x, -OO.y, -OO.z), !0)
+           return this.setPivotMatrix(xe.c.Translation(-ee.x, -ee.y, -ee.z), !0)
```

#### 1630. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23880` → after: `L23880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23880) · [Before (L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23880)

```diff
-           const OO = LO.p.Zero();
+           const ee = xe.q.Zero();
```

#### 1631. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23887` → after: `L23887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23887) · [Before (L23887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23887)

```diff
-           const OO = LO.p.Zero();
+           const ee = xe.q.Zero();
```

#### 1632. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23891` → after: `L23891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23891) · [Before (L23891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23891)

```diff
-           return this.getPivotPointToRef(OO), LO.p.TransformCoordinatesToRef(OO, this.getWorldMatrix(), OO), this
+           return this.getPivotPointToRef(ee), xe.q.TransformCoordinatesToRef(ee, this.getWorldMatrix(), ee), this
```

#### 1633. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23893` → after: `L23893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23893) · [Before (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23893)

```diff
-         iTO(OO) {
+         Nqe(ee) {
```

#### 1634. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23896-L23897` → after: `L23896-L23897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23896-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23896-L23897) · [Before (L23896-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23896-L23897)

```diff
-             for (const DO of this._children) DO.iTO(OO);
-           return super.iTO(OO)
+             for (const Pe of this._children) Pe.Nqe(ee);
+           return super.Nqe(ee)
```

#### 1635. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23903-L23908` → after: `L23903-L23908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23903-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23903-L23908) · [Before (L23903-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23903-L23908)

```diff
-           const SO = LO.i.Quaternion[0],
-             HO = LO.i.rK[0],
-             IO = LO.i.rK[1],
-             uO = LO.i.Matrix[1];
-           LO.d.IdentityToRef(uO);
-           const kO = LO.i.Matrix[0];
+           const qe = xe.k.Quaternion[0],
+             ye = xe.k.Cz[0],
+             Ye = xe.k.Cz[1],
+             te = xe.k.Matrix[1];
+           xe.c.IdentityToRef(te);
+           const le = xe.k.Matrix[0];
```

#### 1636. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23911` → after: `L23911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23911) · [Before (L23911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23911)

```diff
-           return aO || (aO = OO._TmpRotation, LO.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, aO)), LO.d.ComposeToRef(this.yL, aO, this.position, kO), this.parent && kO.multiplyToRef(this.parent.computeWorldMatrix(!0), kO), DO && (DO.computeWo … [truncated]
+           return se || (se = ee._TmpRotation, xe.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, se)), xe.c.ComposeToRef(this.MR, se, this.position, le), this.parent && le.multiplyToRef(this.parent.computeWorldMatrix(!0), le), Pe && (Pe.computeWo … [truncated]
```

#### 1637. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23936` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23936) · [Before (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23936)

```diff
-           if (DO.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.Qv(0)), TO && 0 !== TO) {
+           if (Pe.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.pC(0)), Me && 0 !== Me) {
```

#### 1638. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23939-L23940` → after: `L23939-L23940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23939-L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23939-L23940) · [Before (L23939-L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23939-L23940)

```diff
-                 TO = LO.i.Matrix[0];
-               OO.invertToRef(TO), DO = LO.p.TransformNormal(DO, TO), OO.determinant() < 0 && (MO *= -1)
+                 Me = xe.k.Matrix[0];
+               ee.invertToRef(Me), Pe = xe.q.TransformNormal(Pe, Me), ee.determinant() < 0 && (Ne *= -1)
```

#### 1639. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23947-L23956` → after: `L23947-L23956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23947-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23947-L23956) · [Before (L23947-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23947-L23956)

```diff
-           DO.normalize(), this.rotationQuaternion || (this.rotationQuaternion = LO.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.Qv(0));
-           const TO = LO.i.rK[0],
-             SO = LO.i.rK[1],
-             HO = LO.i.rK[2],
-             IO = LO.i.Quaternion[0],
-             uO = LO.i.Matrix[0],
-             kO = LO.i.Matrix[1],
-             aO = LO.i.Matrix[2],
-             QO = LO.i.Matrix[3];
-           return OO.subtractToRef(this.position, TO), LO.d.TranslationToRef(TO.x, TO.y, TO.z, uO), LO.d.TranslationToRef(-TO.x, -TO.y, -TO.z, kO), LO.d.RotationAxisToRef(DO, MO, aO), kO.multiplyToRef(aO, QO), QO.multiplyToRef(uO, QO), QO.decompose(SO, IO, HO), this.position.addIn … [truncated]
+           Pe.normalize(), this.rotationQuaternion || (this.rotationQuaternion = xe.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.pC(0));
+           const Me = xe.k.Cz[0],
+             qe = xe.k.Cz[1],
+             ye = xe.k.Cz[2],
+             Ye = xe.k.Quaternion[0],
+             te = xe.k.Matrix[0],
+             le = xe.k.Matrix[1],
+             se = xe.k.Matrix[2],
+             Qe = xe.k.Matrix[3];
+           return ee.subtractToRef(this.position, Me), xe.c.TranslationToRef(Me.x, Me.y, Me.z, te), xe.c.TranslationToRef(-Me.x, -Me.y, -Me.z, le), xe.c.RotationAxisToRef(Pe, Ne, se), le.multiplyToRef(se, Qe), Qe.multiplyToRef(te, Qe), Qe.decompose(qe, Ye, ye), this.position.addIn … [truncated]
```

#### 1640. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23969-L23970` → after: `L23969-L23970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23969-L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23969-L23970) · [Before (L23969-L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23969-L23970)

```diff
-           this.rotationQuaternion ? TO = this.rotationQuaternion : (TO = LO.i.Quaternion[1], LO.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, TO));
-           const SO = LO.i.Quaternion[0];
+           this.rotationQuaternion ? Me = this.rotationQuaternion : (Me = xe.k.Quaternion[1], xe.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Me));
+           const qe = xe.k.Quaternion[0];
```

#### 1641. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23983` → after: `L23983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23983) · [Before (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23983)

```diff
-           const TO = this.iG().getRenderId();
+           const Me = this.W4().getRenderId();
```

#### 1642. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23985` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23985) · [Before (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23985)

```diff
-           MO = MO || this.iG().activeCamera, this._updateCache();
+           Ne = Ne || this.W4().activeCamera, this._updateCache();
```

#### 1643. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23993` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23993) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23993)

```diff
-             kO = OO._TmpTranslation, kO.EMO(this._position.x + DO[12], this._position.y + DO[13], this._position.z + DO[14])
+             le = ee._TmpTranslation, le.gNe(this._position.x + Pe[12], this._position.y + Pe[13], this._position.z + Pe[14])
```

#### 1644. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23995` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23995) · [Before (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23995)

```diff
-           if (IO.EMO(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
+           if (Ye.gNe(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
```

#### 1645. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L23997` → after: `L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR23997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L23997) · [Before (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L23997)

```diff
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(LO.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.EMO(0, 0, 0))
+               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(xe.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.gNe(0, 0, 0))
```

#### 1646. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24001-L24005` → after: `L24001-L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24001-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24001-L24005) · [Before (L24001-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24001-L24005)

```diff
-             const OO = LO.i.Matrix[1];
-             LO.d.ScalingToRef(IO.x, IO.y, IO.z, OO);
-             const DO = LO.i.Matrix[0];
-             uO.toRotationMatrix(DO), this._pivotMatrix.multiplyToRef(OO, LO.i.Matrix[4]), LO.i.Matrix[4].multiplyToRef(DO, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else LO.d.ComposeToRef(IO, uO, kO, this._localMatrix);
+             const ee = xe.k.Matrix[1];
+             xe.c.ScalingToRef(Ye.x, Ye.y, Ye.z, ee);
+             const Pe = xe.k.Matrix[0];
+             te.toRotationMatrix(Pe), this._pivotMatrix.multiplyToRef(ee, xe.k.Matrix[4]), xe.k.Matrix[4].multiplyToRef(Pe, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
+           } else xe.c.ComposeToRef(Ye, te, le, this._localMatrix);
```

#### 1647. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24010-L24015` → after: `L24010-L24015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24010-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24010-L24015) · [Before (L24010-L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24010-L24015)

```diff
-                 OO.getSkeleton().prepare(), OO.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), LO.i.Matrix[7])
-               } else LO.i.Matrix[7].lF(HO.getWorldMatrix());
-               const DO = LO.i.rK[5],
-                 MO = LO.i.rK[6],
-                 TO = LO.i.Quaternion[0];
-               LO.i.Matrix[7].decompose(MO, TO, DO), LO.d.ScalingToRef(MO.x, MO.y, MO.z, LO.i.Matrix[7]), LO.i.Matrix[7].setTranslation(DO), OO.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(TO, DO), this._localMatrix.setTranslation(DO)), this._local … [truncated]
+                 ee.getSkeleton().prepare(), ee.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), xe.k.Matrix[7])
+               } else xe.k.Matrix[7].hC(ye.getWorldMatrix());
+               const Pe = xe.k.Cz[5],
+                 Ne = xe.k.Cz[6],
+                 Me = xe.k.Quaternion[0];
+               xe.k.Matrix[7].decompose(Ne, Me, Pe), xe.c.ScalingToRef(Ne.x, Ne.y, Ne.z, xe.k.Matrix[7]), xe.k.Matrix[7].setTranslation(Pe), ee.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Me, Pe), this._localMatrix.setTranslation(Pe)), this._local … [truncated]
```

#### 1648. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24018` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24018) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24018)

```diff
-               OO.getSkeleton().prepare(), this._localMatrix.multiplyToRef(OO.getFinalMatrix(), LO.i.Matrix[6]), LO.i.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
+               ee.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ee.getFinalMatrix(), xe.k.Matrix[6]), xe.k.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
```

#### 1649. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24021` → after: `L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24021) · [Before (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24021)

```diff
-           } else this._worldMatrix.lF(this._localMatrix);
+           } else this._worldMatrix.hC(this._localMatrix);
```

#### 1650. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24024` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24024) · [Before (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24024)

```diff
-               const DO = LO.i.rK[0];
+               const Pe = xe.k.Cz[0];
```

#### 1651. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24027-L24029` → after: `L24027-L24029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24027-L24029) · [Before (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24027-L24029)

```diff
-               this._worldMatrix.invertToRef(LO.i.Matrix[1]);
-               const SO = LO.i.rK[1];
-               LO.p.TransformCoordinatesToRef(TO, LO.i.Matrix[1], SO), SO.normalize();
+               this._worldMatrix.invertToRef(xe.k.Matrix[1]);
+               const qe = xe.k.Cz[1];
+               xe.q.TransformCoordinatesToRef(Me, xe.k.Matrix[1], qe), qe.normalize();
```

#### 1652. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24033-L24037` → after: `L24033-L24037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24033-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24033-L24037) · [Before (L24033-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24033-L24037)

```diff
-               if (LO.g.RotationYawPitchRollToRef(HO, uO, 0, LO.i.Quaternion[0]), (this.billboardMode & OO.BILLBOARDMODE_ALL) !== OO.BILLBOARDMODE_ALL) {
-                 const DO = LO.i.rK[1];
-                 LO.i.Quaternion[0].toEulerAnglesToRef(DO), (this.billboardMode & OO.BILLBOARDMODE_X) !== OO.BILLBOARDMODE_X && (DO.x = 0), (this.billboardMode & OO.BILLBOARDMODE_Y) !== OO.BILLBOARDMODE_Y && (DO.y = 0), (this.billboardMode & OO.BILLBOARDMODE_Z) !== OO.BILLBOARDMOD … [truncated]
-               } else LO.d.FromQuaternionToRef(LO.i.Quaternion[0], LO.i.Matrix[0]);
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(LO.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(LO.i.rK[0])
+               if (xe.g.RotationYawPitchRollToRef(ye, te, 0, xe.k.Quaternion[0]), (this.billboardMode & ee.BILLBOARDMODE_ALL) !== ee.BILLBOARDMODE_ALL) {
+                 const Pe = xe.k.Cz[1];
+                 xe.k.Quaternion[0].toEulerAnglesToRef(Pe), (this.billboardMode & ee.BILLBOARDMODE_X) !== ee.BILLBOARDMODE_X && (Pe.x = 0), (this.billboardMode & ee.BILLBOARDMODE_Y) !== ee.BILLBOARDMODE_Y && (Pe.y = 0), (this.billboardMode & ee.BILLBOARDMODE_Z) !== ee.BILLBOARDMOD … [truncated]
+               } else xe.c.FromQuaternionToRef(xe.k.Quaternion[0], xe.k.Matrix[0]);
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xe.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xe.k.Cz[0])
```

#### 1653. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24039-L24045` → after: `L24039-L24045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24039-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24039-L24045) · [Before (L24039-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24039-L24045)

```diff
-               const DO = LO.i.rK[0];
-               this._worldMatrix.getTranslationToRef(DO), LO.i.Matrix[1].lF(MO.getViewMatrix());
-               const TO = this.iG().useRightHandedSystem;
-               if (TO && LO.i.Matrix[1].multiplyToRef(OO._TmpRHRestore, LO.i.Matrix[1]), LO.i.Matrix[1].setTranslationFromFloats(0, 0, 0), LO.i.Matrix[1].invertToRef(LO.i.Matrix[0]), (this.billboardMode & OO.BILLBOARDMODE_ALL) !== OO.BILLBOARDMODE_ALL) {
-                 LO.i.Matrix[0].decompose(void 0, LO.i.Quaternion[0], void 0);
-                 const DO = LO.i.rK[1];
-                 LO.i.Quaternion[0].toEulerAnglesToRef(DO), (this.billboardMode & OO.BILLBOARDMODE_X) !== OO.BILLBOARDMODE_X && (DO.x = 0), (this.billboardMode & OO.BILLBOARDMODE_Y) !== OO.BILLBOARDMODE_Y && (DO.y = 0), (this.billboardMode & OO.BILLBOARDMODE_Z) !== OO.BILLBOARDMOD … [truncated]
+               const Pe = xe.k.Cz[0];
+               this._worldMatrix.getTranslationToRef(Pe), xe.k.Matrix[1].hC(Ne.getViewMatrix());
+               const Me = this.W4().useRightHandedSystem;
+               if (Me && xe.k.Matrix[1].multiplyToRef(ee._TmpRHRestore, xe.k.Matrix[1]), xe.k.Matrix[1].setTranslationFromFloats(0, 0, 0), xe.k.Matrix[1].invertToRef(xe.k.Matrix[0]), (this.billboardMode & ee.BILLBOARDMODE_ALL) !== ee.BILLBOARDMODE_ALL) {
+                 xe.k.Matrix[0].decompose(void 0, xe.k.Quaternion[0], void 0);
+                 const Pe = xe.k.Cz[1];
+                 xe.k.Quaternion[0].toEulerAnglesToRef(Pe), (this.billboardMode & ee.BILLBOARDMODE_X) !== ee.BILLBOARDMODE_X && (Pe.x = 0), (this.billboardMode & ee.BILLBOARDMODE_Y) !== ee.BILLBOARDMODE_Y && (Pe.y = 0), (this.billboardMode & ee.BILLBOARDMODE_Z) !== ee.BILLBOARDMOD … [truncated]
```

#### 1654. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24047-L24048` → after: `L24047-L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24047-L24048) · [Before (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24047-L24048)

```diff
-               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(LO.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(LO.i.rK[0])
-             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : HO && HO._nonUniformScaling ? this._updateNonUniformScalingState(HO._nonUniformScaling) : this._up … [truncated]
+               this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xe.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xe.k.Cz[0])
+             } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : ye && ye._nonUniformScaling ? this._updateNonUniformScalingState(ye._nonUniformScaling) : this._up … [truncated]
```

#### 1655. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24058` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24058) · [Before (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24058)

```diff
-                 const OO = LO.i.Matrix[0];
+                 const ee = xe.k.Matrix[0];
```

#### 1656. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24060-L24061` → after: `L24060-L24061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24060-L24061) · [Before (L24060-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24060-L24061)

```diff
-                 const DO = LO.i.Quaternion[0];
-                 OO.decompose(MO.yL, DO, MO.position), MO.rotationQuaternion ? MO.rotationQuaternion.lF(DO) : DO.toEulerAnglesToRef(MO.rotation)
+                 const Pe = xe.k.Quaternion[0];
+                 ee.decompose(Ne.MR, Pe, Ne.position), Ne.rotationQuaternion ? Ne.rotationQuaternion.hC(Pe) : Pe.toEulerAnglesToRef(Ne.rotation)
```

#### 1657. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24065` → after: `L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24065) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24065)

```diff
-           this.yL.EMO(1, 1, 1), this.position.EMO(0, 0, 0), this.rotation.EMO(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = LO.g.Identity()), this._worldMatrix = LO.d.Identity()
+           this.MR.gNe(1, 1, 1), this.position.gNe(0, 0, 0), this.rotation.gNe(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = xe.g.Identity()), this._worldMatrix = xe.c.Identity()
```

#### 1658. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24076` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24076) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24076)

```diff
-           return OO || (OO = this.iG().activeCamera), LO.p.TransformCoordinates(this.getAbsolutePosition(), OO.getViewMatrix())
+           return ee || (ee = this.W4().activeCamera), xe.q.TransformCoordinates(this.getAbsolutePosition(), ee.getViewMatrix())
```

#### 1659. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24080` → after: `L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24080) · [Before (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24080)

```diff
-           return OO || (OO = this.iG().activeCamera), this.getAbsolutePosition().subtract(OO.globalPosition).length()
+           return ee || (ee = this.W4().activeCamera), this.getAbsolutePosition().subtract(ee.globalPosition).length()
```

#### 1660. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24083` → after: `L24083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24083) · [Before (L24083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24083)

```diff
-           const SO = aO.d.Clone((() => new OO(DO, this.iG())), this);
+           const qe = se.e.Clone((() => new ee(Pe, this.W4())), this);
```

#### 1661. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24094-L24095` → after: `L24094-L24095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24094-L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24094-L24095) · [Before (L24094-L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24094-L24095)

```diff
-           const DO = aO.d.Serialize(this, OO);
-           return DO.type = this.getClassName(), DO.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(DO), DO.localMatrix = this.getPivotMatrix().QMO(), DO.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (DO.cTO = !0), aO.d.AppendSerializedAnimatio … [truncated]
+           const Pe = se.e.Serialize(this, ee);
+           return Pe.type = this.getClassName(), Pe.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Pe), Pe.localMatrix = this.getPivotMatrix().wNe(), Pe.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Pe.xqe = !0), se.e.AppendSerializedAnimatio … [truncated]
```

#### 1662. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24103` → after: `L24103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24103) · [Before (L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24103)

```diff
-           if (this.iG().stopAnimation(this), this.iG().removeTransformNode(this), this._parentContainer) {
+           if (this.W4().stopAnimation(this), this.W4().removeTransformNode(this), this._parentContainer) {
```

#### 1663. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24119` → after: `L24119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24119) · [Before (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24119)

```diff
-           DO && (this.rotationQuaternion ? (SO = this.rotationQuaternion.clone(), this.rotationQuaternion.EMO(0, 0, 0, 1)) : this.rotation && (TO = this.rotation.clone(), this.rotation.EMO(0, 0, 0)));
+           Pe && (this.rotationQuaternion ? (qe = this.rotationQuaternion.clone(), this.rotationQuaternion.gNe(0, 0, 0, 1)) : this.rotation && (Me = this.rotation.clone(), this.rotation.gNe(0, 0, 0)));
```

#### 1664. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24125` → after: `L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24125) · [Before (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24125)

```diff
-           return this.yL.scaleInPlace(kO), DO && (this.rotationQuaternion && SO ? this.rotationQuaternion.lF(SO) : this.rotation && TO && this.rotation.lF(TO)), this
+           return this.MR.scaleInPlace(le), Pe && (this.rotationQuaternion && qe ? this.rotationQuaternion.hC(qe) : this.rotation && Me && this.rotation.hC(Me)), this
```

#### 1665. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24132` → after: `L24132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24132) · [Before (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24132)

```diff
-         DO = [(0, kO.I)("position")], MO = [(0, kO.I)("rotation")], TO = [(0, kO.x)("rotationQuaternion")], SO = [(0, kO.I)("yL")], HO = [(0, kO.J)("billboardMode")], IO = [(0, kO.J)()], zO = [(0, kO.J)("infiniteDistance")], EO = [(0, kO.J)()], PO = [(0, kO.J)()], (0, uO.j)(null, … [truncated]
+         Pe = [(0, le.G)("position")], Ne = [(0, le.G)("rotation")], Me = [(0, le.z)("rotationQuaternion")], qe = [(0, le.G)("MR")], ye = [(0, le.K)("billboardMode")], Ye = [(0, le.K)()], Le = [(0, le.K)("infiniteDistance")], me = [(0, le.K)()], he = [(0, le.K)()], (0, te.j)(null, … [truncated]
```

#### 1666. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24255` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24255) · [Before (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24255)

```diff
-       })(), OO.BILLBOARDMODE_NONE = 0, OO.BILLBOARDMODE_X = 1, OO.BILLBOARDMODE_Y = 2, OO.BILLBOARDMODE_Z = 4, OO.BILLBOARDMODE_ALL = 7, OO.BILLBOARDMODE_USE_POSITION = 128, OO.BillboardUseParentOrientation = !1, OO._TmpRotation = LO.g.Zero(), OO._TmpScaling = LO.p.Zero(), OO._Tm … [truncated]
+       })(), ee.BILLBOARDMODE_NONE = 0, ee.BILLBOARDMODE_X = 1, ee.BILLBOARDMODE_Y = 2, ee.BILLBOARDMODE_Z = 4, ee.BILLBOARDMODE_ALL = 7, ee.BILLBOARDMODE_USE_POSITION = 128, ee.BillboardUseParentOrientation = !1, ee._TmpRotation = xe.g.Zero(), ee._TmpScaling = xe.q.Zero(), ee._Tm … [truncated]
```

#### 1667. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24259-L24260` → after: `L24259-L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24259-L24260) · [Before (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24259-L24260)

```diff
-       const TO = aO.d.Parse((() => new PO(OO.name, DO)), OO, DO, MO);
-       if (OO.localMatrix ? TO.setPreTransformMatrix(LO.d.FromArray(OO.localMatrix)) : OO.pivotMatrix && TO.setPivotMatrix(LO.d.FromArray(OO.pivotMatrix)), TO.eZ(OO.isEnabled), TO._waitingParsedUniqueId = OO.uniqueId, void 0 !== OO.parentId && (TO._waitingParentId = OO.parentId),  … [truncated]
+       const Me = se.e.Parse((() => new he(ee.name, Pe)), ee, Pe, Ne);
+       if (ee.localMatrix ? Me.setPreTransformMatrix(xe.c.FromArray(ee.localMatrix)) : ee.pivotMatrix && Me.setPivotMatrix(xe.c.FromArray(ee.pivotMatrix)), Me.bZ(ee.isEnabled), Me._waitingParsedUniqueId = ee.uniqueId, void 0 !== ee.parentId && (Me._waitingParentId = ee.parentId),  … [truncated]
```

#### 1668. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24263` → after: `L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24263) · [Before (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24263)

```diff
-             SO = (0, zO.b)("BABYLON.Animation");
+             qe = (0, Le.d)("BABYLON.Animation");
```

#### 1669. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24266` → after: `L24266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24266) · [Before (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24266)

```diff
-         gO.d.ParseAnimationRanges(TO, OO, DO)
+         Re.b.ParseAnimationRanges(Me, ee, Pe)
```

#### 1670. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24274` → after: `L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24274) · [Before (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24274)

```diff
-     }(TO = PO.prototype).DSO ?? (TO.DSO = (0, EO.h)("TransformNode", "DSO")), (SO = PO.prototype).applyImpulse ?? (SO.applyImpulse = (0, EO.h)("TransformNode", "applyImpulse")), (HO = PO.prototype).applyAngularImpulse ?? (HO.applyAngularImpulse = (0, EO.h)("TransformNode", "apply … [truncated]
+     }(Me = he.prototype).Zqe ?? (Me.Zqe = (0, me.k)("TransformNode", "Zqe")), (qe = he.prototype).applyImpulse ?? (qe.applyImpulse = (0, me.k)("TransformNode", "applyImpulse")), (ye = he.prototype).applyAngularImpulse ?? (ye.applyAngularImpulse = (0, me.k)("TransformNode", "apply … [truncated]
```

#### 1671. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24276` → after: `L24276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24276) · [Before (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24276)

```diff
-   43198: (OO, DO, MO) => {
+   43119: (ee, Pe, Ne) => {
```

#### 1672. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24287-L24289` → after: `L24287-L24289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24287-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24287-L24289) · [Before (L24287-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24287-L24289)

```diff
-       b: () => TO,
-       e: () => SO,
-       f: () => IO
+       c: () => Me,
+       f: () => qe,
+       g: () => Ye
```

#### 1673. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24314` → after: `L24314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24314) · [Before (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24314)

```diff
-   43643: (OO, DO, MO) => {
+   43537: (ee, Pe, Ne) => {
```

#### 1674. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24370` → after: `L24370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24370) · [Before (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24370)

```diff
-       k: () => IO
+       j: () => Ye
```

#### 1675. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24373` → after: `L24373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24373) · [Before (L24373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24373)

```diff
-   43229: (OO, DO, MO) => {
+   43160: (ee, Pe, Ne) => {
```

#### 1676. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24394` → after: `L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24394) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24394)

```diff
-       return "function" === typeof OO ? OO : OO?.constructor
+       return "function" === typeof ee ? ee : ee?.constructor
```

#### 1677. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24398` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24398) · [Before (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24398)

```diff
-       if (!OO) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(IO)}) polyfill must run before decorated classes are evaluated.`);
+       if (!ee) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Ye)}) polyfill must run before decorated classes are evaluated.`);
```

#### 1678. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24419` → after: `L24419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR24419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/341.js#L24419) · [Before (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/341.js#L24419)

```diff
-   43227: (OO, DO, MO) => {
+   43155: (ee, Pe, Ne) => {
```
