# Changed — Bundle Modifications Report (Part 071 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `71 / 168` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 070](part-070.md) · [Part 072 →](part-072.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (936 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 307. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2782-L2784` → after: `L2782-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2782-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2782-L2784) · [Before (L2782-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2782-L2784)

```diff
-         as = Hs?.getInternalTexture(),
-         Bs = as?._bufferView;
-       if (!(Bs instanceof Float32Array) && !(Bs instanceof Uint16Array)) return Gs.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
+         ix = ox?.getInternalTexture(),
+         Xx = ix?._bufferView;
+       if (!(Xx instanceof Float32Array) && !(Xx instanceof Uint16Array)) return zx.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
```

#### 308. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2794-L2797` → after: `L2794-L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2794-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2794-L2797) · [Before (L2794-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2794-L2797)

```diff
-       if (!isFinite(As) || As < 0 || As >= Os.height) return Gs.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
-       const Ms = Ds.i.rO[0],
-         ys = Ds.i.Matrix[0],
-         es = Ds.i.Matrix[1],
+       if (!isFinite(jx) || jx < 0 || jx >= Ix.height) return zx.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
+       const Nx = hx.j.hj[0],
+         Ax = hx.j.Matrix[0],
+         fx = hx.j.Matrix[1],
```

#### 309. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2799` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2799) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2799)

```diff
-         Ns = Qs === Ks.n.NormalKind ? Ds.m.TransformNormalFromFloatsToRef : Ds.m.TransformCoordinatesFromFloatsToRef;
+         ax = Hx === cx.k.NormalKind ? hx.n.TransformNormalFromFloatsToRef : hx.n.TransformCoordinatesFromFloatsToRef;
```

#### 310. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2811` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2811) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2811)

```diff
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ds.m.Zero(), this.subDiv = {
+         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = hx.n.Zero(), this.subDiv = {
```

#### 311. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2821` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2821) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2821)

```diff
-         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new ts, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
+         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new bx, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
```

#### 312. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2826` → after: `L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2826) · [Before (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2826)

```diff
-         let Qs, as = Fs.f,
+         let Hx, ix = tx.i,
```

#### 313. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2828` → after: `L2828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2828) · [Before (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2828)

```diff
-         return ss = class extends as {
+         return xx = class extends ix {
```

#### 314. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2830) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2830)

```diff
-             return Fs.f.BILLBOARDMODE_NONE
+             return tx.i.BILLBOARDMODE_NONE
```

#### 315. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2833` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2833) · [Before (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2833)

```diff
-             return Fs.f.BILLBOARDMODE_X
+             return tx.i.BILLBOARDMODE_X
```

#### 316. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2836` → after: `L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2836) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2836)

```diff
-             return Fs.f.BILLBOARDMODE_Y
+             return tx.i.BILLBOARDMODE_Y
```

#### 317. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2839) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2839)

```diff
-             return Fs.f.BILLBOARDMODE_Z
+             return tx.i.BILLBOARDMODE_Z
```

#### 318. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2842` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2842) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2842)

```diff
-             return Fs.f.BILLBOARDMODE_ALL
+             return tx.i.BILLBOARDMODE_ALL
```

#### 319. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2845` → after: `L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2845) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2845)

```diff
-             return Fs.f.BILLBOARDMODE_USE_POSITION
+             return tx.i.BILLBOARDMODE_USE_POSITION
```

#### 320. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L2947)

```diff
-             this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDa … [truncated]
+             this._internalAbstractMeshDataInfo._material !== xx && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDa … [truncated]
```

#### 321. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3042` → after: `L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3042) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3042)

```diff
-             switch (super(Qs, Ts, !1), fs = this, this._internalAbstractMeshDataInfo = new rs, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY … [truncated]
+             switch (super(Hx, rx, !1), Ox = this, this._internalAbstractMeshDataInfo = new Mx, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = xx.CULLINGSTRATEGY … [truncated]
```

#### 322. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3045-L3046` → after: `L3045-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3045-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3045-L3046) · [Before (L3045-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3045-L3046)

```diff
-                 HV: null
-               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new ws.e, this._onCollisionPositionChange = function(ss, Qs) {
+                 hV: null
+               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Kx.c, this._onCollisionPositionChange = function(xx, Hx) {
```

#### 323. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3048-L3049` → after: `L3048-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3048-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3048-L3049) · [Before (L3048-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3048-L3049)

```diff
-                 Qs.subtractToRef(fs._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, fs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), fs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() … [truncated]
-               }, Ts = this.Rm(), this.layerMask = Ts.defaultRenderableLayerMask, Ts.vDs(this), this._resyncLightSources(), this._uniformBuffer = new Hs.c(this.Rm().tO(), void 0, void 0, Qs, !this.Rm().tO().isWebGPU), this._buildUniformLayout(), Ts.performancePriority) {
+                 Hx.subtractToRef(Ox._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, Ox._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Ox._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() … [truncated]
+               }, rx = this.qL(), this.layerMask = rx.defaultRenderableLayerMask, rx.Khx(this), this._resyncLightSources(), this._uniformBuffer = new ox.c(this.qL().rj(), void 0, void 0, Hx, !this.qL().rj().isWebGPU), this._buildUniformLayout(), rx.performancePriority) {
```

#### 324. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3051` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3051) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3051)

```diff
-                 this.IO = !0;
+                 this.tj = !0;
```

#### 325. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3053` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3053) · [Before (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3053)

```diff
-                 this.JO = !0, this.iA = !1
+                 this.Kj = !0, this.XN = !1
```

#### 326. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3061` → after: `L3061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3061) · [Before (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3061)

```diff
-             Qs.JQs("world", ss), Qs.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Qs.update()
+             Hx.MHx("world", xx), Hx.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Hx.update()
```

#### 327. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3074` → after: `L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3074) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3074)

```diff
-             Qs += ", # of submeshes: " + (this.Zk ? this.Zk.length : 0);
+             Hx += ", # of submeshes: " + (this.YG ? this.YG.length : 0);
```

#### 328. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3076) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3076)

```diff
-             return fs && (Qs += ", skeleton: " + fs.name), ss && (Qs += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Qs += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.HV ? "YES" : "NO")), Qs
+             return Ox && (Hx += ", skeleton: " + Ox.name), xx && (Hx += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Hx += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.hV ? "YES" : "NO")), Hx
```

#### 329. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3079` → after: `L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3079) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3079)

```diff
-             return this._masterMesh && this.billboardMode !== Fs.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
+             return this._masterMesh && this.billboardMode !== tx.i.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
```

#### 330. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3091-L3092` → after: `L3091-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3091-L3092) · [Before (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3091-L3092)

```diff
-             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.Zk) {
-               for (const ss of this.Zk) ss._rebuild();
+             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.YG) {
+               for (const xx of this.YG) xx._rebuild();
```

#### 331. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3098` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3098) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3098)

```diff
-             for (const ss of this.Rm().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
+             for (const xx of this.qL().lights) xx.isEnabled() && xx.canAffectMesh(this) && this._lightSources.push(xx);
```

#### 332. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3115` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3115) · [Before (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3115)

```diff
-             for (const ss of this.Zk) ss.setEffect(null)
+             for (const xx of this.YG) xx.setEffect(null)
```

#### 333. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3121-L3122` → after: `L3121-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3121-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3121-L3122) · [Before (L3121-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3121-L3122)

```diff
-             if (this.Zk)
-               for (const Qs of this.Zk)
+             if (this.YG)
+               for (const Hx of this.YG)
```

#### 334. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3138-L3139` → after: `L3138-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3138-L3139) · [Before (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3138-L3139)

```diff
-           VTs(ss) {
-             return this._currentRenderId = Number.MAX_VALUE, super.VTs(ss), this._isDirty = !0, this
+           prx(xx) {
+             return this._currentRenderId = Number.MAX_VALUE, super.prx(xx), this._isDirty = !0, this
```

#### 335. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3143-L3144` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3143-L3144) · [Before (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3143-L3144)

```diff
-             if (this.Zk)
-               for (const fs of this.Zk) fs.resetDrawCache(ss, Qs)
+             if (this.YG)
+               for (const Ox of this.YG) Ox.resetDrawCache(xx, Hx)
```

#### 336. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3158` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3158) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3158)

```diff
-           BDs() {
+           thx() {
```

#### 337. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3177` → after: `L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3177) · [Before (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3177)

```diff
-             return this._masterMesh ? this._masterMesh.XV() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
+             return this._masterMesh ? this._masterMesh.Kw() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
```

#### 338. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3180` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3180) · [Before (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3180)

```diff
-             return this.rawBoundingInfo ?? this.XV()
+             return this.rawBoundingInfo ?? this.Kw()
```

#### 339. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3189` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3189) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3189)

```diff
-             return this._boundingInfo = new Us.b(ss, Qs, fs), this._boundingInfo
+             return this._boundingInfo = new Dx.c(xx, Hx, Ox), this._boundingInfo
```

#### 340. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3198` → after: `L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3198) · [Before (L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3198)

```diff
-             return this.skeleton && this.Rm().skeletonsEnabled && this.isVerticesDataPresent(Ks.n.MatricesIndicesKind) && this.isVerticesDataPresent(Ks.n.MatricesWeightsKind)
+             return this.skeleton && this.qL().skeletonsEnabled && this.isVerticesDataPresent(cx.k.MatricesIndicesKind) && this.isVerticesDataPresent(cx.k.MatricesWeightsKind)
```

#### 341. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3209` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3209) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3209)

```diff
-             return this._masterMesh && this.billboardMode === Fs.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
+             return this._masterMesh && this.billboardMode === tx.i.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
```

#### 342. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3217` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3217) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3217)

```diff
-           get EFs() {
+           get Qtx() {
```

#### 343. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3227-L3229` → after: `L3227-L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3227-L3229) · [Before (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3227-L3229)

```diff
-             const Ts = new Ds.c;
-             (this.rotationQuaternion ? this.rotationQuaternion : Ds.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Ts);
-             const ws = Ds.m.Zero(),
+             const rx = new hx.b;
+             (this.rotationQuaternion ? this.rotationQuaternion : hx.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(rx);
+             const Kx = hx.n.Zero(),
```

#### 344. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3231` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3231) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3231)

```diff
-             return Ds.m.TransformCoordinatesFromFloatsToRef(ss * Ks, Qs, fs * Ks, Ts, ws), ws
+             return hx.n.TransformCoordinatesFromFloatsToRef(xx * cx, Hx, Ox * cx, rx, Kx), Kx
```

#### 345. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3238) · [Before (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3238)

```diff
-             return new Ds.m(ss * Ts, Qs, fs * Ts)
+             return new hx.n(xx * rx, Hx, Ox * rx)
```

#### 346. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3242-L3243` → after: `L3242-L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3242-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3242-L3243) · [Before (L3242-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3242-L3243)

```diff
-               const fs = (0, es.g)(ss, 0, this.getTotalVertices(), Qs);
-               this._boundingInfo ? this._boundingInfo.reConstruct(fs.minimum, fs.maximum) : this._boundingInfo = new Us.b(fs.minimum, fs.maximum)
+               const Ox = (0, fx.f)(xx, 0, this.getTotalVertices(), Hx);
+               this._boundingInfo ? this._boundingInfo.reConstruct(Ox.minimum, Ox.maximum) : this._boundingInfo = new Dx.c(Ox.minimum, Ox.maximum)
```

#### 347. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3245-L3246` → after: `L3245-L3246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3245-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3245-L3246) · [Before (L3245-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3245-L3246)

```diff
-             if (this.Zk)
-               for (let fs = 0; fs < this.Zk.length; fs++) this.Zk[fs].refreshBoundingInfo(ss);
+             if (this.YG)
+               for (let Ox = 0; Ox < this.YG.length; Ox++) this.YG[Ox].refreshBoundingInfo(xx);
```

#### 348. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3250-L3251` → after: `L3250-L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3250-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3250-L3251) · [Before (L3250-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3250-L3251)

```diff
-             if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new Us.b(ss.minimum, ss.maximum), this.Zk)
-               for (let Qs = 0; Qs < this.Zk.length; Qs++) this.Zk[Qs].refreshBoundingInfo(null);
+             if (this._boundingInfo ? this._boundingInfo.reConstruct(xx.minimum, xx.maximum) : this._boundingInfo = new Dx.c(xx.minimum, xx.maximum), this.YG)
+               for (let Hx = 0; Hx < this.YG.length; Hx++) this.YG[Hx].refreshBoundingInfo(null);
```

#### 349. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3256-L3259` → after: `L3256-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3256-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3256-L3259) · [Before (L3256-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3256-L3259)

```diff
-               const vs = Ds.i.rO[0],
-                 Us = Ds.i.Matrix[0],
-                 Hs = Ds.i.Matrix[1],
-                 as = Qs === Ks.n.NormalKind ? Ds.m.TransformNormalFromFloatsToRef : Ds.m.TransformCoordinatesFromFloatsToRef;
+               const Sx = hx.j.hj[0],
+                 Dx = hx.j.Matrix[0],
+                 ox = hx.j.Matrix[1],
+                 ix = Hx === cx.k.NormalKind ? hx.n.TransformNormalFromFloatsToRef : hx.n.TransformCoordinatesFromFloatsToRef;
```

#### 350. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3262` → after: `L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3262) · [Before (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3262)

```diff
-                 for (Us.reset(), Qs = 0; Qs < 4; Qs++) Os = ws[Bs + Qs], Os > 0 && (Ds.c.FromFloat32ArrayToRefScaled(fs, Math.floor(16 * Ts[Bs + Qs]), Os, Hs), Us.addToSelf(Hs));
+                 for (Dx.reset(), Hx = 0; Hx < 4; Hx++) Ix = Kx[Xx + Hx], Ix > 0 && (hx.b.FromFloat32ArrayToRefScaled(Ox, Math.floor(16 * rx[Xx + Hx]), Ix, ox), Dx.addToSelf(ox));
```

#### 351. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3264-L3265` → after: `L3264-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3264-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3264-L3265) · [Before (L3264-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3264-L3265)

```diff
-                   for (Qs = 0; Qs < 4; Qs++) Os = Fs[Bs + Qs], Os > 0 && (Ds.c.FromFloat32ArrayToRefScaled(fs, Math.floor(16 * ls[Bs + Qs]), Os, Hs), Us.addToSelf(Hs));
-                 as(ss[Ks], ss[Ks + 1], ss[Ks + 2], Us, vs), vs.toArray(ss, Ks)
+                   for (Hx = 0; Hx < 4; Hx++) Ix = tx[Xx + Hx], Ix > 0 && (hx.b.FromFloat32ArrayToRefScaled(Ox, Math.floor(16 * Jx[Xx + Hx]), Ix, ox), Dx.addToSelf(ox));
+                 ix(xx[cx], xx[cx + 1], xx[cx + 2], Dx, Sx), Sx.toArray(xx, cx)
```

#### 352. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3270` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3270) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3270)

```diff
-             let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ks.n.PositionKind;
+             let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cx.k.PositionKind;
```

#### 353. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3283` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3283) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3283)

```diff
-                 case Ks.n.PositionKind:
+                 case cx.k.PositionKind:
```

#### 354. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3286` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3286) · [Before (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3286)

```diff
-                 case Ks.n.NormalKind:
+                 case cx.k.NormalKind:
```

#### 355. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3289` → after: `L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3289) · [Before (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3289)

```diff
-                 case Ks.n.TangentKind:
+                 case cx.k.TangentKind:
```

#### 356. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3292` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3292) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3292)

```diff
-                 case Ks.n.UVKind:
+                 case cx.k.UVKind:
```

#### 357. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3295) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3295)

```diff
-                 case Ks.n.UV2Kind:
+                 case cx.k.UV2Kind:
```

#### 358. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3298` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3298) · [Before (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3298)

```diff
-                 case Ks.n.ColorKind:
+                 case cx.k.ColorKind:
```

#### 359. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3320-L3321` → after: `L3320-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3320-L3321) · [Before (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3320-L3321)

```diff
-               const ss = ls(Ks.n.MatricesIndicesKind),
-                 ws = ls(Ks.n.MatricesWeightsKind);
+               const xx = Jx(cx.k.MatricesIndicesKind),
+                 Kx = Jx(cx.k.MatricesWeightsKind);
```

#### 360. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3324-L3325` → after: `L3324-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3324-L3325) · [Before (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3324-L3325)

```diff
-                   Us = Ds ? ls(Ks.n.MatricesIndicesExtraKind) : null,
-                   Hs = Ds ? ls(Ks.n.MatricesWeightsExtraKind) : null;
+                   Dx = hx ? Jx(cx.k.MatricesIndicesExtraKind) : null,
+                   ox = hx ? Jx(cx.k.MatricesWeightsExtraKind) : null;
```

#### 361. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3330-L3331` → after: `L3330-L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3330-L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3330-L3331) · [Before (L3330-L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3330-L3331)

```diff
-               const Qs = ls(Ks.n.MatricesIndicesKind),
-                 ws = ls(Ks.n.MatricesWeightsKind);
+               const Hx = Jx(cx.k.MatricesIndicesKind),
+                 Kx = Jx(cx.k.MatricesWeightsKind);
```

#### 362. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3334-L3335` → after: `L3334-L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3334-L3335) · [Before (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3334-L3335)

```diff
-                   Fs = Ds ? ls(Ks.n.MatricesIndicesExtraKind) : null,
-                   vs = Ds ? ls(Ks.n.MatricesWeightsExtraKind) : null,
+                   tx = hx ? Jx(cx.k.MatricesIndicesExtraKind) : null,
+                   Sx = hx ? Jx(cx.k.MatricesWeightsExtraKind) : null,
```

#### 363. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3340` → after: `L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3340) · [Before (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3340)

```diff
-             if (!1 !== Qs.updatePositionsArray && Ts === Ks.n.PositionKind) {
+             if (!1 !== Hx.updatePositionsArray && rx === cx.k.PositionKind) {
```

#### 364. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3344-L3345` → after: `L3344-L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3344-L3345) · [Before (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3344-L3345)

```diff
-                 for (let fs = Qs; fs < ss.length; fs++) ss[fs] = new Ds.m;
-               for (let Ts = 0, ws = 0; Ts < ss.length; Ts++, ws += 3) ss[Ts].WQs(fs[ws], fs[ws + 1], fs[ws + 2]);
+                 for (let Ox = Hx; Ox < xx.length; Ox++) xx[Ox] = new hx.n;
+               for (let rx = 0, Kx = 0; rx < xx.length; rx++, Kx += 3) xx[rx].BHx(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2]);
```

#### 365. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3357` → after: `L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3357) · [Before (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3357)

```diff
-             }, null, Ks.n.NormalKind)
+             }, null, cx.k.NormalKind)
```

#### 366. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3367` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3367) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3367)

```diff
-             }, fs, Ks.n.PositionKind)
+             }, Ox, cx.k.PositionKind)
```

#### 367. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3370` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3370) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3370)

```diff
-             return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Us.b(Ds.m.Zero(), Ds.m.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+             return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Dx.c(hx.n.Zero(), hx.n.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 368. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3373-L3374` → after: `L3373-L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3373-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3373-L3374) · [Before (L3373-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3373-L3374)

```diff
-             if (!this.Zk) return this;
-             const Qs = this.Zk.length;
+             if (!this.YG) return this;
+             const Hx = this.YG.length;
```

#### 369. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3376` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3376) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3376)

```diff
-               const Ts = this.Zk[fs];
+               const rx = this.YG[Ox];
```

#### 370. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3382` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3382) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3382)

```diff
-             this.IO || (this._boundingInfoIsDirty = !0)
+             this.tj || (this._boundingInfoIsDirty = !0)
```

#### 371. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3385) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3385)

```diff
-             return this.XV().isInFrustum(ss, this.cullingStrategy)
+             return this.Kw().isInFrustum(xx, this.cullingStrategy)
```

#### 372. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3388` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3388) · [Before (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3388)

```diff
-             return this.XV().isCompletelyInFrustum(ss)
+             return this.Kw().isCompletelyInFrustum(xx)
```

#### 373. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3390` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3390) · [Before (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3390)

```diff
-           pFs(ss) {
+           Ftx(xx) {
```

#### 374. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3393-L3394` → after: `L3393-L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3393-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3393-L3394) · [Before (L3393-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3393-L3394)

```diff
-             const Ts = this.XV(),
-               ws = ss.XV();
+             const rx = this.Kw(),
+               Kx = xx.Kw();
```

#### 375. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3398` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3398) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3398)

```diff
-                 if (Ds.pFs(ss, Qs, !0)) return !0;
+                 if (hx.Ftx(xx, Hx, !0)) return !0;
```

#### 376. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3402` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3402) · [Before (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3402)

```diff
-             return this.XV().intersectsPoint(ss)
+             return this.Kw().intersectsPoint(xx)
```

#### 377. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3416` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3416) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3416)

```diff
-             const fs = this.Rm().collisionCoordinator;
+             const Ox = this.qL().collisionCoordinator;
```

#### 378. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3425` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3425) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3425)

```diff
-               for (let ws = fs; ws < Ts; ws++) ss._lastColliderWorldVertices.push(Ds.m.TransformCoordinates(this._positions[ws], Qs))
+               for (let Kx = Ox; Kx < rx; Kx++) xx._lastColliderWorldVertices.push(hx.n.TransformCoordinates(this._positions[Kx], Hx))
```

#### 379. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3427` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3427) · [Before (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3427)

```diff
-             return fs._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.BDs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.pO(), this, this._shouldConvertRHS(), 7 === ss.pO()?.fillMode), this
+             return Ox._collide(xx._trianglePlanes, xx._lastColliderWorldVertices, this.thx(), xx.indexStart, xx.indexStart + xx.indexCount, xx.verticesStart, !!xx.Sj(), this, this._shouldConvertRHS(), 7 === xx.Sj()?.fillMode), this
```

#### 380. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3442-L3445` → after: `L3442-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3442-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3442-L3445) · [Before (L3442-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3442-L3445)

```diff
-             if (!this.XV()._checkCollision(ss)) return this;
-             const Qs = Ds.i.Matrix[0],
-               fs = Ds.i.Matrix[1];
-             return Ds.c.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, Qs), this.worldMatrixFromCache.multiplyToRef(Qs, fs), this._processCollisionsForSubMeshes(ss, fs), this
+             if (!this.Kw()._checkCollision(xx)) return this;
+             const Hx = hx.j.Matrix[0],
+               Ox = hx.j.Matrix[1];
+             return hx.b.ScalingToRef(1 / xx._radius.x, 1 / xx._radius.y, 1 / xx._radius.z, Hx), this.worldMatrixFromCache.multiplyToRef(Hx, Ox), this._processCollisionsForSubMeshes(xx, Ox), this
```

#### 381. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3454` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3454) · [Before (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3454)

```diff
-             const ls = new vs.c,
+             const Jx = new Sx.b,
```

#### 382. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3457-L3460` → after: `L3457-L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3457-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3457-L3460) · [Before (L3457-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3457-L3460)

```diff
-               Hs = this.XV();
-             if (!this.Zk) return ls;
-             if (!Ks && (!ss.intersectsSphere(Hs.NFs, Us) || !ss.intersectsBox(Hs.boundingBox, Us))) return ls;
-             if (Ts) return ls.hit = !Ks, ls.pickedMesh = Ks ? null : this, ls.distance = Ks ? 0 : Ds.m.Distance(ss.origin, Hs.NFs.center), ls.subMeshId = 0, ls;
+               ox = this.Kw();
+             if (!this.YG) return Jx;
+             if (!cx && (!xx.intersectsSphere(ox.Dtx, Dx) || !xx.intersectsBox(ox.boundingBox, Dx))) return Jx;
+             if (rx) return Jx.hit = !cx, Jx.pickedMesh = cx ? null : this, Jx.distance = cx ? 0 : hx.n.Distance(xx.origin, ox.Dtx.center), Jx.subMeshId = 0, Jx;
```

#### 383. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3462` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3462) · [Before (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3462)

```diff
-             let as = null;
+             let ix = null;
```

#### 384. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3467` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3467) · [Before (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3467)

```diff
-               const ss = Bs.data[Ds].pO();
+               const xx = Xx.data[hx].Sj();
```

#### 385. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3473` → after: `L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3473) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3473)

```diff
-             if (!As) return ls.hit = !0, ls.pickedMesh = this, ls.distance = Ds.m.Distance(ss.origin, Hs.NFs.center), ls.subMeshId = -1, ls;
+             if (!jx) return Jx.hit = !0, Jx.pickedMesh = this, Jx.distance = hx.n.Distance(xx.origin, ox.Dtx.center), Jx.subMeshId = -1, Jx;
```

#### 386. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3477-L3478` → after: `L3477-L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3477-L3478) · [Before (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3477-L3478)

```diff
-               const ws = Ts.intersects(ss, this._positions, this.BDs(), Qs, fs);
-               if (ws && (Qs || !as || ws.distance < as.distance) && (as = ws, as.subMeshId = Ts._id, as._internalSubMeshId = Ds, Qs)) break
+               const Kx = rx.intersects(xx, this._positions, this.thx(), Hx, Ox);
+               if (Kx && (Hx || !ix || Kx.distance < ix.distance) && (ix = Kx, ix.subMeshId = rx._id, ix._internalSubMeshId = hx, Hx)) break
```

#### 387. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3480` → after: `L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3480) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3480)

```diff
-             if (as) {
+             if (ix) {
```

#### 388. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3482-L3486` → after: `L3482-L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3482-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3482-L3486) · [Before (L3482-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3482-L3486)

```diff
-                 fs = Ds.i.rO[0],
-                 Ts = Ds.i.rO[1];
-               Ds.m.TransformCoordinatesToRef(ss.origin, Qs, fs), ss.direction.scaleToRef(as.distance, Ts);
-               const Ks = Ds.m.TransformNormal(Ts, Qs).addInPlace(fs);
-               return ls.hit = !0, ls.distance = Ds.m.Distance(fs, Ks), ls.pickedPoint = Ks, ls.pickedMesh = this, ls.bu = as.bu || 0, ls.bv = as.bv || 0, ls.subMeshFaceId = as.faceId, ls.faceId = as.faceId + Bs.data[as._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
+                 Ox = hx.j.hj[0],
+                 rx = hx.j.hj[1];
+               hx.n.TransformCoordinatesToRef(xx.origin, Hx, Ox), xx.direction.scaleToRef(ix.distance, rx);
+               const cx = hx.n.TransformNormal(rx, Hx).addInPlace(Ox);
+               return Jx.hit = !0, Jx.distance = hx.n.Distance(Ox, cx), Jx.pickedPoint = cx, Jx.pickedMesh = this, Jx.bu = ix.bu || 0, Jx.bv = ix.bv || 0, Jx.subMeshFaceId = ix.faceId, Jx.faceId = ix.faceId + Xx.data[ix._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
```

#### 389. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3495-L3497` → after: `L3495-L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3495-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3495-L3497) · [Before (L3495-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3495-L3497)

```diff
-             if (this.Zk)
-               for (; this.Zk.length;) this.Zk[0].dispose(ss);
-             else this.Zk = [];
+             if (this.YG)
+               for (; this.YG.length;) this.YG[0].dispose(xx);
+             else this.YG = [];
```

#### 390. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3502` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3502) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3502)

```diff
-             const Ts = this.Rm();
+             const rx = this.qL();
```

#### 391. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3522-L3523` → after: `L3522-L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3522-L3523) · [Before (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3522-L3523)

```diff
-             const Ds = Ts.tO();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Ds.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Ds.wipeCaches(), Ts.cV(this), this._parentContainer) {
+             const hx = rx.rj();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, hx.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), hx.wipeCaches(), rx.JV(this), this._parentContainer) {
```

#### 392. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3528)

```diff
-               for (Qs = 0; Qs < Ts.Lk.length; Qs++) Ts.Lk[Qs].emitter === this && (Ts.Lk[Qs].dispose(), Qs--);
+               for (Hx = 0; Hx < rx.QG.length; Hx++) rx.QG[Hx].emitter === this && (rx.QG[Hx].dispose(), Hx--);
```

#### 393. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3533-L3534` → after: `L3533-L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3533-L3534) · [Before (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3533-L3534)

```diff
-             ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.BDs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSub … [truncated]
-             for (let Qs = 0; Qs < ss.facetNb; Qs++) ss.facetNormals[Qs] = Ds.m.Zero(), ss.facetPositions[Qs] = Ds.m.Zero();
+             xx.facetNormals || (xx.facetNormals = []), xx.facetPositions || (xx.facetPositions = []), xx.facetPartitioning || (xx.facetPartitioning = new Array), xx.facetNb = this.thx().length / 3 | 0, xx.partitioningSubdivisions = xx.partitioningSubdivisions ? xx.partitioningSub … [truncated]
+             for (let Hx = 0; Hx < xx.facetNb; Hx++) xx.facetNormals[Hx] = hx.n.Zero(), xx.facetPositions[Hx] = hx.n.Zero();
```

#### 394. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3540-L3543` → after: `L3540-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3540-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3540-L3543) · [Before (L3540-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3540-L3543)

```diff
-             const Qs = this.getVerticesData(Ks.n.PositionKind),
-               fs = this.BDs(),
-               Ts = this.getVerticesData(Ks.n.NormalKind)?.slice(),
-               ws = this.XV();
+             const Hx = this.getVerticesData(cx.k.PositionKind),
+               Ox = this.thx(),
+               rx = this.getVerticesData(cx.k.NormalKind)?.slice(),
+               Kx = this.Kw();
```

#### 395. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3558-L3559` → after: `L3558-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3558-L3559) · [Before (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3558-L3559)

```diff
-                 const Qs = this.Rm().activeCamera;
-                 ss.facetDepthSortFrom = Qs ? Qs.position : Ds.m.Zero()
+                 const Hx = this.qL().activeCamera;
+                 xx.facetDepthSortFrom = Hx ? Hx.position : hx.n.Zero()
```

#### 396. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3569)

```diff
-               ss.invertedMatrix = Ds.c.Identity(), ss.facetDepthSortOrigin = Ds.m.Zero()
+               xx.invertedMatrix = hx.b.Identity(), xx.facetDepthSortOrigin = hx.n.Zero()
```

#### 397. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3571` → after: `L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3571) · [Before (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3571)

```diff
-             ss.bbSize.x = ws.maximum.x - ws.minimum.x > Ns.e ? ws.maximum.x - ws.minimum.x : Ns.e, ss.bbSize.y = ws.maximum.y - ws.minimum.y > Ns.e ? ws.maximum.y - ws.minimum.y : Ns.e, ss.bbSize.z = ws.maximum.z - ws.minimum.z > Ns.e ? ws.maximum.z - ws.minimum.z : Ns.e;
+             xx.bbSize.x = Kx.maximum.x - Kx.minimum.x > ax.c ? Kx.maximum.x - Kx.minimum.x : ax.c, xx.bbSize.y = Kx.maximum.y - Kx.minimum.y > ax.c ? Kx.maximum.y - Kx.minimum.y : ax.c, xx.bbSize.z = Kx.maximum.z - Kx.minimum.z > ax.c ? Kx.maximum.z - Kx.minimum.z : ax.c;
```

#### 398. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3573` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3573) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3573)

```diff
-             if (Fs = Fs > ss.bbSize.z ? Fs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / Fs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / Fs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / Fs … [truncated]
+             if (tx = tx > xx.bbSize.z ? tx : xx.bbSize.z, xx.subDiv.max = xx.partitioningSubdivisions, xx.subDiv.X = Math.floor(xx.subDiv.max * xx.bbSize.x / tx), xx.subDiv.Y = Math.floor(xx.subDiv.max * xx.bbSize.y / tx), xx.subDiv.Z = Math.floor(xx.subDiv.max * xx.bbSize.z / tx … [truncated]
```

#### 399. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3597` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3597) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3597)

```diff
-             const Qs = Ds.m.Zero();
+             const Hx = hx.n.Zero();
```

#### 400. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3603` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3603) · [Before (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3603)

```diff
-             return Ds.m.TransformCoordinatesToRef(fs, Ts, Qs), this
+             return hx.n.TransformCoordinatesToRef(Ox, rx, Hx), this
```

#### 401. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3606` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3606) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3606)

```diff
-             const Qs = Ds.m.Zero();
+             const Hx = hx.n.Zero();
```

#### 402. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3611` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3611) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3611)

```diff
-             return Ds.m.TransformNormalToRef(fs, this.getWorldMatrix(), Qs), this
+             return hx.n.TransformNormalToRef(Ox, this.getWorldMatrix(), Hx), this
```

#### 403. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3614)

```diff
-             const Ts = this.XV(),
+             const rx = this.Kw(),
```

#### 404. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3625` → after: `L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3625) · [Before (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3625)

```diff
-               Fs = Ds.i.Matrix[5];
+               tx = hx.j.Matrix[5];
```

#### 405. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3627-L3628` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3627-L3628) · [Before (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3627-L3628)

```diff
-             const vs = Ds.i.rO[8];
-             Ds.m.TransformCoordinatesFromFloatsToRef(ss, Qs, fs, Fs, vs);
+             const Sx = hx.j.hj[8];
+             hx.n.TransformCoordinatesFromFloatsToRef(xx, Hx, Ox, tx, Sx);
```

#### 406. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3630)

```diff
-             return Ts && Ds.m.TransformCoordinatesFromFloatsToRef(Ts.x, Ts.y, Ts.z, ls, Ts), Us
+             return rx && hx.n.TransformCoordinatesFromFloatsToRef(rx.x, rx.y, rx.z, Jx, rx), Dx
```

#### 407. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3633` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3633) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3633)

```diff
-             let ws, Ds, Ks, ls, Fs, vs, Us, Hs, as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+             let Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
```

#### 408. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3641` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3641) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3641)

```diff
-             for (let Cs = 0; Cs < ys.length; Cs++) ns = ys[Cs], Ns = Ms[ns], cs = As[ns], ls = (ss - cs.x) * Ns.x + (Qs - cs.y) * Ns.y + (fs - cs.z) * Ns.z, (!as || as && Bs && ls >= 0 || as && !Bs && ls <= 0) && (ls = Ns.x * cs.x + Ns.y * cs.y + Ns.z * cs.z, Fs = -(Ns.x * ss + N … [truncated]
+             for (let Wx = 0; Wx < Ax.length; Wx++) Tx = Ax[Wx], ax = Nx[Tx], Px = jx[Tx], Jx = (xx - Px.x) * ax.x + (Hx - Px.y) * ax.y + (Ox - Px.z) * ax.z, (!ix || ix && Xx && Jx >= 0 || ix && !Xx && Jx <= 0) && (Jx = ax.x * Px.x + ax.y * Px.y + ax.z * Px.z, tx = -(ax.x * xx + a … [truncated]
```

#### 409. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3655-L3656` → after: `L3655-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3655-L3656) · [Before (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3655-L3656)

```diff
-             const Qs = this.getVerticesData(Ks.n.PositionKind),
-               fs = this.BDs();
+             const Hx = this.getVerticesData(cx.k.PositionKind),
+               Ox = this.thx();
```

#### 410. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3658-L3660` → after: `L3658-L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3658-L3660) · [Before (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3658-L3660)

```diff
-             return Ts = this.isVerticesDataPresent(Ks.n.NormalKind) ? this.getVerticesData(Ks.n.NormalKind) : [], ls.d.ComputeNormals(Qs, fs, Ts, {
-               useRightHandedSystem: this.Rm().useRightHandedSystem
-             }), this.setVerticesData(Ks.n.NormalKind, Ts, ss), this
+             return rx = this.isVerticesDataPresent(cx.k.NormalKind) ? this.getVerticesData(cx.k.NormalKind) : [], Jx.d.ComputeNormals(Hx, Ox, rx, {
+               useRightHandedSystem: this.qL().useRightHandedSystem
+             }), this.setVerticesData(cx.k.NormalKind, rx, xx), this
```

#### 411. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3663)

```diff
-             const ss = this.BDs();
+             const xx = this.thx();
```

#### 412. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3667` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3667) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3667)

```diff
-             } = await fs.e(675).then((() => fs(55383)));
+             } = await Ox.e(675).then((() => Ox(55951)));
```

#### 413. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3671-L3674` → after: `L3671-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3671-L3674) · [Before (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3671-L3674)

```diff
-             Qs || (Qs = cs.d.Y);
-             const fs = Ds.i.rO[0],
-               Ts = Ds.i.rO[1];
-             return Ds.m.CrossToRef(Qs, ss, Ts), Ds.m.CrossToRef(ss, Ts, fs), this.rotationQuaternion ? Ds.d.RotationQuaternionFromAxisToRef(fs, ss, Ts, this.rotationQuaternion) : Ds.m.RotationFromAxisToRef(fs, ss, Ts, this.rotation), this
+             Hx || (Hx = Px.c.Y);
+             const Ox = hx.j.hj[0],
+               rx = hx.j.hj[1];
+             return hx.n.CrossToRef(Hx, xx, rx), hx.n.CrossToRef(xx, rx, Ox), this.rotationQuaternion ? hx.f.RotationQuaternionFromAxisToRef(Ox, xx, rx, this.rotationQuaternion) : hx.n.RotationFromAxisToRef(Ox, xx, rx, this.rotation), this
```

#### 414. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3680` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3680) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3680)

```diff
-             throw (0, Ms.i)("EdgesRenderer")
+             throw (0, Nx.k)("EdgesRenderer")
```

#### 415. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3683` → after: `L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3683) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3683)

```diff
-             throw (0, Ms.i)("EdgesRenderer")
+             throw (0, Nx.k)("EdgesRenderer")
```

#### 416. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3686)

```diff
-             return this._scene.Lk.filter((ss => ss.emitter === this))
+             return this._scene.QG.filter((xx => xx.emitter === this))
```

#### 417. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3689) · [Before (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3689)

```diff
-           const fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(as[Symbol.metadata] ?? null) : void 0;
+           const Ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(ix[Symbol.metadata] ?? null) : void 0;
```

#### 418. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3692` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3692) · [Before (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3692)

```diff
-           }))], (0, Ts.i)(ss, null, Qs, {
+           }))], (0, rx.h)(xx, null, Hx, {
```

#### 419. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3708` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3708) · [Before (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3708)

```diff
-         })(), ss.OCCLUSION_TYPE_NONE = ((0, Ts.l)(ss, Bs), 0), ss.OCCLUSION_TYPE_OPTIMISTIC = 1, ss.OCCLUSION_TYPE_STRICT = 2, ss.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ss.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ss.CULLINGSTRATEGY_STANDARD = 0, ss.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
+         })(), xx.OCCLUSION_TYPE_NONE = ((0, rx.k)(xx, Xx), 0), xx.OCCLUSION_TYPE_OPTIMISTIC = 1, xx.OCCLUSION_TYPE_STRICT = 2, xx.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, xx.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, xx.CULLINGSTRATEGY_STANDARD = 0, xx.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
```

#### 420. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3713-L3714` → after: `L3713-L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3713-L3714) · [Before (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3713-L3714)

```diff
-       Is || (Is = !0, (0, hs.h)("BABYLON.AbstractMesh", us))
-     }(Bs = us.prototype).createOrUpdateSubmeshesOctree ?? (Bs.createOrUpdateSubmeshesOctree = (0, Ms.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Os = us.prototype).getPhysicsImpostor ?? (Os.getPhysicsImpostor = (0, Ms.h)("AbstractMesh", "getPhysicsImpostor")), (As = us … [truncated]
+       mx || (mx = !0, (0, Fx.f)("BABYLON.AbstractMesh", Qx))
+     }(Xx = Qx.prototype).createOrUpdateSubmeshesOctree ?? (Xx.createOrUpdateSubmeshesOctree = (0, Nx.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Ix = Qx.prototype).getPhysicsImpostor ?? (Ix.getPhysicsImpostor = (0, Nx.j)("AbstractMesh", "getPhysicsImpostor")), (jx = Qx … [truncated]
```

#### 421. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3716` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3716) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3716)

```diff
-   42808: (ss, Qs, fs) => {
+   43170: (xx, Hx, Ox) => {
```

#### 422. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3720-L3733` → after: `L3720-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3720-L3733) · [Before (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3720-L3733)

```diff
-     var Ts = fs(39049),
-       ws = fs(39168),
-       Ds = fs(42802),
-       Ks = fs(42534),
-       ls = fs(42679),
-       Fs = fs(42814),
-       vs = fs(42691),
-       Us = fs(42490),
-       Hs = fs(40759),
-       as = fs(42425),
-       Bs = fs(42707),
-       Os = fs(39074),
-       As = fs(42819),
-       Ms = fs(42466);
+     var rx = Ox(39428),
+       Kx = Ox(39555),
+       hx = Ox(43165),
+       cx = Ox(42912),
+       Jx = Ox(43047),
+       tx = Ox(43173),
+       Sx = Ox(43059),
+       Dx = Ox(42853),
+       ox = Ox(41066),
+       ix = Ox(42760),
+       Xx = Ox(43072),
+       Ix = Ox(39456),
+       jx = Ox(43179),
+       Nx = Ox(42811);
```

#### 423. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3739` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3739) · [Before (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3739)

```diff
-         this._boundingBias ? this._boundingBias.RJ(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
+         this._boundingBias ? this._boundingBias.xR(xx) : this._boundingBias = xx.clone(), this._updateBoundingInfo(!0, null)
```

#### 424. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3742)

```diff
-         const Qs = new ys(ys.RandomId(), ss.Rm());
+         const Hx = new Ax(Ax.RandomId(), xx.qL());
```

#### 425. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3753-L3755` → after: `L3753-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3753-L3755) · [Before (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3753-L3755)

```diff
-           minimum: new Ts.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-           maximum: new Ts.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
-         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Qs || Os.c.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
+           minimum: new rx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new rx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Hx || Ix.c.LastCreatedScene, this._scene && (this.id = xx, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 426. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3789` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3789) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3789)

```diff
-         const ws = new Ks.n(this._engine, Qs, ss, {
+         const Kx = new cx.k(this._engine, Hx, xx, {
```

#### 427. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3807` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3807) · [Before (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3807)

```diff
-         if (ws === Ks.n.PositionKind) {
+         if (Kx === cx.k.PositionKind) {
```

#### 428. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3809-L3810` → after: `L3809-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3809-L3810) · [Before (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3809-L3810)

```diff
-           const fs = this._extend && this._extend.minimum || new Ts.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-             ws = this._extend && this._extend.maximum || new Ts.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
+           const Ox = this._extend && this._extend.minimum || new rx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+             Kx = this._extend && this._extend.maximum || new rx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
```

#### 429. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3826` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3826) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3826)

```diff
-         Ts && (Ts.update(Qs), ss === Ks.n.PositionKind && this._updateBoundingInfo(fs, Qs), this._notifyUpdate(ss))
+         rx && (rx.update(Hx), xx === cx.k.PositionKind && this._updateBoundingInfo(Ox, Hx), this._notifyUpdate(xx))
```

#### 430. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3832-L3833` → after: `L3832-L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3832-L3833) · [Before (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3832-L3833)

```diff
-             Qs.hasBoundingInfo ? Qs.XV().reConstruct(this._extend.minimum, this._extend.maximum) : Qs.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
-             const ss = Qs.Zk;
+             Hx.hasBoundingInfo ? Hx.Kw().reConstruct(this._extend.minimum, this._extend.maximum) : Hx.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
+             const xx = Hx.YG;
```

#### 431. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3860` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3860) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3860)

```diff
-         Ts && (0, Ms.g)(Ts, fs.getSize(), fs.type, fs.byteOffset, fs.byteStride, fs.normalized, this._totalVertices, Qs[ss])
+         rx && (0, Nx.h)(rx, Ox.getSize(), Ox.type, Ox.byteOffset, Ox.byteStride, Ox.normalized, this._totalVertices, Hx[xx])
```

#### 432. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3910` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3910) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3910)

```diff
-       BDs(ss, Qs) {
+       thx(xx, Hx) {
```

#### 433. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3940-L3941)

```diff
-           if (!ss && (ss = this.getVerticesData(Ks.n.PositionKind), !ss)) return;
-           this._extend = (0, Bs.g)(ss, 0, this._totalVertices, this.boundingBias, 3)
+           if (!xx && (xx = this.getVerticesData(cx.k.PositionKind), !xx)) return;
+           this._extend = (0, Xx.f)(xx, 0, this._totalVertices, this.boundingBias, 3)
```

#### 434. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3947` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3947) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3947)

```diff
-           fs._buffer.getBuffer() || fs.create(), Qs === Ks.n.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
+           Ox._buffer.getBuffer() || Ox.create(), Hx === cx.k.PositionKind && (this._extend || this._updateExtend(), xx.buildBoundingInfo(this._extend.minimum, this._extend.maximum), xx._createGlobalSubMesh(xx.isUnIndexed), xx._updateBoundingInfo())
```

#### 435. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3968` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3968) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3968)

```diff
-             ss.removePendingData(this), ss.bZ || Hs.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${fs}`)
+             xx.removePendingData(this), xx.pM || ox.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Ox}`)
```

#### 436. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3973` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3973) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3973)

```diff
-         const ss = this.BDs(!1);
+         const xx = this.thx(!1);
```

#### 437. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3981)

```diff
-         const Qs = this.getVerticesData(Ks.n.PositionKind, !1);
+         const Hx = this.getVerticesData(cx.k.PositionKind, !1);
```

#### 438. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3984)

```diff
-           this.setVerticesData(Ks.n.PositionKind, Qs, !1)
+           this.setVerticesData(cx.k.PositionKind, Hx, !1)
```

#### 439. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3986` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3986) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3986)

```diff
-         const fs = this.getVerticesData(Ks.n.NormalKind, !1);
+         const Ox = this.getVerticesData(cx.k.NormalKind, !1);
```

#### 440. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3989)

```diff
-           this.setVerticesData(Ks.n.NormalKind, fs, !1)
+           this.setVerticesData(cx.k.NormalKind, Ox, !1)
```

#### 441. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3997` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3997) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3997)

```diff
-         const ss = this.getVerticesData(Ks.n.PositionKind);
+         const xx = this.getVerticesData(cx.k.PositionKind);
```

#### 442. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L3999` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L3999) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L3999)

```diff
-         for (let Qs = 3 * this._positionsCache.length, fs = this._positionsCache.length; Qs < ss.length; Qs += 3, ++fs) this._positionsCache[fs] = Ts.m.FromArray(ss, Qs);
+         for (let Hx = 3 * this._positionsCache.length, Ox = this._positionsCache.length; Hx < xx.length; Hx += 3, ++Ox) this._positionsCache[Ox] = rx.n.FromArray(xx, Hx);
```

#### 443. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4030)

```diff
-           fs = this.BDs(void 0, !0);
+           Ox = this.thx(void 0, !0);
```

#### 444. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4046` → after: `L4046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4046) · [Before (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4046)

```diff
-           let as = this._totalVertices;
+           let ix = this._totalVertices;
```

#### 445. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4049` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4049) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4049)

```diff
-             ss = fs instanceof Array ? 4 * fs.length : fs.byteLength, as = ss / Us
+             xx = Ox instanceof Array ? 4 * Ox.length : Ox.byteLength, ix = xx / Dx
```

#### 446. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4051-L4052` → after: `L4051-L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4051-L4052) · [Before (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4051-L4052)

```diff
-           const Bs = (0, Ms.r)(fs, ls, Fs, vs, Us, as, !0),
-             Os = new Ks.n(this._engine, Bs, Ts, {
+           const Xx = (0, Nx.w)(Ox, Jx, tx, Sx, Dx, ix, !0),
+             Ix = new cx.k(this._engine, Xx, rx, {
```

#### 447. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4063` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4063) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4063)

```diff
-           Qs.setVerticesBuffer(Os, as)
+           Hx.setVerticesBuffer(Ix, ix)
```

#### 448. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4066` → after: `L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4066) · [Before (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4066)

```diff
-         return Qs._boundingInfo = new vs.b(this._extend.minimum, this._extend.maximum), Qs
+         return Hx._boundingInfo = new Sx.c(this._extend.minimum, this._extend.maximum), Hx
```

#### 449. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4070` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4070) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4070)

```diff
-         return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, as.d && as.d.HasTags(this) && (ss.tags = as.d.GetTags(this)), ss
+         return xx.id = this.id, xx.uniqueId = this.uniqueId, xx.updatable = this._updatable, ix.e && ix.e.HasTags(this) && (xx.tags = ix.e.GetTags(this)), xx
```

#### 450. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4073` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4073) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4073)

```diff
-         return Array.isArray(ss) ? ss : Array.prototype.slice.call(ss)
+         return Array.isArray(xx) ? xx : Array.prototype.slice.call(xx)
```

#### 451. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4081` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4081) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4081)

```diff
-         return this.isVerticesDataPresent(Ks.n.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Ks.n.PositionKind)), this.isVertexBufferUpdatable(Ks.n.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Ks.n.NormalKind) && (ss.norma … [truncated]
+         return this.isVerticesDataPresent(cx.k.PositionKind) && (xx.positions = this._toNumberArray(this.getVerticesData(cx.k.PositionKind)), this.isVertexBufferUpdatable(cx.k.PositionKind) && (xx.positionsUpdatable = !0)), this.isVerticesDataPresent(cx.k.NormalKind) && (xx.norma … [truncated]
```

#### 452. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4088` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4088) · [Before (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4088)

```diff
-         return Us.k.RandomId()
+         return Dx.h.RandomId()
```

#### 453. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4096` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4096) · [Before (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4096)

```diff
-         const fs = Qs.Rm(),
+         const Ox = Hx.qL(),
```

#### 454. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4106` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4106) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4106)

```diff
-             Qs.setVerticesData(Ks.n.PositionKind, Ts, !1)
+             Hx.setVerticesData(cx.k.PositionKind, rx, !1)
```

#### 455. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4110` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4110) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4110)

```diff
-             Qs.setVerticesData(Ks.n.NormalKind, Ts, !1)
+             Hx.setVerticesData(cx.k.NormalKind, rx, !1)
```

#### 456. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4114` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4114) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4114)

```diff
-             Qs.setVerticesData(Ks.n.TangentKind, Ts, !1)
+             Hx.setVerticesData(cx.k.TangentKind, rx, !1)
```

#### 457. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4118` → after: `L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4118) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4118)

```diff
-             if (As.b)
+             if (jx.c)
```

#### 458. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4120` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4120) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4120)

```diff
-             Qs.setVerticesData(Ks.n.UVKind, Ts, !1)
+             Hx.setVerticesData(cx.k.UVKind, rx, !1)
```

#### 459. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4124` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4124) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4124)

```diff
-             if (As.b)
+             if (jx.c)
```

#### 460. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4126` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4126) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4126)

```diff
-             Qs.setVerticesData(Ks.n.UV2Kind, Ts, !1)
+             Hx.setVerticesData(cx.k.UV2Kind, rx, !1)
```

#### 461. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4130` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4130) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4130)

```diff
-             if (As.b)
+             if (jx.c)
```

#### 462. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4132` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4132) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4132)

```diff
-             Qs.setVerticesData(Ks.n.UV3Kind, Ts, !1)
+             Hx.setVerticesData(cx.k.UV3Kind, rx, !1)
```

#### 463. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4136` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4136) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4136)

```diff
-             if (As.b)
+             if (jx.c)
```

#### 464. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4138` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4138) · [Before (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4138)

```diff
-             Qs.setVerticesData(Ks.n.UV4Kind, Ts, !1)
+             Hx.setVerticesData(cx.k.UV4Kind, rx, !1)
```

#### 465. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4142` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4142) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4142)

```diff
-             if (As.b)
+             if (jx.c)
```

#### 466. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4144` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4144) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4144)

```diff
-             Qs.setVerticesData(Ks.n.UV5Kind, Ts, !1)
+             Hx.setVerticesData(cx.k.UV5Kind, rx, !1)
```

#### 467. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4148` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4148) · [Before (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4148)

```diff
-             if (As.b)
+             if (jx.c)
```

#### 468. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4150` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4150) · [Before (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4150)

```diff
-             Qs.setVerticesData(Ks.n.UV6Kind, Ts, !1)
+             Hx.setVerticesData(cx.k.UV6Kind, rx, !1)
```

#### 469. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4154` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4154) · [Before (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4154)

```diff
-             Qs.setVerticesData(Ks.n.ColorKind, Ts, !1, fs.colorsAttrDesc.stride)
+             Hx.setVerticesData(cx.k.ColorKind, rx, !1, Ox.colorsAttrDesc.stride)
```

#### 470. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4163` → after: `L4163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4163) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4163)

```diff
-             Qs.setVerticesData(Ks.n.MatricesIndicesKind, ws, !1)
+             Hx.setVerticesData(cx.k.MatricesIndicesKind, Kx, !1)
```

#### 471. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4172` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4172) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4172)

```diff
-             Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, ws, !1)
+             Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, Kx, !1)
```

#### 472. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4176` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4176) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4176)

```diff
-             Qs.setVerticesData(Ks.n.MatricesWeightsKind, Ts, !1)
+             Hx.setVerticesData(cx.k.MatricesWeightsKind, rx, !1)
```

#### 473. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4184` → after: `L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4184) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4184)

```diff
-             Qs.Zk = [];
+             Hx.YG = [];
```

#### 474. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4191) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4191)

```diff
-               ls.c.AddToMesh(fs, ws, Ds, Ks, Fs, Qs)
+               Jx.e.AddToMesh(Ox, Kx, hx, cx, tx, Hx)
```

#### 475. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4195-L4196` → after: `L4195-L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4195-L4196) · [Before (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4195-L4196)

```diff
-           if (Qs.setVerticesData(Ks.n.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), Qs.setVerticesData(Ks.n.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && Qs.setVerticesData(Ks.n.TangentKind, ss.tangents, ss. … [truncated]
-             if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, Qs.setVerticesData(Ks.n.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
+           if (Hx.setVerticesData(cx.k.PositionKind, xx.positions, xx.positions._updatable || xx.positionsUpdatable), Hx.setVerticesData(cx.k.NormalKind, xx.normals, xx.normals._updatable || xx.normalsUpdatable), xx.tangents && Hx.setVerticesData(cx.k.TangentKind, xx.tangents, xx. … [truncated]
+             if (xx.matricesIndices._isExpanded || xx.matricesIndicesExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExpanded, Hx.setVerticesData(cx.k.MatricesIndicesKind, xx.matricesIndices, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable);
```

#### 476. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4203` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4203) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4203)

```diff
-               Qs.setVerticesData(Ks.n.MatricesIndicesKind, fs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
+               Hx.setVerticesData(cx.k.MatricesIndicesKind, Ox, xx.matricesIndices._updatable || xx.matricesIndicesUpdatable)
```

#### 477. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4205` → after: `L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4205) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4205)

```diff
-             if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable ||  … [truncated]
+             if (xx.matricesIndicesExtraExpanded || xx.matricesIndicesExtra._isExpanded) delete xx.matricesIndices._isExpanded, delete xx.matricesIndicesExtraExpanded, Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, xx.matricesIndicesExtra, xx.matricesIndicesExtra._updatable ||  … [truncated]
```

#### 478. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4212-L4213` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4212-L4213) · [Before (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4212-L4213)

```diff
-               Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, fs, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
-             } ss.matricesWeights && (ys._CleanMatricesWeights(ss, Qs), Qs.setVerticesData(Ks.n.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && Qs.setVerticesData(Ks.n.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matric … [truncated]
+               Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, Ox, xx.matricesIndicesExtra._updatable || xx.matricesIndicesExtraUpdatable)
+             } xx.matricesWeights && (Ax._CleanMatricesWeights(xx, Hx), Hx.setVerticesData(cx.k.MatricesWeightsKind, xx.matricesWeights, xx.matricesWeights._updatable)), xx.matricesWeightsExtra && Hx.setVerticesData(cx.k.MatricesWeightsExtraKind, xx.matricesWeightsExtra, xx.matric … [truncated]
```

#### 479. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4215-L4219` → after: `L4215-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4215-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4215-L4219) · [Before (L4215-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4215-L4219)

```diff
-         if (ss.Zk) {
-           Qs.Zk = [];
-           for (let fs = 0; fs < ss.Zk.length; fs++) {
-             const Ts = ss.Zk[fs];
-             ls.c.AddToMesh(Ts.materialIndex, Ts.verticesStart, Ts.verticesCount, Ts.indexStart, Ts.indexCount, Qs)
+         if (xx.YG) {
+           Hx.YG = [];
+           for (let Ox = 0; Ox < xx.YG.length; Ox++) {
+             const rx = xx.YG[Ox];
+             Jx.e.AddToMesh(rx.materialIndex, rx.verticesStart, rx.verticesCount, rx.indexStart, rx.indexCount, Hx)
```

#### 480. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4226` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4226) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4226)

```diff
-         if (!Fs.b.CleanBoneMatrixWeights) return;
+         if (!tx.e.CleanBoneMatrixWeights) return;
```

#### 481. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4230` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4230) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4230)

```diff
-           const fs = Qs.Rm().getLastSkeletonById(ss.skeletonId);
+           const Ox = Hx.qL().getLastSkeletonById(xx.skeletonId);
```

#### 482. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4234-L4235` → after: `L4234-L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4234-L4235) · [Before (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4234-L4235)

```diff
-         const ws = Qs.getVerticesData(Ks.n.MatricesIndicesKind),
-           Ds = Qs.getVerticesData(Ks.n.MatricesIndicesExtraKind),
+         const Kx = Hx.getVerticesData(cx.k.MatricesIndicesKind),
+           hx = Hx.getVerticesData(cx.k.MatricesIndicesExtraKind),
```

#### 483. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4259` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4259) · [Before (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4259)

```diff
-         Qs.setVerticesData(Ks.n.MatricesIndicesKind, ws), ss.matricesWeightsExtra && Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, Ds)
+         Hx.setVerticesData(cx.k.MatricesIndicesKind, Kx), xx.matricesWeightsExtra && Hx.setVerticesData(cx.k.MatricesIndicesExtraKind, hx)
```

#### 484. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4263` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4263) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4263)

```diff
-         return ws._loadedUniqueId = ss.uniqueId, as.d && as.d.AddTagsTo(ws, ss.tags), ss.delayLoadingFile ? (ws.delayLoadState = 4, ws.delayLoadingFile = fs + ss.delayLoadingFile, ws._boundingInfo = new vs.b(Ts.m.FromArray(ss.boundingBoxMinimum), Ts.m.FromArray(ss.boundingBoxMaxi … [truncated]
+         return Kx._loadedUniqueId = xx.uniqueId, ix.e && ix.e.AddTagsTo(Kx, xx.tags), xx.delayLoadingFile ? (Kx.delayLoadState = 4, Kx.delayLoadingFile = Ox + xx.delayLoadingFile, Kx._boundingInfo = new Sx.c(rx.n.FromArray(xx.boundingBoxMinimum), rx.n.FromArray(xx.boundingBoxMaxi … [truncated]
```

#### 485. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4267) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4267)

```diff
-   42851: (ss, Qs, fs) => {
+   43212: (xx, Hx, Ox) => {
```

#### 486. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4269-L4270` → after: `L4269-L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4269-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4269-L4270) · [Before (L4269-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4269-L4270)

```diff
-       b: () => Hs,
-       d: () => Os
+       c: () => ox,
+       e: () => Ix
```

#### 487. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4272-L4280` → after: `L4272-L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4272-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4272-L4280) · [Before (L4272-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4272-L4280)

```diff
-     var Ts = fs(39049),
-       ws = fs(40759),
-       Ds = fs(42825),
-       Ks = fs(42789),
-       ls = fs(40750),
-       Fs = fs(42834),
-       vs = fs(42534),
-       Us = fs(39095);
-     class Hs extends Ds.d {
+     var rx = Ox(39428),
+       Kx = Ox(41066),
+       hx = Ox(43186),
+       cx = Ox(43156),
+       Jx = Ox(41062),
+       tx = Ox(43190),
+       Sx = Ox(42912),
+       Dx = Ox(39478);
+     class ox extends hx.e {
```

#### 488. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4282)

```diff
-         super(ss, Qs.Rm()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Qs.LQs(this), this._sourceMesh = Qs, this._unIndexed = Qs._unIndexed, this.position.RJ(Qs.position), this.rotation.RJ(Qs.rotation), this.cH.RJ(Qs.cH), Qs.rotationQuaternion && (this … [truncated]
+         super(xx, Hx.qL()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Hx.dHx(this), this._sourceMesh = Hx, this._unIndexed = Hx._unIndexed, this.position.xR(Hx.position), this.rotation.xR(Hx.rotation), this.Co.xR(Hx.Co), Hx.rotationQuaternion && (this … [truncated]
```

#### 489. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4286)

```diff
-           const ss = Qs.XV();
+           const xx = Hx.Kw();
```

#### 490. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4304` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4304) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4304)

```diff
-         this._sourceMesh?.receiveShadows !== ss && ws.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
+         this._sourceMesh?.receiveShadows !== xx && Kx.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
```

#### 491. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4310` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4310) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4310)

```diff
-         this._sourceMesh?.material !== ss && ws.e.Warn("Setting material on an instanced mesh has no effect")
+         this._sourceMesh?.material !== xx && Kx.d.Warn("Setting material on an instanced mesh has no effect")
```

#### 492. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4316` → after: `L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4316) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4316)

```diff
-         this._sourceMesh?.visibility !== ss && ws.e.Warn("Setting visibility on an instanced mesh has no effect")
+         this._sourceMesh?.visibility !== xx && Kx.d.Warn("Setting visibility on an instanced mesh has no effect")
```

#### 493. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4322)

```diff
-         this._sourceMesh?.skeleton !== ss && ws.e.Warn("Setting skeleton on an instanced mesh has no effect")
+         this._sourceMesh?.skeleton !== xx && Kx.d.Warn("Setting skeleton on an instanced mesh has no effect")
```

#### 494. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4328` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4328) · [Before (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4328)

```diff
-         this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && ws.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
+         this._sourceMesh && xx !== this._sourceMesh.renderingGroupId && Kx.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
```

#### 495. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4334` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4334) · [Before (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4334)

```diff
-         this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && ws.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
+         this._sourceMesh && xx !== this._sourceMesh.meshBlendingTag && Kx.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
```

#### 496. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4342` → after: `L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4342) · [Before (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4342)

```diff
-       get zFs() {
+       get mtx() {
```

#### 497. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4365` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4365) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4365)

```diff
-         return this.zFs && this.zFs.setVerticesData(ss, Qs, fs, Ts), this.zFs
+         return this.mtx && this.mtx.setVerticesData(xx, Hx, Ox, rx), this.mtx
```

#### 498. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4368` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4368) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4368)

```diff
-         return this.zFs && this.zFs.updateVerticesData(ss, Qs, fs, Ts), this.zFs
+         return this.mtx && this.mtx.updateVerticesData(xx, Hx, Ox, rx), this.mtx
```

#### 499. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4372` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4372) · [Before (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4372)

```diff
-         return this.zFs && this.zFs.setIndices(ss, Qs), this.zFs
+         return this.mtx && this.mtx.setIndices(xx, Hx), this.mtx
```

#### 500. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4377-L4378` → after: `L4377-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4377-L4378) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4377-L4378)

```diff
-       BDs() {
-         return this._sourceMesh.BDs()
+       thx() {
+         return this._sourceMesh.thx()
```

#### 501. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4386-L4387` → after: `L4386-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4386-L4387) · [Before (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4386-L4387)

```diff
-         if (this.hasBoundingInfo && this.XV().isLocked) return this;
-         ss = "object" === typeof Qs ? Qs : {
+         if (this.hasBoundingInfo && this.Kw().isLocked) return this;
+         xx = "object" === typeof Hx ? Hx : {
```

#### 502. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4392` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4392) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4392)

```diff
-         return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, vs.n.PositionKind), Ts), this
+         return this._refreshBoundingInfo(this._sourceMesh._getData(xx, null, Sx.k.PositionKind), rx), this
```

#### 503. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4398` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4398) · [Before (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4398)

```diff
-         if (super._activate(ss, Qs), this._sourceMesh.Zk || ws.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+         if (super._activate(xx, Hx), this._sourceMesh.YG || Kx.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
```

#### 504. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4410-L4411` → after: `L4410-L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4410-L4411) · [Before (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4410-L4411)

```diff
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Fs.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new Ts.c);
+         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== tx.i.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
+           this._billboardWorldMatrix || (this._billboardWorldMatrix = new rx.b);
```

#### 505. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4413) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4413)

```diff
-           return this._currentLOD._masterMesh = this, Ts.i.rO[7].RJ(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.RJ(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.RJ(Ts.i.rO[7]), this._currentLOD._masterMesh = … [truncated]
+           return this._currentLOD._masterMesh = this, rx.j.hj[7].xR(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.xR(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.xR(rx.j.hj[7]), this._currentLOD._masterMesh = … [truncated]
```

#### 506. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4422` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4422) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4422)

```diff
-         const Qs = this.zFs.getLODLevels();
+         const Hx = this.mtx.getLODLevels();
```

#### 507. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4424-L4426` → after: `L4424-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4424-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4424-L4426) · [Before (L4424-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4424-L4426)

```diff
-           const Qs = this.XV();
-           this._currentLOD = this.zFs.getLOD(ss, Qs.NFs)
-         } else this._currentLOD = this.zFs;
+           const Hx = this.Kw();
+           this._currentLOD = this.mtx.getLOD(xx, Hx.Dtx)
+         } else this._currentLOD = this.mtx;
```

#### 508. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4430)

```diff
-         return this.zFs._preActivateForIntermediateRendering(ss)
+         return this.mtx._preActivateForIntermediateRendering(xx)
```

#### 509. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4433-L4434` → after: `L4433-L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4433-L4434) · [Before (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4433-L4434)

```diff
-         if (this.releaseSubMeshes(), this._sourceMesh.Zk)
-           for (let ss = 0; ss < this._sourceMesh.Zk.length; ss++) this._sourceMesh.Zk[ss].clone(this, this._sourceMesh);
+         if (this.releaseSubMeshes(), this._sourceMesh.YG)
+           for (let xx = 0; xx < this._sourceMesh.YG.length; xx++) this._sourceMesh.YG[xx].clone(this, this._sourceMesh);
```

#### 510. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4441) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4441)

```diff
-         return this.hasBoundingInfo ? this.XV().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+         return this.hasBoundingInfo ? this.Kw().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 511. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4447-L4449` → after: `L4447-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4447-L4449) · [Before (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4447-L4449)

```diff
-         if (ls.e.DeepCopy(this, Ts, ["name", "Zk", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "zFs", "wV", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "EFs", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
-           for (let ws = 0; ws < this.Rm().meshes.length; ws++) {
-             const ss = this.Rm().meshes[ws];
+         if (Jx.d.DeepCopy(this, rx, ["name", "YG", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "mtx", "HV", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Qtx", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
+           for (let Kx = 0; Kx < this.qL().meshes.length; Kx++) {
+             const xx = this.qL().meshes[Kx];
```

#### 512. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4456)

```diff
-         this._sourceMesh.tQs(this), super.dispose(ss, Qs)
+         this._sourceMesh.bHx(this), super.dispose(xx, Hx)
```

#### 513. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4471` → after: `L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4471) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4471)

```diff
-     let as = !1;
+     let ix = !1;
```

#### 514. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4482)

```diff
-       as || (as = !0, Ks.d._instancedMeshFactory = (ss, Qs) => {
+       ix || (ix = !0, cx.c._instancedMeshFactory = (xx, Hx) => {
```

#### 515. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4484-L4486` → after: `L4484-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4484-L4486) · [Before (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4484-L4486)

```diff
-         if (Qs.YV) {
-           fs.YV = {};
-           for (const ss in Qs.YV) fs.YV[ss] = Qs.YV[ss]
+         if (Hx.yV) {
+           Ox.yV = {};
+           for (const xx in Hx.yV) Ox.yV[xx] = Hx.yV[xx]
```

#### 516. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4489-L4492` → after: `L4489-L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4489-L4492) · [Before (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4489-L4492)

```diff
-       }, Ks.d.prototype.zV = function(ss, Qs) {
-         if (!this.YV) {
-           this.YV = {};
-           for (const ss of this.instances) ss.YV = {}
+       }, cx.c.prototype.wV = function(xx, Hx) {
+         if (!this.yV) {
+           this.yV = {};
+           for (const xx of this.instances) xx.yV = {}
```

#### 517. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4499-L4500` → after: `L4499-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4499-L4500) · [Before (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4499-L4500)

```diff
-           vertexArrayObjects: this.tO().getCaps().vertexArrayObject ? {} : void 0
-         }), this.YV[ss] = null, this._userInstancedBuffersStorage.strides[ss] = Qs;
+           vertexArrayObjects: this.rj().getCaps().vertexArrayObject ? {} : void 0
+         }), this.yV[xx] = null, this._userInstancedBuffersStorage.strides[xx] = Hx;
```

#### 518. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4507) · [Before (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4507)

```diff
-         for (const Ts of this.instances) Ts.YV[ss] = null;
+         for (const rx of this.instances) rx.yV[xx] = null;
```

#### 519. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4509) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4509)

```diff
-       }, Ks.d.prototype._processInstancedBuffers = function(ss, Qs) {
+       }, cx.c.prototype._processInstancedBuffers = function(xx, Hx) {
```

#### 520. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4524-L4525` → after: `L4524-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4524-L4525) · [Before (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4524-L4525)

```diff
-         Qs && (Bs(this.YV, ls, Fs, Ks, Us), Us += Ts);
-         for (let vs = 0; vs < ws; vs++) Bs(ss[vs].YV, ls, Fs, Ks, Us), Us += Ts;
+         Hx && (Xx(this.yV, Jx, tx, cx, Dx), Dx += rx);
+         for (let Sx = 0; Sx < Kx; Sx++) Xx(xx[Sx].yV, Jx, tx, cx, Dx), Dx += rx;
```

#### 521. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4527-L4528` → after: `L4527-L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4527-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4527-L4528) · [Before (L4527-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4527-L4528)

```diff
-           as = fs.vertexBuffers;
-         this._instanceDataStorage.useMonoDataStorageRenderPass || (Hs = this._instanceDataStorage.engine.currentRenderPassId, fs.renderPasses || (fs.renderPasses = {}), fs.renderPasses[Hs] || (fs.renderPasses[Hs] = {}), as = fs.renderPasses[Hs]);
+           ix = Ox.vertexBuffers;
+         this._instanceDataStorage.useMonoDataStorageRenderPass || (ox = this._instanceDataStorage.engine.currentRenderPassId, Ox.renderPasses || (Ox.renderPasses = {}), Ox.renderPasses[ox] || (Ox.renderPasses[ox] = {}), ix = Ox.renderPasses[ox]);
```

#### 522. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4531` → after: `L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4531) · [Before (L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4531)

```diff
-         for (let vs = 0; !As && vs < ls.length; vs++) As = !as[ls[vs]];
+         for (let Sx = 0; !jx && Sx < Jx.length; Sx++) jx = !ix[Jx[Sx]];
```

#### 523. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4534` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4534) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4534)

```diff
-         const Ms = new vs.c(this.tO(), Ks, !0, Ts, !1, !0);
+         const Nx = new Sx.b(this.rj(), cx, !0, rx, !1, !0);
```

#### 524. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4538` → after: `L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4538) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4538)

```diff
-           Qs.hashCode += Qs.byteOffset * 2 ** 24, as[ss] = Qs
+           Hx.hashCode += Hx.byteOffset * 2 ** 24, ix[xx] = Hx
```

#### 525. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4544` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4544) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4544)

```diff
-       }, Ks.d.prototype._invalidateInstanceVertexArrayObject = function() {
+       }, cx.c.prototype._invalidateInstanceVertexArrayObject = function() {
```

#### 526. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4546` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4546) · [Before (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4546)

```diff
-           for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.tO().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
+           for (const xx in this._userInstancedBuffersStorage.vertexArrayObjects) this.rj().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[xx]);
```

#### 527. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4549) · [Before (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4549)

```diff
-       }, Ks.d.prototype._disposeInstanceSpecificData = function() {
+       }, cx.c.prototype._disposeInstanceSpecificData = function() {
```

#### 528. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4552` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4552) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4552)

```diff
-         for (const Qs in this.YV) this._userInstancedBuffersStorage.vertexBuffers[Qs] && this._userInstancedBuffersStorage.vertexBuffers[Qs].dispose();
+         for (const Hx in this.yV) this._userInstancedBuffersStorage.vertexBuffers[Hx] && this._userInstancedBuffersStorage.vertexBuffers[Hx].dispose();
```

#### 529. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4558-L4559` → after: `L4558-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4558-L4559) · [Before (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4558-L4559)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.YV = {}
-       }, (0, Us.h)("BABYLON.InstancedMesh", Hs))
+         this._invalidateInstanceVertexArrayObject(), this.yV = {}
+       }, (0, Dx.f)("BABYLON.InstancedMesh", ox))
```

#### 530. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4562)

```diff
-   42789: (ss, Qs, fs) => {
+   43156: (xx, Hx, Ox) => {
```

#### 531. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4564` → after: `L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4564) · [Before (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4564)

```diff
-       d: () => Ss,
+       c: () => kx,
```

#### 532. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4566` → after: `L4566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4566) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4566)

```diff
-       g: () => gs
+       j: () => Lx
```

#### 533. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4568-L4591` → after: `L4568-L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4568-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4568-L4591) · [Before (L4568-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4568-L4591)

```diff
-     var Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys = fs(39081),
-       es = fs(42490),
-       ns = fs(42441),
-       Ns = fs(40750),
-       cs = fs(42425),
-       Gs = fs(42794),
-       Cs = fs(42593),
-       ks = fs(39049),
-       hs = fs(39168),
-       Zs = fs(42601),
-       Ls = fs(42534),
-       ds = fs(42802),
-       ts = fs(42808),
-       rs = fs(42825),
-       us = fs(42679),
-       Is = fs(42676),
- ... (8 more removed lines; see GitHub link above)
+     var rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax = Ox(39463),
+       fx = Ox(42853),
+       Tx = Ox(42780),
+       ax = Ox(41062),
+       Px = Ox(42760),
+       zx = Ox(43162),
+       Wx = Ox(42986),
+       Yx = Ox(39428),
+       Fx = Ox(39555),
+       ux = Ox(42989),
+       dx = Ox(42912),
+       Gx = Ox(43165),
+       bx = Ox(43170),
+       Mx = Ox(43186),
+       Qx = Ox(43047),
+       mx = Ox(43039),
+ ... (8 more added lines; see GitHub link above)
```

#### 534. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4630` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4630) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4630)

```diff
-     class Ss extends rs.d {
+     class kx extends Mx.e {
```

#### 535. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4644` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4644) · [Before (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4644)

```diff
-         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Ls.n.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== xx && (xx && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(dx.k.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 536. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4647` → after: `L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4647) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4647)

```diff
-         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new ys.e), this._internalMeshDataInfo._onBeforeRenderObservable
+         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Ax.c), this._internalMeshDataInfo._onBeforeRenderObservable
```

#### 537. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4650` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4650) · [Before (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4650)

```diff
-         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new ys.e), this._internalMeshDataInfo._onBeforeBindObservable
+         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Ax.c), this._internalMeshDataInfo._onBeforeBindObservable
```

#### 538. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4653` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4653) · [Before (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4653)

```diff
-         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new ys.e), this._internalMeshDataInfo._onAfterRenderObservable
+         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Ax.c), this._internalMeshDataInfo._onAfterRenderObservable
```

#### 539. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4656` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4656) · [Before (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4656)

```diff
-         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new ys.e), this._internalMeshDataInfo._onBetweenPassObservable
+         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Ax.c), this._internalMeshDataInfo._onBetweenPassObservable
```

#### 540. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4659` → after: `L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4659) · [Before (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4659)

```diff
-         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new ys.e), this._internalMeshDataInfo._onBeforeDrawObservable
+         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Ax.c), this._internalMeshDataInfo._onBeforeDrawObservable
```

#### 541. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4664` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4664) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4664)

```diff
-       get EFs() {
+       get Qtx() {
```

#### 542. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4744-L4745` → after: `L4744-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4744-L4745) · [Before (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4744-L4745)

```diff
-         const ws = this.Rm();
-         if (ss._geometry && ss._geometry.applyToMesh(this), Ns.e.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "EFs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+         const Kx = this.qL();
+         if (xx._geometry && xx._geometry.applyToMesh(this), ax.d.DeepCopy(xx, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Qtx", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
```

#### 543. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4749) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4749)

```diff
-         if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, cs.d && cs.d.HasTags(ss) && cs.d.AddTagsTo(this, cs.d.GetTags(ss, !0)), this … [truncated]
+         if (xx.metadata && xx.metadata.clone ? this.metadata = xx.metadata.clone() : this.metadata = xx.metadata, this._internalMetadata = xx._internalMetadata, this.meshBlendingTag = xx.meshBlendingTag, Px.e && Px.e.HasTags(xx) && Px.e.AddTagsTo(this, Px.e.GetTags(xx, !0)), this … [truncated]
```

#### 544. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4756` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4756) · [Before (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4756)

```diff
-         if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, Es.d)(ws.getPhysicsEngine)) {
+         if (xx.morphTargetManager && (this.morphTargetManager = xx.morphTargetManager), (0, Rx.c)(Kx.getPhysicsEngine)) {
```

#### 545. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4764-L4765` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4764-L4765) · [Before (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4764-L4765)

```diff
-         for (let Ds = 0; Ds < ws.Lk.length; Ds++) {
-           const Qs = ws.Lk[Ds];
+         for (let hx = 0; hx < Kx.QG.length; hx++) {
+           const Hx = Kx.QG[hx];
```

#### 546. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4768` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4768) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4768)

```diff
-         if (this.skeleton = ss.skeleton, Ts && (ss._thinInstanceDataStorage.matrixData ? (this.VQs("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss … [truncated]
+         if (this.skeleton = xx.skeleton, rx && (xx._thinInstanceDataStorage.matrixData ? (this.RHx("matrix", new Float32Array(xx._thinInstanceDataStorage.matrixData), 16, !xx._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = xx … [truncated]
```

#### 547. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4770` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4770) · [Before (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4770)

```diff
-           for (const ss in Qs.data) this.VQs(ss, new Float32Array(Qs.data[ss]), Qs.strides[ss], !Qs.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = Qs.sizes[ss]
+           for (const xx in Hx.data) this.RHx(xx, new Float32Array(Hx.data[xx]), Hx.strides[xx], !Hx.vertexBuffers?.[xx]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[xx] = Hx.sizes[xx]
```

#### 548. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4780` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4780) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4780)

```diff
-         super(ss, fs), this._internalMeshDataInfo = new Ps, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Rs, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+         super(xx, Ox), this._internalMeshDataInfo = new gx, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Zx, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
```

#### 549. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4788)

```diff
-         ws && this._copySource(ws, Ds, Ks, ls), null !== Qs && (this.parent = Qs), this._instanceDataStorage.hardwareInstancedRendering = this.tO().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
+         Kx && this._copySource(Kx, hx, cx, Jx), null !== Hx && (this.parent = Hx), this._instanceDataStorage.hardwareInstancedRendering = this.rj().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = xx => {
```

#### 550. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4792)

```diff
-         }, this.onMeshReadyObservable = new ys.e(this._internalMeshDataInfo._onMeshReadyObserverAdded), ws && ws.onClonedObservable.notifyObservers(this)
+         }, this.onMeshReadyObservable = new Ax.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), Kx && Kx.onClonedObservable.notifyObservers(this)
```

#### 551. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4799-L4800` → after: `L4799-L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4799-L4800) · [Before (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4799-L4800)

```diff
-         Ts.parent = ss || this.parent, Ts.position = this.position.clone(), Ts.cH = this.cH.clone(), this.rotationQuaternion ? Ts.rotationQuaternion = this.rotationQuaternion.clone() : Ts.rotation = this.rotation.clone(), fs && fs(this, Ts);
-         for (const ws of this.getChildTransformNodes(!0)) "InstancedMesh" === ws.getClassName() && "Mesh" === Ts.getClassName() && ws.zFs === this ? ws.instantiateHierarchy(Ts, {
+         rx.parent = xx || this.parent, rx.position = this.position.clone(), rx.Co = this.Co.clone(), this.rotationQuaternion ? rx.rotationQuaternion = this.rotationQuaternion.clone() : rx.rotation = this.rotation.clone(), Ox && Ox(this, rx);
+         for (const Kx of this.getChildTransformNodes(!0)) "InstancedMesh" === Kx.getClassName() && "Mesh" === rx.getClassName() && Kx.mtx === this ? Kx.instantiateHierarchy(rx, {
```

#### 552. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4818-L4819)

```diff
-             const ss = this.BDs(),
-               fs = this.getVerticesData(Ls.n.PositionKind);
+             const xx = this.thx(),
+               Ox = this.getVerticesData(dx.k.PositionKind);
```

#### 553. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4836` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4836) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4836)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((Qs, fs) => Qs.distanceOrScreenCoverage < fs.distanceOrScreenCoverage ? ss : Qs.distanceOrScreenCoverage > fs.distanceOrScreenCoverage ? -ss : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((Hx, Ox) => Hx.distanceOrScreenCoverage < Ox.distanceOrScreenCoverage ? xx : Hx.distanceOrScreenCoverage > Ox.distanceOrScreenCoverage ? -xx : 0))
```

#### 554. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4839` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4839) · [Before (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4839)

```diff
-         if (Qs && Qs._masterMesh) return is.e.Warn("You cannot use a mesh as LOD level twice"), this;
+         if (Hx && Hx._masterMesh) return px.d.Warn("You cannot use a mesh as LOD level twice"), this;
```

#### 555. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4859-L4860` → after: `L4859-L4860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4859-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4859-L4860) · [Before (L4859-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4859-L4860)

```diff
-         const Ts = Qs || this.XV().NFs,
-           ws = ss.mode === Cs.b.ORTHOGRAPHIC_CAMERA ? ss.minZ : Ts.centerWorld.subtract(ss.globalPosition).length();
+         const rx = Hx || this.Kw().Dtx,
+           Kx = xx.mode === Wx.d.ORTHOGRAPHIC_CAMERA ? xx.minZ : rx.centerWorld.subtract(xx.globalPosition).length();
```

#### 556. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4925-L4926` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4925-L4926) · [Before (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4925-L4926)

```diff
-       BDs(ss, Qs) {
-         return this._geometry ? this._geometry.BDs(ss, Qs) : []
+       thx(xx, Hx) {
+         return this._geometry ? this._geometry.thx(xx, Hx) : []
```

#### 557. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4936` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4936) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4936)

```diff
-         if (!this.Zk || 0 === this.Zk.length) return !0;
+         if (!this.YG || 0 === this.YG.length) return !0;
```

#### 558. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4938-L4939` → after: `L4938-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4938-L4939) · [Before (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4938-L4939)

```diff
-         const fs = this.tO(),
-           Ts = this.Rm(),
+         const Ox = this.rj(),
+           rx = this.qL(),
```

#### 559. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4945-L4946` → after: `L4945-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4945-L4946) · [Before (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4945-L4946)

```diff
-             for (const ls of this.Zk) {
-               const ss = ls.pO();
+             for (const Jx of this.YG) {
+               const xx = Jx.Sj();
```

#### 560. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4963-L4964` → after: `L4963-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4963-L4964) · [Before (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4963-L4964)

```diff
-                 for (const Qs of this.Zk)
-                   if (!ss.isReady(Qs, ws, Qs.pO()?.needAlphaBlendingForMesh(this) ?? !1)) return fs.currentRenderPassId = Ks, !1
+                 for (const Hx of this.YG)
+                   if (!xx.isReady(Hx, Kx, Hx.Sj()?.needAlphaBlendingForMesh(this) ?? !1)) return Ox.currentRenderPassId = cx, !1
```

#### 561. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4994` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L4994) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L4994)

```diff
-           Qs = this.Rm().getRenderId();
+           Hx = this.qL().getRenderId();
```

#### 562. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5010` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5010) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5010)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.IO || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.tj || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 563. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5018-L5019` → after: `L5018-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5018-L5019) · [Before (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5018-L5019)

```diff
-         if (this.hasBoundingInfo && this.XV().isLocked) return this;
-         ss = "object" === typeof Qs ? Qs : {
+         if (this.hasBoundingInfo && this.Kw().isLocked) return this;
+         xx = "object" === typeof Hx ? Hx : {
```

#### 564. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5024)

```diff
-         return this._refreshBoundingInfo(this._getData(ss, null, Ls.n.PositionKind), Ts), this
+         return this._refreshBoundingInfo(this._getData(xx, null, dx.k.PositionKind), rx), this
```

#### 565. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5028-L5030` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5028-L5030) · [Before (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5028-L5030)

```diff
-         if (!Qs || !this.BDs()) return null;
-         if (this.Zk && this.Zk.length > 0) {
-           const fs = this.BDs();
+         if (!Hx || !this.thx()) return null;
+         if (this.YG && this.YG.length > 0) {
+           const Ox = this.thx();
```

#### 566. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5036)

```diff
-             for (const ss of this.Zk) {
+             for (const xx of this.YG) {
```

#### 567. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5046` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5046) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5046)

```diff
-           if (!ws) return this.Zk[0]
+           if (!Kx) return this.YG[0]
```

#### 568. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5048)

```diff
-         return this.releaseSubMeshes(), new us.c(0, 0, Qs, 0, this.getTotalIndices() || (this.isUnIndexed ? Qs : 0), this)
+         return this.releaseSubMeshes(), new Qx.e(0, 0, Hx, 0, this.getTotalIndices() || (this.isUnIndexed ? Hx : 0), this)
```

#### 569. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5057)

```diff
-         for (let ws = 0; ws < ss && !(Ts >= Qs); ws++) us.c.CreateFromIndices(0, Ts, Ts + fs >= Qs ? Qs - Ts : fs, this, void 0, !1), Ts += fs;
+         for (let Kx = 0; Kx < xx && !(rx >= Hx); Kx++) Qx.e.CreateFromIndices(0, rx, rx + Ox >= Hx ? Hx - rx : Ox, this, void 0, !1), rx += Ox;
```

#### 570. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5067` → after: `L5067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5067) · [Before (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5067)

```diff
-           const ws = this.Rm();
+           const Kx = this.qL();
```

#### 571. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5090)

```diff
-         const fs = this.getVerticesData(Ls.n.PositionKind);
+         const Ox = this.getVerticesData(dx.k.PositionKind);
```

#### 572. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5092-L5094` → after: `L5092-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5092-L5094) · [Before (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5092-L5094)

```diff
-         if (ss(fs), this.updateVerticesData(Ls.n.PositionKind, fs, !1, !1), Qs) {
-           const ss = this.BDs(),
-             Qs = this.getVerticesData(Ls.n.NormalKind);
+         if (xx(Ox), this.updateVerticesData(dx.k.PositionKind, Ox, !1, !1), Hx) {
+           const xx = this.thx(),
+             Hx = this.getVerticesData(dx.k.NormalKind);
```

#### 573. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5096)

```diff
-           ds.d.ComputeNormals(fs, ss, Qs), this.updateVerticesData(Ls.n.NormalKind, Qs, !1, !1)
+           Gx.d.ComputeNormals(Ox, xx, Hx), this.updateVerticesData(dx.k.NormalKind, Hx, !1, !1)
```

#### 574. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5110) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5110)

```diff
-         ws || (ws = new ts.d(ts.d.RandomId(), this.Rm(), void 0, void 0, this)), ws.setIndexBuffer(ss, Qs, fs, Ts)
+         Kx || (Kx = new bx.d(bx.d.RandomId(), this.qL(), void 0, void 0, this)), Kx.setIndexBuffer(xx, Hx, Ox, rx)
```

#### 575. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5120` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5120) · [Before (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5120)

```diff
-           const ws = this.Rm();
+           const Kx = this.qL();
```

#### 576. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5135)

```diff
-         const ws = this.Rm().tO();
+         const Kx = this.qL().rj();
```

#### 577. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5138` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5138) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5138)

```diff
-           if (this._getRenderingFillMode(fs) === Is.c.WireFrameFillMode) Ds = ss._getLinesIndexBuffer(this.BDs(), ws);
+           if (this._getRenderingFillMode(Ox) === mx.b.WireFrameFillMode) hx = xx._getLinesIndexBuffer(this.thx(), Kx);
```

#### 578. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5141)

```diff
-           case Is.c.PointFillMode:
+           case mx.b.PointFillMode:
```

#### 579. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5144-L5145` → after: `L5144-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5144-L5145) · [Before (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5144-L5145)

```diff
-           case Is.c.WireFrameFillMode:
-             Ds = ss._getLinesIndexBuffer(this.BDs(), ws);
+           case mx.b.WireFrameFillMode:
+             hx = xx._getLinesIndexBuffer(this.thx(), Kx);
```

#### 580. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5148)

```diff
-           case Is.c.TriangleFillMode:
+           case mx.b.TriangleFillMode:
```

#### 581. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5168` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5168) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5168)

```diff
-         const Ts = this.Rm().tO(),
+         const rx = this.qL().rj(),
```

#### 582. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5171) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5171)

```diff
-         return this._unIndexed && Qs !== Is.c.WireFrameFillMode || Qs == Is.c.PointFillMode ? Ts.drawArraysType(Qs, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || fs) : Qs == Is.c.WireFrameFillMode ? Ts.drawElementsType(Qs, 0, ss._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && Hx !== mx.b.WireFrameFillMode || Hx == mx.b.PointFillMode ? rx.drawArraysType(Hx, xx.verticesStart, xx.verticesCount, this.forcedInstanceCount || Ox) : Hx == mx.b.WireFrameFillMode ? rx.drawElementsType(Hx, 0, xx._linesIndexCount, this.forcedInst … [truncated]
```

#### 583. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5192)

```diff
-         const Ts = this.Rm(),
+         const rx = this.qL(),
```

#### 584. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5211` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5211) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5211)

```diff
-           as = 0,
+           ix = 0,
```

#### 585. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5220-L5222` → after: `L5220-L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5220-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5220-L5222) · [Before (L5220-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5220-L5222)

```diff
-             this._scene.needsPreviousWorldMatrices && (vs.masterMeshPreviousWorldMatrix ? (vs.masterMeshPreviousWorldMatrix.copyToArray(Fs.instancesPreviousData, as), vs.masterMeshPreviousWorldMatrix.RJ(Qs)) : (vs.masterMeshPreviousWorldMatrix = Qs.clone(), vs.masterMeshPreviousW … [truncated]
-             const ss = Qs.aDs();
-             Fs.instancesData[as + 12] = ss[12] - As.x, Fs.instancesData[as + 13] = ss[13] - As.y, Fs.instancesData[as + 14] = ss[14] - As.z, as += 16, Bs++
+             this._scene.needsPreviousWorldMatrices && (Sx.masterMeshPreviousWorldMatrix ? (Sx.masterMeshPreviousWorldMatrix.copyToArray(tx.instancesPreviousData, ix), Sx.masterMeshPreviousWorldMatrix.xR(Hx)) : (Sx.masterMeshPreviousWorldMatrix = Hx.clone(), Sx.masterMeshPreviousW … [truncated]
+             const xx = Hx.Jhx();
+             tx.instancesData[ix + 12] = xx[12] - jx.x, tx.instancesData[ix + 13] = xx[13] - jx.y, tx.instancesData[ix + 14] = xx[14] - jx.z, ix += 16, Xx++
```

#### 586. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5225) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5225)

```diff
-             if (Ss.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.pO()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
+             if (kx.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && xx.Sj()?.needAlphaBlendingForMesh(xx.getRenderingMesh())) {
```

#### 587. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5229)

```diff
-                 fs._distanceToCamera = ks.m.Distance(fs.XV().NFs.centerWorld, ss)
+                 Ox._distanceToCamera = Yx.n.Distance(Ox.Kw().Dtx.centerWorld, xx)
```

#### 588. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5236-L5238` → after: `L5236-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5236-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5236-L5238) · [Before (L5236-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5236-L5238)

```diff
-               fs.copyToArray(Fs.instancesData, as), this._scene.needsPreviousWorldMatrices && (Qs._previousWorldMatrix ? (Qs._previousWorldMatrix.copyToArray(Fs.instancesPreviousData, as), Qs._previousWorldMatrix.RJ(fs)) : (Qs._previousWorldMatrix = fs.clone(), Qs._previousWorldM … [truncated]
-               const Ts = fs.aDs();
-               Fs.instancesData[as + 12] = Ts[12] - As.x, Fs.instancesData[as + 13] = Ts[13] - As.y, Fs.instancesData[as + 14] = Ts[14] - As.z, as += 16, Bs++
+               Ox.copyToArray(tx.instancesData, ix), this._scene.needsPreviousWorldMatrices && (Hx._previousWorldMatrix ? (Hx._previousWorldMatrix.copyToArray(tx.instancesPreviousData, ix), Hx._previousWorldMatrix.xR(Ox)) : (Hx._previousWorldMatrix = Ox.clone(), Hx._previousWorldM … [truncated]
+               const rx = Ox.Jhx();
+               tx.instancesData[ix + 12] = rx[12] - jx.x, tx.instancesData[ix + 13] = rx[13] - jx.y, tx.instancesData[ix + 14] = rx[14] - jx.z, ix += 16, Xx++
```

#### 589. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5244)

```diff
-           if (Us && Us.dispose(), Hs && Hs.dispose(), Us = new Ls.c(Ts, Fs.instancesData, !0, 16, !1, !0), Fs.instancesBuffer = Us, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (Dx && Dx.dispose(), ox && ox.dispose(), Dx = new dx.b(rx, tx.instancesData, !0, 16, !1, !0), tx.instancesBuffer = Dx, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 590. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5249)

```diff
-               vertexArrayObjects: this.tO().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.rj().getCaps().vertexArrayObject ? {} : void 0
```

#### 591. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5256)

```diff
-           ss.world0 = Us.createVertexBuffer("world0", 0, 4), ss.world1 = Us.createVertexBuffer("world1", 4, 4), ss.world2 = Us.createVertexBuffer("world2", 8, 4), ss.world3 = Us.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Hs = new Ls.c(Ts, Fs.i … [truncated]
+           xx.world0 = Dx.createVertexBuffer("world0", 0, 4), xx.world1 = Dx.createVertexBuffer("world1", 4, 4), xx.world2 = Dx.createVertexBuffer("world2", 8, 4), xx.world3 = Dx.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (ox = new dx.b(rx, tx.i … [truncated]
```

#### 592. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5258)

```diff
-         this._processInstancedBuffers(Ks, Os), Ds && void 0 !== ws && (this.Rm()._activeIndices.addCount(ss.indexCount * Bs, !1), Ts._currentDrawContext && (Ts._currentDrawContext.useInstancing = !0), this._bind(ss, Ds, ws), this._draw(ss, ws, Bs)), !this._scene.needsPreviousWorl … [truncated]
+         this._processInstancedBuffers(cx, Ix), hx && void 0 !== Kx && (this.qL()._activeIndices.addCount(xx.indexCount * Xx, !1), rx._currentDrawContext && (rx._currentDrawContext.useInstancing = !0), this._bind(xx, hx, Kx), this._draw(xx, Kx, Xx)), !this._scene.needsPreviousWorl … [truncated]
```

#### 593. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5271)

```diff
-         this.Rm()._activeIndices.addCount(ss.indexCount * ws, !1), Ts._currentDrawContext && (Ts._currentDrawContext.useInstancing = !0), this._bind(ss, fs, Qs), this._draw(ss, Qs, ws), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         this.qL()._activeIndices.addCount(xx.indexCount * Kx, !1), rx._currentDrawContext && (rx._currentDrawContext.useInstancing = !0), this._bind(xx, Ox, Hx), this._draw(xx, Hx, Kx), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 594. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5275-L5276` → after: `L5275-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5275-L5276) · [Before (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5275-L5276)

```diff
-         const Fs = this.Rm(),
-           vs = Fs.tO();
+         const tx = this.qL(),
+           Sx = tx.rj();
```

#### 595. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5327-L5328` → after: `L5327-L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5327-L5328) · [Before (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5327-L5328)

```diff
-         if (this.Zk) {
-           for (let ss = 0; ss < this.Zk.length; ss++) this._getInstancesRenderList(ss);
+         if (this.YG) {
+           for (let xx = 0; xx < this.YG.length; xx++) this._getInstancesRenderList(xx);
```

#### 596. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5341` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5341) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5341)

```diff
-         const Ds = this._scene.tO(),
+         const hx = this._scene.rj(),
```

#### 597. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5345-L5346` → after: `L5345-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5345-L5346) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5345-L5346)

```diff
-           for (let ls = 0; ls < this.Zk.length; ls++) {
-             const ss = this.Zk[ls];
+           for (let Jx = 0; Jx < this.YG.length; Jx++) {
+             const xx = this.YG[Jx];
```

#### 598. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5352-L5353` → after: `L5352-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5352-L5353) · [Before (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5352-L5353)

```diff
-         if (!this.Zk) return this;
-         for (const ss of this.Zk) this.render(ss, !1);
+         if (!this.YG) return this;
+         for (const xx of this.YG) this.render(xx, !1);
```

#### 599. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5357-L5358` → after: `L5357-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5357-L5358) · [Before (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5357-L5358)

```diff
-         const Ts = this.Rm(),
-           ws = Ts.tO();
+         const rx = this.qL(),
+           Kx = rx.rj();
```

#### 600. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5371` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5371) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5371)

```diff
-           as = Fs.hardwareInstancedRendering[ss._id] || Hs.hasThinInstances || !!this._userInstancedBuffersStorage && !ss.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
+           ix = tx.hardwareInstancedRendering[xx._id] || ox.hasThinInstances || !!this._userInstancedBuffersStorage && !xx.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
```

#### 601. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5373)

```diff
-           Os = ss.pO();
+           Ix = xx.Sj();
```

#### 602. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5379-L5380` → after: `L5379-L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5379-L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5379-L5380) · [Before (L5379-L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5379-L5380)

```diff
-             if (!Os.isReadyForSubMesh(this, ss, as)) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this
-           } else if (!Os.isReady(this, as)) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this;
+             if (!Ix.isReadyForSubMesh(this, xx, ix)) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this
+           } else if (!Ix.isReady(this, ix)) return Dx && (Dx.maxZ = Sx, rx.updateTransformMatrix(!0)), this;
```

#### 603. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5389` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5389) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5389)

```diff
-               ws.setAlphaMode(void 0 !== fs ? fs : 2, !1, Qs)
+               Kx.setAlphaMode(void 0 !== Ox ? Ox : 2, !1, Hx)
```

#### 604. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5403)

```diff
-           es = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (es = es === Is.c.ClockWiseSideOrientation ? Is.c.CounterClockWiseSideOrientation : Is.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = es
+           fx = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), xx < 0 && (fx = fx === mx.b.ClockWiseSideOrientation ? mx.b.CounterClockWiseSideOrientation : mx.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = fx
```

#### 605. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5409` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5409) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5409)

```diff
-         this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), as || this._bind(ss, Ms, cs, !1);
+         this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), ix || this._bind(xx, Nx, Px, !1);
```

#### 606. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5413` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5413) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5413)

```diff
-           ps.e._BindAttachmentsForEffect(ws, Ms) && (!Ns.backFaceCulling && Ns.separateCullingPass && (ws.setState(!0, Ns.zOffset, !1, !ns, Ns.cullBackFaces, Ns.stencil, Ns.zOffsetUnits), this._processRendering(this, ss, Ms, cs, Fs, as, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           sx.c._BindAttachmentsForEffect(Kx, Nx) && (!ax.backFaceCulling && ax.separateCullingPass && (Kx.setState(!0, ax.zOffset, !1, !Tx, ax.cullBackFaces, ax.stencil, ax.zOffsetUnits), this._processRendering(this, xx, Nx, Px, tx, ix, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 607. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5415)

```diff
-           ps.e._RestoreAttachments(ws)
+           sx.c._RestoreAttachments(Kx)
```

#### 608. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5427)

```diff
-         const ws = ss.pO();
+         const Kx = xx.Sj();
```

#### 609. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5438)

```diff
-         if (void 0 !== vs && vs !== rs.d.OCCLUSION_TYPE_NONE || !ws._canBindRunFollower(fs, Ts, this, ss, Ks)) return !1;
+         if (void 0 !== Sx && Sx !== Mx.e.OCCLUSION_TYPE_NONE || !Kx._canBindRunFollower(Ox, rx, this, xx, cx)) return !1;
```

#### 610. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5442-L5443` → after: `L5442-L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5442-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5442-L5443) · [Before (L5442-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5442-L5443)

```diff
-         const as = fs.activeCameras?.length ?? 0;
-         (as > 1 && fs.activeCamera === fs.activeCameras[0] || as <= 1) && this._checkOcclusionQuery(!1);
+         const ix = Ox.activeCameras?.length ?? 0;
+         (ix > 1 && Ox.activeCamera === Ox.activeCameras[0] || ix <= 1) && this._checkOcclusionQuery(!1);
```

#### 611. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5453)

```diff
-               Ts.setAlphaMode(void 0 !== ss ? ss : 2, !1, As)
+               rx.setAlphaMode(void 0 !== xx ? xx : 2, !1, jx)
```

#### 612. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5458` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5458) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5458)

```diff
-           ss < 0 && (Qs = Qs === Is.c.ClockWiseSideOrientation ? Is.c.CounterClockWiseSideOrientation : Is.c.ClockWiseSideOrientation), Fs._effectiveSideOrientation = Qs
+           xx < 0 && (Hx = Hx === mx.b.ClockWiseSideOrientation ? mx.b.CounterClockWiseSideOrientation : mx.b.ClockWiseSideOrientation), tx._effectiveSideOrientation = Hx
```

#### 613. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5465)

```diff
-         this.isVerticesDataPresent(Ls.n.MatricesWeightsKind) && (this.isVerticesDataPresent(Ls.n.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(dx.k.MatricesWeightsKind) && (this.isVerticesDataPresent(dx.k.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 614. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5468)

```diff
-         const ss = this.getVerticesData(Ls.n.MatricesWeightsKind),
+         const xx = this.getVerticesData(dx.k.MatricesWeightsKind),
```

#### 615. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5478)

```diff
-         this.setVerticesData(Ls.n.MatricesWeightsKind, ss)
+         this.setVerticesData(dx.k.MatricesWeightsKind, xx)
```

#### 616. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5481-L5482` → after: `L5481-L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5481-L5482) · [Before (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5481-L5482)

```diff
-         const ss = this.getVerticesData(Ls.n.MatricesWeightsExtraKind),
-           Qs = this.getVerticesData(Ls.n.MatricesWeightsKind),
+         const xx = this.getVerticesData(dx.k.MatricesWeightsExtraKind),
+           Hx = this.getVerticesData(dx.k.MatricesWeightsKind),
```

#### 617. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5492)

```diff
-         this.setVerticesData(Ls.n.MatricesWeightsKind, Qs), this.setVerticesData(Ls.n.MatricesWeightsKind, ss)
+         this.setVerticesData(dx.k.MatricesWeightsKind, Hx), this.setVerticesData(dx.k.MatricesWeightsKind, xx)
```

#### 618. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5495-L5496` → after: `L5495-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5495-L5496) · [Before (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5495-L5496)

```diff
-         const ss = this.getVerticesData(Ls.n.MatricesWeightsExtraKind),
-           Qs = this.getVerticesData(Ls.n.MatricesWeightsKind);
+         const xx = this.getVerticesData(dx.k.MatricesWeightsExtraKind),
+           Hx = this.getVerticesData(dx.k.MatricesWeightsKind);
```

#### 619. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5500)

```diff
-           KH: "not skinned"
+           bo: "not skinned"
```

#### 620. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5527-L5529` → after: `L5527-L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5527-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5527-L5529) · [Before (L5527-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5527-L5529)

```diff
-           Us = this.getVerticesData(Ls.n.MatricesIndicesKind),
-           Hs = this.getVerticesData(Ls.n.MatricesIndicesExtraKind);
-         let as = 0;
+           Dx = this.getVerticesData(dx.k.MatricesIndicesKind),
+           ox = this.getVerticesData(dx.k.MatricesIndicesExtraKind);
+         let ix = 0;
```

#### 621. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5533` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5533) · [Before (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5533)

```diff
-             (Qs >= vs || Qs < 0) && as++
+             (Hx >= Sx || Hx < 0) && ix++
```

#### 622. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5537-L5538` → after: `L5537-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5537-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5537-L5538) · [Before (L5537-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5537-L5538)

```diff
-           valid: 0 === ws && 0 === Ks && 0 === as,
-           KH: "Number of Weights = " + fs / 4 + "\nMaximum influences = " + Ds + "\nMissing Weights = " + ws + "\nNot Sorted = " + Ts + "\nNot Normalized = " + Ks + "\nWeightCounts = [" + Fs + "]\nNumber of bones = " + vs + "\nBad Bone Indices = " + as
+           valid: 0 === Kx && 0 === cx && 0 === ix,
+           bo: "Number of Weights = " + Ox / 4 + "\nMaximum influences = " + hx + "\nMissing Weights = " + Kx + "\nNot Sorted = " + rx + "\nNot Normalized = " + cx + "\nWeightCounts = [" + tx + "]\nNumber of bones = " + Sx + "\nBad Bone Indices = " + ix
```

#### 623. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5542) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5542)

```diff
-         const ss = this.Rm();
+         const xx = this.qL();
```

#### 624. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5555)

```diff
-             ss.removePendingData(this), ss.bZ || is.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${fs}`)
+             xx.removePendingData(this), xx.pM || px.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Ox}`)
```

#### 625. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5563` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5563) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5563)

```diff
-         const Qs = this.Rm().materials;
+         const Hx = this.qL().materials;
```

#### 626. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5567)

```diff
-         const Ts = this.Rm().multiMaterials;
+         const rx = this.qL().multiMaterials;
```

#### 627. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5577-L5578` → after: `L5577-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5577-L5578) · [Before (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5577-L5578)

```diff
-         if (!this.isVerticesDataPresent(Ls.n.PositionKind)) return this;
-         const Qs = this.Zk.splice(0);
+         if (!this.isVerticesDataPresent(dx.k.PositionKind)) return this;
+         const Hx = this.YG.splice(0);
```

#### 628. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5580-L5581` → after: `L5580-L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5580-L5581) · [Before (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5580-L5581)

```diff
-         let fs = this.getVerticesData(Ls.n.PositionKind);
-         const Ts = ks.m.Zero();
+         let Ox = this.getVerticesData(dx.k.PositionKind);
+         const rx = Yx.n.Zero();
```

#### 629. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5583-L5586` → after: `L5583-L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5583-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5583-L5586) · [Before (L5583-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5583-L5586)

```diff
-         for (ws = 0; ws < fs.length; ws += 3) ks.m.TransformCoordinatesFromFloatsToRef(fs[ws], fs[ws + 1], fs[ws + 2], ss, Ts).toArray(fs, ws);
-         if (this.setVerticesData(Ls.n.PositionKind, fs, this.getVertexBuffer(Ls.n.PositionKind).isUpdatable()), this.isVerticesDataPresent(Ls.n.NormalKind)) {
-           for (fs = this.getVerticesData(Ls.n.NormalKind), ws = 0; ws < fs.length; ws += 3) ks.m.TransformNormalFromFloatsToRef(fs[ws], fs[ws + 1], fs[ws + 2], ss, Ts).normalize().toArray(fs, ws);
-           this.setVerticesData(Ls.n.NormalKind, fs, this.getVertexBuffer(Ls.n.NormalKind).isUpdatable())
+         for (Kx = 0; Kx < Ox.length; Kx += 3) Yx.n.TransformCoordinatesFromFloatsToRef(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2], xx, rx).toArray(Ox, Kx);
+         if (this.setVerticesData(dx.k.PositionKind, Ox, this.getVertexBuffer(dx.k.PositionKind).isUpdatable()), this.isVerticesDataPresent(dx.k.NormalKind)) {
+           for (Ox = this.getVerticesData(dx.k.NormalKind), Kx = 0; Kx < Ox.length; Kx += 3) Yx.n.TransformNormalFromFloatsToRef(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2], xx, rx).normalize().toArray(Ox, Kx);
+           this.setVerticesData(dx.k.NormalKind, Ox, this.getVertexBuffer(dx.k.NormalKind).isUpdatable())
```

#### 630. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5588-L5590` → after: `L5588-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5588-L5590) · [Before (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5588-L5590)

```diff
-         if (this.isVerticesDataPresent(Ls.n.TangentKind)) {
-           for (fs = this.getVerticesData(Ls.n.TangentKind), ws = 0; ws < fs.length; ws += 4) ks.m.TransformNormalFromFloatsToRef(fs[ws], fs[ws + 1], fs[ws + 2], ss, Ts).normalize().toArray(fs, ws);
-           this.setVerticesData(Ls.n.TangentKind, fs, this.getVertexBuffer(Ls.n.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(dx.k.TangentKind)) {
+           for (Ox = this.getVerticesData(dx.k.TangentKind), Kx = 0; Kx < Ox.length; Kx += 4) Yx.n.TransformNormalFromFloatsToRef(Ox[Kx], Ox[Kx + 1], Ox[Kx + 2], xx, rx).normalize().toArray(Ox, Kx);
+           this.setVerticesData(dx.k.TangentKind, Ox, this.getVertexBuffer(dx.k.TangentKind).isUpdatable())
```

#### 631. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5592)

```diff
-         return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.Zk = Qs, this
+         return xx.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.YG = Hx, this
```

#### 632. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5614` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5614) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5614)

```diff
-           return os.source = this, os.doNotCloneChildren = fs.doNotCloneChildren, os.clonePhysicsImpostor = fs.clonePhysicsImpostor, os.cloneThinInstances = fs.cloneThinInstances, new Ss(ss, this.Rm(), os)
+           return Cx.source = this, Cx.doNotCloneChildren = Ox.doNotCloneChildren, Cx.clonePhysicsImpostor = Ox.clonePhysicsImpostor, Cx.cloneThinInstances = Ox.cloneThinInstances, new kx(xx, this.qL(), Cx)
```

#### 633. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5616)

```diff
-         return new Ss(ss, this.Rm(), Qs, this, fs, Ts)
+         return new kx(xx, this.qL(), Hx, this, Ox, rx)
```

#### 634. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5630` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5630) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5630)

```diff
-           const ss = this.Rm().meshes;
+           const xx = this.qL().meshes;
```

#### 635. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5644-L5645` → after: `L5644-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5644-L5645) · [Before (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5644-L5645)

```diff
-         const Fs = this.Rm();
-         return (0, ns.i)(ss, (ss => {
+         const tx = this.qL();
+         return (0, Tx.p)(xx, (xx => {
```

#### 636. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5648)

```diff
-             vs = this.tO().createCanvas(ls, Fs).getContext("2d");
+             Sx = this.rj().createCanvas(Jx, tx).getContext("2d");
```

#### 637. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5656-L5663` → after: `L5656-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5656-L5663) · [Before (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5656-L5663)

```diff
-         if (!this.isVerticesDataPresent(Ls.n.PositionKind) || !this.isVerticesDataPresent(Ls.n.NormalKind) || !this.isVerticesDataPresent(Ls.n.UVKind)) return is.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const Fs = this.getVerticesData(Ls.n.PositionKind, !0, !0),
-           vs = this.getVerticesData(Ls.n.NormalKind),
-           Us = this.getVerticesData(Ls.n.UVKind);
-         let Hs = ks.m.Zero();
-         const as = ks.m.Zero(),
-           Bs = ks.k.Zero();
-         Ds = Ds || ks.k.Zero(), Ks = Ks || new ks.k(1, 1);
+         if (!this.isVerticesDataPresent(dx.k.PositionKind) || !this.isVerticesDataPresent(dx.k.NormalKind) || !this.isVerticesDataPresent(dx.k.UVKind)) return px.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const tx = this.getVerticesData(dx.k.PositionKind, !0, !0),
+           Sx = this.getVerticesData(dx.k.NormalKind),
+           Dx = this.getVerticesData(dx.k.UVKind);
+         let ox = Yx.n.Zero();
+         const ix = Yx.n.Zero(),
+           Xx = Yx.m.Zero();
+         hx = hx || Yx.m.Zero(), cx = cx || new Yx.m(1, 1);
```

#### 638. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5665` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5665) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5665)

```diff
-           ks.m.FromArrayToRef(Fs, Os, Hs), ks.m.FromArrayToRef(vs, Os, as), ks.k.FromArrayToRef(Us, Os / 3 * 2, Bs);
+           Yx.n.FromArrayToRef(tx, Ix, ox), Yx.n.FromArrayToRef(Sx, Ix, ix), Yx.m.FromArrayToRef(Dx, Ix / 3 * 2, Xx);
```

#### 639. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5668` → after: `L5668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5668) · [Before (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5668)

```diff
-           as.normalize(), as.scaleInPlace(Ts + (ws - Ts) * As), Hs = Hs.add(as), Hs.toArray(Fs, Os)
+           ix.normalize(), ix.scaleInPlace(rx + (Kx - rx) * jx), ox = ox.add(ix), ox.toArray(tx, Ix)
```

#### 640. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5670)

```diff
-         return ds.d.ComputeNormals(Fs, this.BDs(), vs), ls ? (this.setVerticesData(Ls.n.PositionKind, Fs), this.setVerticesData(Ls.n.NormalKind, vs), this.setVerticesData(Ls.n.UVKind, Us)) : (this.updateVerticesData(Ls.n.PositionKind, Fs), this.updateVerticesData(Ls.n.NormalKind, … [truncated]
+         return Gx.d.ComputeNormals(tx, this.thx(), Sx), Jx ? (this.setVerticesData(dx.k.PositionKind, tx), this.setVerticesData(dx.k.NormalKind, Sx), this.setVerticesData(dx.k.UVKind, Dx)) : (this.updateVerticesData(dx.k.PositionKind, tx), this.updateVerticesData(dx.k.NormalKind, … [truncated]
```

#### 641. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5677-L5679` → after: `L5677-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5677-L5679) · [Before (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5677-L5679)

```diff
-           const Ks = ks.m.FromArray(Qs, 3 * ss[Ds]),
-             ls = ks.m.FromArray(Qs, 3 * ss[Ds + 1]),
-             Fs = ks.m.FromArray(Qs, 3 * ss[Ds + 2]),
+           const cx = Yx.n.FromArray(Hx, 3 * xx[hx]),
+             Jx = Yx.n.FromArray(Hx, 3 * xx[hx + 1]),
+             tx = Yx.n.FromArray(Hx, 3 * xx[hx + 2]),
```

#### 642. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5682` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5682) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5682)

```diff
-             Hs = ks.m.Normalize(ks.m.Cross(vs, Us));
+             ox = Yx.n.Normalize(Yx.n.Cross(Sx, Dx));
```

#### 643. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5691)

```diff
-           fs = this.BDs(!1, !0),
+           Ox = this.thx(!1, !0),
```

#### 644. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5700-L5701` → after: `L5700-L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5700-L5701) · [Before (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5700-L5701)

```diff
-           Ds = this.XV(),
-           Ks = this.geometry ? this.Zk.slice(0) : [];
+           hx = this.Kw(),
+           cx = this.geometry ? this.YG.slice(0) : [];
```

#### 645. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5706-L5708` → after: `L5706-L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5706-L5708) · [Before (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5706-L5708)

```diff
-           if (ss && ls === Ls.n.NormalKind) {
-             const ss = this._getFlattenedNormals(fs, Ts[Ls.n.PositionKind]);
-             this.setVerticesData(Ls.n.NormalKind, ss, Qs.isUpdatable(), Ds)
+           if (xx && Jx === dx.k.NormalKind) {
+             const xx = this._getFlattenedNormals(Ox, rx[dx.k.PositionKind]);
+             this.setVerticesData(dx.k.NormalKind, xx, Hx.isUpdatable(), hx)
```

#### 646. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5715)

```diff
-             Ts.wvs(ws(Ds, 3));
+             rx.Btx(Kx(hx, 3));
```

#### 647. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5730-L5731` → after: `L5730-L5731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5730-L5731) · [Before (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5730-L5731)

```diff
-           const ss = ls.XV();
-           us.c.AddToMesh(ls.materialIndex, ls.indexStart, ls.indexCount, ls.indexStart, ls.indexCount, this).setBoundingInfo(ss)
+           const xx = Jx.Kw();
+           Qx.e.AddToMesh(Jx.materialIndex, Jx.indexStart, Jx.indexCount, Jx.indexStart, Jx.indexCount, this).setBoundingInfo(xx)
```

#### 648. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5745)

```diff
-         if (ss && this.isVerticesDataPresent(Ls.n.NormalKind) && Qs.normals) {
+         if (xx && this.isVerticesDataPresent(dx.k.NormalKind) && Hx.normals) {
```

#### 649. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5747` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5747) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5747)

```diff
-           this.setVerticesData(Ls.n.NormalKind, Qs.normals, this.isVertexBufferUpdatable(Ls.n.NormalKind))
+           this.setVerticesData(dx.k.NormalKind, Hx.normals, this.isVertexBufferUpdatable(dx.k.NormalKind))
```

#### 650. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5752` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5752) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5752)

```diff
-           this.setIndices(Qs.indices, null, this.isVertexBufferUpdatable(Ls.n.PositionKind), !0)
+           this.setIndices(Hx.indices, null, this.isVertexBufferUpdatable(dx.k.PositionKind), !0)
```

#### 651. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5769-L5771` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5769-L5771) · [Before (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5769-L5771)

```diff
-           const Us = new ks.m(0, 0, 0),
-             Hs = new ks.m(0, 0, 0),
-             as = new ks.k(0, 0),
+           const Dx = new Yx.n(0, 0, 0),
+             ox = new Yx.n(0, 0, 0),
+             ix = new Yx.m(0, 0),
```

#### 652. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5781-L5782` → after: `L5781-L5782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5781-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5781-L5782) · [Before (L5781-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5781-L5782)

```diff
-                 As[Fs][vs] = [], Us.x = (Ts[3 * vs] - Ts[3 * Fs]) / Ks, Us.y = (Ts[3 * vs + 1] - Ts[3 * Fs + 1]) / Ks, Us.z = (Ts[3 * vs + 2] - Ts[3 * Fs + 2]) / Ks, Ds && (Hs.x = (Ds[3 * vs] - Ds[3 * Fs]) / Ks, Hs.y = (Ds[3 * vs + 1] - Ds[3 * Fs + 1]) / Ks, Hs.z = (Ds[3 * vs + 2 … [truncated]
-                 for (let ss = 1; ss < Ks; ss++) As[Fs][vs].push(Ts.length / 3), Ts[ns++] = Ts[3 * Fs] + ss * Us.x, Ts[ns++] = Ts[3 * Fs + 1] + ss * Us.y, Ts[ns++] = Ts[3 * Fs + 2] + ss * Us.z, Ds && (Ds[es++] = Ds[3 * Fs] + ss * Hs.x, Ds[es++] = Ds[3 * Fs + 1] + ss * Hs.y, Ds[es+ … [truncated]
+                 jx[tx][Sx] = [], Dx.x = (rx[3 * Sx] - rx[3 * tx]) / cx, Dx.y = (rx[3 * Sx + 1] - rx[3 * tx + 1]) / cx, Dx.z = (rx[3 * Sx + 2] - rx[3 * tx + 2]) / cx, hx && (ox.x = (hx[3 * Sx] - hx[3 * tx]) / cx, ox.y = (hx[3 * Sx + 1] - hx[3 * tx + 1]) / cx, ox.z = (hx[3 * Sx + 2 … [truncated]
+                 for (let xx = 1; xx < cx; xx++) jx[tx][Sx].push(rx.length / 3), rx[Tx++] = rx[3 * tx] + xx * Dx.x, rx[Tx++] = rx[3 * tx + 1] + xx * Dx.y, rx[Tx++] = rx[3 * tx + 2] + xx * Dx.z, hx && (hx[fx++] = hx[3 * tx] + xx * ox.x, hx[fx++] = hx[3 * tx + 1] + xx * ox.y, hx[fx+ … [truncated]
```

#### 653. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5787-L5788` → after: `L5787-L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5787-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5787-L5788) · [Before (L5787-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5787-L5788)

```diff
-               ls[Qs][0] = As[fs[ss]][fs[ss + 1]][Qs], ls[Qs][Qs] = As[fs[ss]][fs[ss + 2]][Qs], Us.x = (Ts[3 * ls[Qs][Qs]] - Ts[3 * ls[Qs][0]]) / Qs, Us.y = (Ts[3 * ls[Qs][Qs] + 1] - Ts[3 * ls[Qs][0] + 1]) / Qs, Us.z = (Ts[3 * ls[Qs][Qs] + 2] - Ts[3 * ls[Qs][0] + 2]) / Qs, Ds && ( … [truncated]
-               for (let ss = 1; ss < Qs; ss++) ls[Qs][ss] = Ts.length / 3, Ts[ns++] = Ts[3 * ls[Qs][0]] + ss * Us.x, Ts[ns++] = Ts[3 * ls[Qs][0] + 1] + ss * Us.y, Ts[ns++] = Ts[3 * ls[Qs][0] + 2] + ss * Us.z, Ds && (Ds[es++] = Ds[3 * ls[Qs][0]] + ss * Hs.x, Ds[es++] = Ds[3 * ls[Qs … [truncated]
+               Jx[Hx][0] = jx[Ox[xx]][Ox[xx + 1]][Hx], Jx[Hx][Hx] = jx[Ox[xx]][Ox[xx + 2]][Hx], Dx.x = (rx[3 * Jx[Hx][Hx]] - rx[3 * Jx[Hx][0]]) / Hx, Dx.y = (rx[3 * Jx[Hx][Hx] + 1] - rx[3 * Jx[Hx][0] + 1]) / Hx, Dx.z = (rx[3 * Jx[Hx][Hx] + 2] - rx[3 * Jx[Hx][0] + 2]) / Hx, hx && ( … [truncated]
+               for (let xx = 1; xx < Hx; xx++) Jx[Hx][xx] = rx.length / 3, rx[Tx++] = rx[3 * Jx[Hx][0]] + xx * Dx.x, rx[Tx++] = rx[3 * Jx[Hx][0] + 1] + xx * Dx.y, rx[Tx++] = rx[3 * Jx[Hx][0] + 2] + xx * Dx.z, hx && (hx[fx++] = hx[3 * Jx[Hx][0]] + xx * ox.x, hx[fx++] = hx[3 * Jx[Hx … [truncated]
```

#### 654. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5797-L5798` → after: `L5797-L5798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5797-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5797-L5798) · [Before (L5797-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5797-L5798)

```diff
-           Qs.indices = Bs, Qs.applyToMesh(this, this.isVertexBufferUpdatable(Ls.n.PositionKind))
-         } else is.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
+           Hx.indices = Xx, Hx.applyToMesh(this, this.isVertexBufferUpdatable(dx.k.PositionKind))
+         } else px.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
```

#### 655. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5810` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5810) · [Before (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5810)

```diff
-         if (void 0 === fs || void 0 === Ts || null === fs || null === Ts) is.e.Warn("VertexData contains empty entries");
+         if (void 0 === Ox || void 0 === rx || null === Ox || null === rx) px.d.Warn("VertexData contains empty entries");
```

#### 656. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5815` → after: `L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5815) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5815)

```diff
-             as = [],
+             ix = [],
```

#### 657. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5835` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5835) · [Before (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5835)

```diff
-                     for (let Qs = 0; Qs < 4; Qs++) as.push(ws[4 * cs[ss] + Qs]);
+                     for (let Hx = 0; Hx < 4; Hx++) ix.push(Kx[4 * Px[xx] + Hx]);
```

#### 658. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5851` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5851) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5851)

```diff
-           ds.d.ComputeNormals(vs, Us, Gs), ss.positions = vs, ss.indices = Us, ss.normals = Gs, null !== Qs && void 0 !== Qs && (ss.uvs = Hs), null !== ws && void 0 !== ws && (ss.colors = as), null !== Ds && void 0 !== Ds && (ss.matricesIndices = Bs), null !== Ks && void 0 !== Ks … [truncated]
+           Gx.d.ComputeNormals(Sx, Dx, zx), xx.positions = Sx, xx.indices = Dx, xx.normals = zx, null !== Hx && void 0 !== Hx && (xx.uvs = ox), null !== Kx && void 0 !== Kx && (xx.colors = ix), null !== hx && void 0 !== hx && (xx.matricesIndices = Xx), null !== cx && void 0 !== cx … [truncated]
```

#### 659. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5855` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5855) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5855)

```diff
-         throw (0, Es.i)("InstancedMesh")
+         throw (0, Rx.k)("InstancedMesh")
```

#### 660. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5858) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5858)

```diff
-         throw (0, Es.i)("PhysicsImpostor")
+         throw (0, Rx.k)("PhysicsImpostor")
```

#### 661. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5871-L5872` → after: `L5871-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5871-L5872) · [Before (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5871-L5872)

```diff
-         const Qs = this.BDs(),
-           fs = this.getVerticesData(Ls.n.PositionKind);
+         const Hx = this.thx(),
+           Ox = this.getVerticesData(dx.k.PositionKind);
```

#### 662. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5875` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5875) · [Before (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5875)

```diff
-         for (let Ds = 0; Ds < fs.length; Ds += 3) Ts.push(ks.m.FromArray(fs, Ds));
+         for (let hx = 0; hx < Ox.length; hx += 3) rx.push(Yx.n.FromArray(Ox, hx));
```

#### 663. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5877` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5877) · [Before (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5877)

```diff
-         return es.e.SyncAsyncForLoop(Ts.length, 40, (ss => {
+         return fx.d.SyncAsyncForLoop(rx.length, 40, (xx => {
```

#### 664. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5889-L5890` → after: `L5889-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5889-L5890) · [Before (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5889-L5890)

```diff
-           const fs = this.Zk.slice(0);
-           this.setIndices(Qs), this.Zk = fs, ss && ss(this)
+           const Ox = this.YG.slice(0);
+           this.setIndices(Hx), this.YG = Ox, xx && xx(this)
```

#### 665. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5895)

```diff
-         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), cs.d && cs.d.HasTags(this) && (ss.tags = cs.d.GetTags(this)), ss.position = this.position.aDs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.aDs … [truncated]
+         xx.name = this.name, xx.id = this.id, xx.uniqueId = this.uniqueId, xx.type = this.getClassName(), Px.e && Px.e.HasTags(this) && (xx.tags = Px.e.GetTags(this)), xx.position = this.position.Jhx(), this.rotationQuaternion ? xx.rotationQuaternion = this.rotationQuaternion.Jhx … [truncated]
```

#### 666. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5897-L5901` → after: `L5897-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5897-L5901) · [Before (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5897-L5901)

```diff
-         if (Qs && this.Zk) {
-           ss.geometryUniqueId = Qs.uniqueId, ss.geometryId = Qs.id, ss.Zk = [];
-           for (let Qs = 0; Qs < this.Zk.length; Qs++) {
-             const fs = this.Zk[Qs];
-             ss.Zk.push({
+         if (Hx && this.YG) {
+           xx.geometryUniqueId = Hx.uniqueId, xx.geometryId = Hx.id, xx.YG = [];
+           for (let Hx = 0; Hx < this.YG.length; Hx++) {
+             const Ox = this.YG[Hx];
+             xx.YG.push({
```

#### 667. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5910` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5910) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5910)

```diff
-         if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (xx.materialUniqueId = this.material.uniqueId, xx.materialId = this.material.id) : (this.material = null, xx.materialUniqueId = this._scene.defaultMaterial.uniqueId, xx.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 668. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5912` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5912) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5912)

```diff
-           Qs && (ss.physicsMass = Qs.getParam("mK"), ss.physicsFriction = Qs.getParam("friction"), ss.physicsRestitution = Qs.getParam("mK"), ss.physicsImpostor = Qs.type)
+           Hx && (xx.physicsMass = Hx.getParam("Rc"), xx.physicsFriction = Hx.getParam("friction"), xx.physicsRestitution = Hx.getParam("Rc"), xx.physicsImpostor = Hx.type)
```

#### 669. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5923` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5923) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5923)

```diff
-             iA: Qs.iA,
+             XN: Hx.XN,
```

#### 670. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5925-L5926` → after: `L5925-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5925-L5926) · [Before (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5925-L5926)

```diff
-             position: Qs.position.aDs(),
-             cH: Qs.cH.aDs()
+             position: Hx.position.Jhx(),
+             Co: Hx.Co.Jhx()
```

#### 671. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5928)

```diff
-           if (Qs.parent && Qs.parent._serializeAsParent(Ts), Qs.rotationQuaternion ? Ts.rotationQuaternion = Qs.rotationQuaternion.aDs() : Qs.rotation && (Ts.rotation = Qs.rotation.aDs()), this.Rm()._getComponent(zs.b.NAME_PHYSICSENGINE)) {
+           if (Hx.parent && Hx.parent._serializeAsParent(rx), Hx.rotationQuaternion ? rx.rotationQuaternion = Hx.rotationQuaternion.Jhx() : Hx.rotation && (rx.rotation = Hx.rotation.Jhx()), this.qL()._getComponent(Ux.b.NAME_PHYSICSENGINE)) {
```

#### 672. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5930` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5930) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5930)

```diff
-             ss && (Ts.physicsMass = ss.getParam("mK"), Ts.physicsFriction = ss.getParam("friction"), Ts.physicsRestitution = ss.getParam("mK"), Ts.physicsImpostor = ss.type)
+             xx && (rx.physicsMass = xx.getParam("Rc"), rx.physicsFriction = xx.getParam("friction"), rx.physicsRestitution = xx.getParam("Rc"), rx.physicsImpostor = xx.type)
```

#### 673. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5932` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5932) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5932)

```diff
-           Qs.metadata && (Ts.metadata = Qs.metadata), Qs.actionManager && (Ts.actions = Qs.actionManager.serialize(Qs.name)), ss.instances.push(Ts), ms.e.AppendSerializedAnimations(Qs, Ts), Ts.DM = Qs.serializeAnimationRanges()
+           Hx.metadata && (rx.metadata = Hx.metadata), Hx.actionManager && (rx.actions = Hx.actionManager.serialize(Hx.name)), xx.instances.push(rx), ex.c.AppendSerializedAnimations(Hx, rx), rx.bN = Hx.serializeAnimationRanges()
```

#### 674. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5938` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5938) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5938)

```diff
-             enablePicking: this.dTs
+             enablePicking: this.Grx
```

#### 675. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5948` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5948) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5948)

```diff
-         return ms.e.AppendSerializedAnimations(this, ss), ss.DM = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.aDs … [truncated]
+         return ex.c.AppendSerializedAnimations(this, xx), xx.bN = this.serializeAnimationRanges(), xx.layerMask = this.layerMask, xx.alphaIndex = this.alphaIndex, xx.hasVertexAlpha = this.hasVertexAlpha, xx.overlayAlpha = this.overlayAlpha, xx.overlayColor = this.overlayColor.Jhx … [truncated]
```

#### 676. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5955` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5955) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5955)

```diff
-           if (ss.vertexCount !== this.getTotalVertices()) return is.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (xx.vertexCount !== this.getTotalVertices()) return px.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
```

#### 677. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5960-L5961` → after: `L5960-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5960-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5960-L5961) · [Before (L5960-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5960-L5961)

```diff
-             if (!Ts) return void is.e.Error("Invalid morph target. Target must have positions.");
-             this.geometry.setVerticesData(Ls.n.PositionKind + Qs, Ts, !1, 3);
+             if (!rx) return void px.d.Error("Invalid morph target. Target must have positions.");
+             this.geometry.setVerticesData(dx.k.PositionKind + Hx, rx, !1, 3);
```

#### 678. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5963` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5963) · [Before (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5963)

```diff
-             ws && this.geometry.setVerticesData(Ls.n.NormalKind + Qs, ws, !1, 3);
+             Kx && this.geometry.setVerticesData(dx.k.NormalKind + Hx, Kx, !1, 3);
```

#### 679. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5965` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5965) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5965)

```diff
-             Ds && this.geometry.setVerticesData(Ls.n.TangentKind + Qs, Ds, !1, 3);
+             hx && this.geometry.setVerticesData(dx.k.TangentKind + Hx, hx, !1, 3);
```

#### 680. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5967` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5967) · [Before (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5967)

```diff
-             Ks && this.geometry.setVerticesData(Ls.n.UVKind + "_" + Qs, Ks, !1, 2);
+             cx && this.geometry.setVerticesData(dx.k.UVKind + "_" + Hx, cx, !1, 2);
```

#### 681. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5969` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5969) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5969)

```diff
-             ls && this.geometry.setVerticesData(Ls.n.UV2Kind + "_" + Qs, ls, !1, 2);
+             Jx && this.geometry.setVerticesData(dx.k.UV2Kind + "_" + Hx, Jx, !1, 2);
```

#### 682. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5971` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5971) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5971)

```diff
-             Fs && this.geometry.setVerticesData(Ls.n.ColorKind + Qs, Fs, !1, 4)
+             tx && this.geometry.setVerticesData(dx.k.ColorKind + Hx, tx, !1, 4)
```

#### 683. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5975` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5975) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5975)

```diff
-           for (; this.geometry.isVerticesDataPresent(Ls.n.PositionKind + ss);) this.geometry.removeVerticesData(Ls.n.PositionKind + ss), this.geometry.isVerticesDataPresent(Ls.n.NormalKind + ss) && this.geometry.removeVerticesData(Ls.n.NormalKind + ss), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(dx.k.PositionKind + xx);) this.geometry.removeVerticesData(dx.k.PositionKind + xx), this.geometry.isVerticesDataPresent(dx.k.NormalKind + xx) && this.geometry.removeVerticesData(dx.k.NormalKind + xx), this.geometry.isVerticesDa … [truncated]
```

#### 684. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5980` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5980) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5980)

```diff
-         if (ss.type && "LinesMesh" === ss.type ? Ts = Ss._LinesMeshParser(ss, Qs) : ss.type && "GroundMesh" === ss.type ? Ts = Ss._GroundMeshParser(ss, Qs) : ss.type && "GoldbergMesh" === ss.type ? Ts = Ss._GoldbergMeshParser(ss, Qs) : ss.type && "GreasedLineMesh" === ss.type ? T … [truncated]
+         if (xx.type && "LinesMesh" === xx.type ? rx = kx._LinesMeshParser(xx, Hx) : xx.type && "GroundMesh" === xx.type ? rx = kx._GroundMeshParser(xx, Hx) : xx.type && "GoldbergMesh" === xx.type ? rx = kx._GoldbergMeshParser(xx, Hx) : xx.type && "GreasedLineMesh" === xx.type ? r … [truncated]
```

#### 685. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5986` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5986) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5986)

```diff
-           Zs.b.ParseAnimationRanges(Ts, ss, Qs)
+           ux.c.ParseAnimationRanges(rx, xx, Hx)
```

#### 686. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L5996` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L5996) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L5996)

```diff
-             if (fs.id && (ws.id = fs.id), cs.d && (fs.tags ? cs.d.AddTagsTo(ws, fs.tags) : cs.d.AddTagsTo(ws, ss.tags)), ws.position = ks.m.FromArray(fs.position), void 0 !== fs.metadata && (ws.metadata = fs.metadata), void 0 !== fs.parentId && (ws._waitingParentId = fs.parentId) … [truncated]
+             if (Ox.id && (Kx.id = Ox.id), Px.e && (Ox.tags ? Px.e.AddTagsTo(Kx, Ox.tags) : Px.e.AddTagsTo(Kx, xx.tags)), Kx.position = Yx.n.FromArray(Ox.position), void 0 !== Ox.metadata && (Kx.metadata = Ox.metadata), void 0 !== Ox.parentId && (Kx._waitingParentId = Ox.parentId) … [truncated]
```

#### 687. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6002` → after: `L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6002) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6002)

```diff
-               Zs.b.ParseAnimationRanges(ws, fs, Qs), fs.autoAnimate && Qs.beginAnimation(ws, fs.autoAnimateFrom, fs.autoAnimateTo, fs.autoAnimateLoop, fs.autoAnimateSpeed || 1)
+               ux.c.ParseAnimationRanges(Kx, Ox, Hx), Ox.autoAnimate && Hx.beginAnimation(Kx, Ox.autoAnimateFrom, Ox.autoAnimateTo, Ox.autoAnimateLoop, Ox.autoAnimateSpeed || 1)
```

#### 688. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6007` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6007) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6007)

```diff
-           if (Ts.dTs = !!Qs.enablePicking, Qs.matrixData ? (Ts.VQs("matrix", new Float32Array(Qs.matrixData), 16, !1), Ts._thinInstanceDataStorage.matrixBufferSize = Qs.matrixBufferSize, Ts._thinInstanceDataStorage.instancesCount = Qs.instancesCount) : Ts._thinInstanceDataStorage … [truncated]
+           if (rx.Grx = !!Hx.enablePicking, Hx.matrixData ? (rx.RHx("matrix", new Float32Array(Hx.matrixData), 16, !1), rx._thinInstanceDataStorage.matrixBufferSize = Hx.matrixBufferSize, rx._thinInstanceDataStorage.instancesCount = Hx.instancesCount) : rx._thinInstanceDataStorage … [truncated]
```

#### 689. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6009) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6009)

```diff
-             for (const ss in Qs.data) Ts.VQs(ss, new Float32Array(Qs.data[ss]), Qs.strides[ss], !1), Ts._userThinInstanceBuffersStorage.sizes[ss] = Qs.sizes[ss]
+             for (const xx in Hx.data) rx.RHx(xx, new Float32Array(Hx.data[xx]), Hx.strides[xx], !1), rx._userThinInstanceBuffersStorage.sizes[xx] = Hx.sizes[xx]
```

#### 690. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6017)

```diff
-           const Qs = this.getVerticesData(Ls.n.PositionKind);
+           const Hx = this.getVerticesData(dx.k.PositionKind);
```

#### 691. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6019` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6019) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6019)

```diff
-           ss._sourcePositions = new Float32Array(Qs), this.isVertexBufferUpdatable(Ls.n.PositionKind) || this.setVerticesData(Ls.n.PositionKind, Qs, !0)
+           xx._sourcePositions = new Float32Array(Hx), this.isVertexBufferUpdatable(dx.k.PositionKind) || this.setVerticesData(dx.k.PositionKind, Hx, !0)
```

#### 692. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6026` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6026) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6026)

```diff
-           const Qs = this.getVerticesData(Ls.n.NormalKind);
+           const Hx = this.getVerticesData(dx.k.NormalKind);
```

#### 693. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6028)

```diff
-           ss._sourceNormals = new Float32Array(Qs), this.isVertexBufferUpdatable(Ls.n.NormalKind) || this.setVerticesData(Ls.n.NormalKind, Qs, !0)
+           xx._sourceNormals = new Float32Array(Hx), this.isVertexBufferUpdatable(dx.k.NormalKind) || this.setVerticesData(dx.k.NormalKind, Hx, !0)
```

#### 694. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6034-L6038` → after: `L6034-L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6034-L6038) · [Before (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6034-L6038)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.Rm().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.Rm().getFrameId(), !this.isVerticesDataPresent(Ls.n.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(Ls.n.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(Ls.n.MatricesWeightsKind)) return this;
-         const Qs = this.isVerticesDataPresent(Ls.n.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.qL().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.qL().getFrameId(), !this.isVerticesDataPresent(dx.k.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(dx.k.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(dx.k.MatricesWeightsKind)) return this;
+         const Hx = this.isVerticesDataPresent(dx.k.NormalKind),
```

#### 695. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6041-L6042` → after: `L6041-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6041-L6042) · [Before (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6041-L6042)

```diff
-           const ss = this.Zk.slice();
-           this.setPositionsForCPUSkinning(), this.Zk = ss
+           const xx = this.YG.slice();
+           this.setPositionsForCPUSkinning(), this.YG = xx
```

#### 696. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6045` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6045) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6045)

```diff
-         let Ts = this.getVerticesData(Ls.n.PositionKind);
+         let rx = this.getVerticesData(dx.k.PositionKind);
```

#### 697. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6048` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6048) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6048)

```diff
-         let ws = this.getVerticesData(Ls.n.NormalKind);
+         let Kx = this.getVerticesData(dx.k.NormalKind);
```

#### 698. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6053-L6054` → after: `L6053-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6053-L6054) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6053-L6054)

```diff
-         const Ds = this.getVerticesData(Ls.n.MatricesIndicesKind),
-           Ks = this.getVerticesData(Ls.n.MatricesWeightsKind);
+         const hx = this.getVerticesData(dx.k.MatricesIndicesKind),
+           cx = this.getVerticesData(dx.k.MatricesWeightsKind);
```

#### 699. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6057-L6058` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6057-L6058) · [Before (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6057-L6058)

```diff
-           Fs = ls ? this.getVerticesData(Ls.n.MatricesIndicesExtraKind) : null,
-           vs = ls ? this.getVerticesData(Ls.n.MatricesWeightsExtraKind) : null,
+           tx = Jx ? this.getVerticesData(dx.k.MatricesIndicesExtraKind) : null,
+           Sx = Jx ? this.getVerticesData(dx.k.MatricesWeightsExtraKind) : null,
```

#### 700. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6060-L6062` → after: `L6060-L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6060-L6062) · [Before (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6060-L6062)

```diff
-           Hs = ks.m.Zero(),
-           as = new ks.c,
-           Bs = new ks.c;
+           ox = Yx.n.Zero(),
+           ix = new Yx.b,
+           Xx = new Yx.b;
```

#### 701. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6066) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6066)

```diff
-           for (Os = 0; Os < 4; Os++) ss = Ks[As + Os], ss > 0 && (ks.c.FromFloat32ArrayToRefScaled(Us, Math.floor(16 * Ds[As + Os]), ss, Bs), as.addToSelf(Bs));
+           for (Ix = 0; Ix < 4; Ix++) xx = cx[jx + Ix], xx > 0 && (Yx.b.FromFloat32ArrayToRefScaled(Dx, Math.floor(16 * hx[jx + Ix]), xx, Xx), ix.addToSelf(Xx));
```

#### 702. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6068-L6069` → after: `L6068-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6068-L6069) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6068-L6069)

```diff
-             for (Os = 0; Os < 4; Os++) ss = vs[As + Os], ss > 0 && (ks.c.FromFloat32ArrayToRefScaled(Us, Math.floor(16 * Fs[As + Os]), ss, Bs), as.addToSelf(Bs));
-           ks.m.TransformCoordinatesFromFloatsToRef(fs._sourcePositions[Ms], fs._sourcePositions[Ms + 1], fs._sourcePositions[Ms + 2], as, Hs), Hs.toArray(Ts, Ms), Qs && (ks.m.TransformNormalFromFloatsToRef(fs._sourceNormals[Ms], fs._sourceNormals[Ms + 1], fs._sourceNormals[Ms + 2 … [truncated]
+             for (Ix = 0; Ix < 4; Ix++) xx = Sx[jx + Ix], xx > 0 && (Yx.b.FromFloat32ArrayToRefScaled(Dx, Math.floor(16 * tx[jx + Ix]), xx, Xx), ix.addToSelf(Xx));
+           Yx.n.TransformCoordinatesFromFloatsToRef(Ox._sourcePositions[Nx], Ox._sourcePositions[Nx + 1], Ox._sourcePositions[Nx + 2], ix, ox), ox.toArray(rx, Nx), Hx && (Yx.n.TransformNormalFromFloatsToRef(Ox._sourceNormals[Nx], Ox._sourceNormals[Nx + 1], Ox._sourceNormals[Nx + 2 … [truncated]
```

#### 703. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6071` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6071) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6071)

```diff
-         return this.updateVerticesData(Ls.n.PositionKind, Ts), Qs && this.updateVerticesData(Ls.n.NormalKind, ws), this
+         return this.updateVerticesData(dx.k.PositionKind, rx), Hx && this.updateVerticesData(dx.k.NormalKind, Kx), this
```

#### 704. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6077` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6077) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6077)

```diff
-           const ss = Ts.XV().boundingBox;
+           const xx = rx.Kw().boundingBox;
```

#### 705. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6084-L6085` → after: `L6084-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6084-L6085) · [Before (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6084-L6085)

```diff
-           min: ks.m.Zero(),
-           max: ks.m.Zero()
+           min: Yx.n.Zero(),
+           max: Yx.n.Zero()
```

#### 706. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6090)

```diff
-         return ks.m.Center(Qs.min, Qs.max)
+         return Yx.n.Center(Hx.min, Hx.max)
```

#### 707. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6098` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6098) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6098)

```diff
-         return (0, Gs.m)(Ss._MergeMeshesCoroutine(ss, Qs, fs, Ts, ws, Ds, !1))
+         return (0, zx.j)(kx._MergeMeshesCoroutine(xx, Hx, Ox, rx, Kx, hx, !1))
```

#### 708. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/293.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/293.js#L6106)

```diff
-         return await (0, Gs.i)(Ss._MergeMeshesCoroutine(ss, Qs, fs, Ts, ws, Ds, !0), (0, Gs.c)())
+         return await (0, zx.f)(kx._MergeMeshesCoroutine(xx, Hx, Ox, rx, Kx, hx, !0), (0, zx.b)())
```
