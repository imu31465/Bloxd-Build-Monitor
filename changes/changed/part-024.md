# Changed — Bundle Modifications Report (Part 024 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `24 / 85` (**268** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (320 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 231. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5941-L6000` → after: `L9773-L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9773-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9773-L9777) · [Before (L5941-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L5941-L6000)

```diff
-             data: {},
-             sizes: {},
-             strides: {}
-           };
-           for (const bb in this._userThinInstanceBuffersStorage.data) Lb.data[bb] = Array.from(this._userThinInstanceBuffersStorage.data[bb]), Lb.sizes[bb] = this._userThinInstanceBuffersStorage.sizes[bb], Lb.strides[bb] = this._userThinInstanceBuffersStorage.strides[bb];
-           bb.thinInstances.userThinInstance = Lb
-         }
-         return Bb.b.AppendSerializedAnimations(this, bb), bb.mk = this.serializeAnimationRanges(), bb.layerMask = this.layerMask, bb.alphaIndex = this.alphaIndex, bb.hasVertexAlpha = this.hasVertexAlpha, bb.overlayAlpha = this.overlayAlpha, bb.overlayColor = this.overlayColor.hrb … [truncated]
-       }
-       _syncGeometryWithMorphTargetManager() {
-         if (!this.geometry) return;
-         this._markSubMeshesAsAttributesDirty();
-         const bb = this._internalAbstractMeshDataInfo._morphTargetManager;
-         if (bb && bb.vertexCount) {
-           if (bb.vertexCount !== this.getTotalVertices()) return hb.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
-           if (bb.isUsingTextureForTargets) return;
- ... (44 more removed lines; see GitHub link above)
+               distinct_id: AP.distinctId,
+               token: AP.projectToken,
+               person_properties: {
+                 $lib: AP.library.name,
+                 $lib_version: AP.library.version
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6002-L6003` → after: `L9779-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9779-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9779-L9797) · [Before (L6002-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6002-L6003)

```diff
-               Jb.d.ParseAnimationRanges(Vb, Qb, Lb), Qb.autoAnimate && Lb.beginAnimation(Vb, Qb.autoAnimateFrom, Qb.autoAnimateTo, Qb.autoAnimateLoop, Qb.autoAnimateSpeed || 1)
-             }
+             },
+             sP = RP._getValidEvaluationEnvironments();
+           sP.length && (fP.evaluation_contexts = sP);
+           const SP = RP._getValidFlagKeys();
+           let GP;
+           TR(SP) || (fP.flag_keys = SP);
+           try {
+             var lP;
+             const JP = null === (lP = (yield AP.sendRequest("/flags/?v=2", {
+               target: "flags",
+               method: "POST",
+               body: fP,
+               compression: RP._config.compression,
+               sentAt: "body",
+               timeoutMs: RP._config.requestTimeoutMs
+             })).json) || void 0 === lP ? void 0 : lP.featureFlagPayloads;
+ ... (3 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6005-L6009` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9799-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9799-L9802) · [Before (L6005-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6005-L6009)

```diff
-         if (bb.thinInstances) {
-           const Lb = bb.thinInstances;
-           if (Yb.oHb = !!Lb.enablePicking, Lb.matrixData ? (Yb.yYb("matrix", new Float32Array(Lb.matrixData), 16, !1), Yb._thinInstanceDataStorage.matrixBufferSize = Lb.matrixBufferSize, Yb._thinInstanceDataStorage.instancesCount = Lb.instancesCount) : Yb._thinInstanceDataStorage … [truncated]
-             const Lb = bb.thinInstances.userThinInstance;
-             for (const bb in Lb.data) Yb.yYb(bb, new Float32Array(Lb.data[bb]), Lb.strides[bb], !1), Yb._userThinInstanceBuffersStorage.sizes[bb] = Lb.sizes[bb]
+           try {
+             JP(GP)
+           } catch (PP) {
+             RP._logger.error("Remote config feature flag callback failed", PP)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6011-L6012` → after: `L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9804) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6011-L6012)

```diff
-         }
-         return Yb
+         }))()
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6014-L6071` → after: `L9806-L9811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9806-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9806-L9811) · [Before (L6014-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6014-L6071)

```diff
-       setPositionsForCPUSkinning() {
-         const bb = this._internalMeshDataInfo;
-         if (!bb._sourcePositions) {
-           const Lb = this.getVerticesData(eb.j.PositionKind);
-           if (!Lb) return bb._sourcePositions;
-           bb._sourcePositions = new Float32Array(Lb), this.isVertexBufferUpdatable(eb.j.PositionKind) || this.setVerticesData(eb.j.PositionKind, Lb, !0)
-         }
-         return bb._sourcePositions
-       }
-       setNormalsForCPUSkinning() {
-         const bb = this._internalMeshDataInfo;
-         if (!bb._sourceNormals) {
-           const Lb = this.getVerticesData(eb.j.NormalKind);
-           if (!Lb) return bb._sourceNormals;
-           bb._sourceNormals = new Float32Array(Lb), this.isVertexBufferUpdatable(eb.j.NormalKind) || this.setVerticesData(eb.j.NormalKind, Lb, !0)
-         }
- ... (42 more removed lines; see GitHub link above)
+       isFeatureEnabled(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (JP.fresh && !this._flagsLoadedFromRemote) return JP.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + PP + ej), JP.defaultValue;
+         const RP = this.getFeatureFlag(PP, JP);
+         return TR(RP) ? JP.defaultValue : !!RP
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6073-L6086` → after: `L9813-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9813-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9813-L9814) · [Before (L6073-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6073-L6086)

```diff
-       static MinMax(bb) {
-         let Lb = null,
-           Qb = null;
-         for (const Yb of bb) {
-           const bb = Yb.W9().boundingBox;
-           Lb && Qb ? (Lb.minimizeInPlace(bb.minimumWorld), Qb.maximizeInPlace(bb.maximumWorld)) : (Lb = bb.minimumWorld.clone(), Qb = bb.maximumWorld.clone())
-         }
-         return Lb && Qb ? {
-           min: Lb,
-           max: Qb
-         } : {
-           min: Pb.l.Zero(),
-           max: Pb.l.Zero()
-         }
+       addFeatureFlagsHandler(PP) {
+         this.featureFlagEventHandlers.push(PP)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6088-L6090` → after: `L9816-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9816-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9816-L9817) · [Before (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6088-L6090)

```diff
-       static Center(bb) {
-         const Lb = bb instanceof Array ? vb.MinMax(bb) : bb;
-         return Pb.l.Center(Lb.min, Lb.max)
+       removeFeatureFlagsHandler(PP) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((JP => JP !== PP))
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6092-L6098` → after: `L9819-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9819-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9819-L9820) · [Before (L6092-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6092-L6098)

```diff
-       static MergeMeshes(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = arguments.length > 3 ? arguments[3] : void 0,
-           Vb = arguments.length > 4 ? arguments[4] : void 0,
-           Hb = arguments.length > 5 ? arguments[5] : void 0;
-         return (0, xb.j)(vb._MergeMeshesCoroutine(bb, Lb, Qb, Yb, Vb, Hb, !1))
+       receivedFeatureFlags(PP, JP, RP) {
+         this._receivedFeatureFlags(PP, JP, RP)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6100-L6132` → after: `L9822-L9860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9822-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9822-L9860) · [Before (L6100-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6100-L6132)

```diff
-       static async MergeMeshesAsync(bb) {
-         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = arguments.length > 3 ? arguments[3] : void 0,
-           Vb = arguments.length > 4 ? arguments[4] : void 0,
-           Hb = arguments.length > 5 ? arguments[5] : void 0;
-         return await (0, xb.g)(vb._MergeMeshesCoroutine(bb, Lb, Qb, Yb, Vb, Hb, !0), (0, xb.e)())
-       }
-       static * _MergeMeshesCoroutine(bb) {
-         let Lb, Qb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Yb = arguments.length > 2 ? arguments[2] : void 0,
-           Vb = arguments.length > 3 ? arguments[3] : void 0,
-           Hb = arguments.length > 4 ? arguments[4] : void 0,
-           Sb = arguments.length > 5 ? arguments[5] : void 0,
-           rb = arguments.length > 6 ? arguments[6] : void 0;
-         if (0 === (bb = bb.filter(Boolean)).length) return null;
- ... (17 more removed lines; see GitHub link above)
+       _receivedFeatureFlags(PP, JP, RP) {
+         if (!this._client) return;
+         this._hasLoadedFlags = !0;
+         const AP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+             AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+             fP = arguments.length > 4 ? arguments[4] : void 0,
+             sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kj;
+           const SP = ((PP, JP) => {
+               const RP = PP.flags;
+               if (RP) {
+                 const JP = Object.fromEntries(Object.keys(RP).map((PP => {
+                     var JP;
+                     return [PP, null !== (JP = RP[PP].variant) && void 0 !== JP ? JP : RP[PP].enabled]
+                   }))),
+ ... (23 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6134-L6157` → after: `L9862-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9862-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9862-L9948) · [Before (L6134-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6134-L6157)

```diff
-               if (Qb.material) {
-                 const Lb = Qb.material;
-                 if (Lb instanceof Eb.d) {
-                   for (let bb = 0; bb < Lb.DYb.length; bb++) mb.indexOf(Lb.DYb[bb]) < 0 && mb.push(Lb.DYb[bb]);
-                   for (let Yb = 0; Yb < Qb.bC.length; Yb++) Ab.push(mb.indexOf(Lb.DYb[Qb.bC[Yb].materialIndex])), Fb.push({
-                     start: bb + Qb.bC[Yb].indexStart,
-                     count: Qb.bC[Yb].indexCount
-                   })
-                 } else {
-                   mb.indexOf(Lb) < 0 && mb.push(Lb);
-                   for (let Yb = 0; Yb < Qb.bC.length; Yb++) Ab.push(mb.indexOf(Lb)), Fb.push({
-                     start: bb + Qb.bC[Yb].indexStart,
-                     count: Qb.bC[Yb].indexCount
-                   })
-                 }
-               } else
- ... (8 more removed lines; see GitHub link above)
+               for (let JP = 0; yP.length > JP; JP++) PP[yP[JP]] = !0;
+             return {
+               [GP]: yP,
+               [vP]: PP,
+               [jP]: !1
+             }
+           }
+           let HP = yP,
+             ZP = zP,
+             nP = wP;
+           if (null == fP ? void 0 : fP.partialResponse) {
+             const PP = Object.keys(HP),
+               fP = ZP || {};
+             HP = Lf(Lf({}, JP), HP), ZP = Lf(Lf({}, RP), fP), PP.forEach((PP => {
+               PP in fP || null == ZP || delete ZP[PP]
+             })), nP = Lf(Lf({}, AP), nP)
+ ... (71 more added lines; see GitHub link above)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6159-L6165` → after: `L9950-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9950-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9950-L9969) · [Before (L6159-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6159-L6165)

```diff
-         }
-         if (Sb && Fb.length > 1) {
-           let bb = 0;
-           for (let Lb = 1; Lb < Fb.length; Lb++) {
-             const Qb = Fb[bb],
-               Yb = Fb[Lb];
-             Ab[Lb] === Ab[bb] && Qb.start + Qb.count === Yb.start ? Qb.count += Yb.count : (bb++, Fb[bb] = Yb, Ab[bb] = Ab[Lb])
+           if (PP && "object" == typeof PP) return this._set({
+             [HP]: PP
+           }), this._fireFeatureFlagsCallbacks(), void qj.info("Flag overrides set", {
+             flags: PP
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: PP
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(PP) {
+         if (this.addFeatureFlagsHandler(PP), this._hasLoadedFlags) {
+           const {
+             flags: JP,
+             flagVariants: RP
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6169-L6174` → after: `L9972-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9972-L9978) · [Before (L6169-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6169-L6174)

```diff
-         const Xb = bb => {
-             const Lb = bb.computeWorldMatrix(!0);
-             return {
-               vertexData: Kb.c.ExtractFromMesh(bb, !1, !1),
-               transform: Lb
-             }
+         return () => this.removeFeatureFlagsHandler(PP)
+       }
+       updateEarlyAccessFeatureEnrollment(PP, JP, RP) {
+         var AP;
+         const fP = (this._prop("$early_access_features") || []).find((JP => JP.flagKey === PP)),
+           sP = {
+             [`$feature_enrollment/${PP}`]: JP
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6176-L6196` → after: `L9980-L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9980-L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L9980-L10002) · [Before (L6176-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6176-L6196)

```diff
-           {
-             vertexData: Gb,
-             transform: Tb
-           } = Xb(bb[0]);
-         rb && (yield);
-         const kb = new Array(bb.length - 1);
-         for (let xb = 1; xb < bb.length; xb++) kb[xb - 1] = Xb(bb[xb]), rb && (yield);
-         const ib = Gb._mergeCoroutine(Tb, kb, Yb, rb, !Qb);
-         let ab = ib.next();
-         for (; !ab.done;) rb && (yield), ab = ib.next();
-         const lb = ab.value;
-         Vb || (Vb = new vb(fb.name + "_merged", fb.N_()));
-         const Nb = lb._applyToCoroutine(Vb, void 0, rb);
-         let sb = Nb.next();
-         for (; !sb.done;) rb && (yield), sb = Nb.next();
-         if (Vb.checkCollisions = fb.checkCollisions, Vb.sideOrientation = fb.sideOrientation, Qb)
- ... (5 more removed lines; see GitHub link above)
+           SP = {
+             $feature_flag: PP,
+             $feature_enrollment: JP,
+             $set: sP
+           };
+         fP && (SP.$early_access_feature_name = fP.name), RP && (SP.$feature_enrollment_stage = RP);
+         const lP = Lf(Lf({}, this.getFlagVariants()), {}, {
+           [PP]: JP
+         });
+         null === (AP = this._crossTabPersistence) || void 0 === AP || AP.markCrossTabFeatureFlagChanges({
+           $active_feature_flags: [PP],
+           $enabled_feature_flags: [PP],
+           $stored_person_properties: Object.keys(sP)
+         }), this._set({
+           [GP]: Object.keys(Cj(lP)),
+           [vP]: lP,
+ ... (7 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6206-L6207` → after: `L10005-L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10005-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10005-L10009) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6206-L6207)

```diff
-       jYb(bb) {
-         bb._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(bb)
+       getEarlyAccessFeatures(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         const AP = this._prop(SP);
+         !AP || JP ? this._getEarlyAccessFeatures(PP, RP) : PP(AP)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6209-L6214` → after: `L10011-L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10011-L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10011-L10034) · [Before (L6209-L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6209-L6214)

```diff
-       EYb(bb) {
-         const Lb = bb._indexInSourceMeshInstanceArray;
-         if (-1 != Lb) {
-           if (Lb !== this.instances.length - 1) {
-             const bb = this.instances[this.instances.length - 1];
-             this.instances[Lb] = bb, bb._indexInSourceMeshInstanceArray = Lb
+       _getEarlyAccessFeatures(PP, JP) {
+         var RP = this;
+         return BR((function*() {
+           const AP = RP._client;
+           if (!AP) return;
+           const fP = JP ? `&${JP.map((PP=>`stage=${PP}`)).join("&")}` : "";
+           let sP;
+           try {
+             const PP = yield AP.sendRequest(`/api/early_access_features/?token=${AP.projectToken}${fP}`, {
+               target: "api",
+               method: "GET",
+               sentAt: "query"
+             });
+             if (!PP.json) return;
+             sP = PP.json.earlyAccessFeatures, RP._set({
+               [SP]: sP
+ ... (8 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6216` → after: `L10036-L10043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10036-L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10036-L10043) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6216)

```diff
-           bb._indexInSourceMeshInstanceArray = -1, this.instances.pop()
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const PP = this.getFlags(),
+           JP = this.getFlagVariants();
+         return {
+           flags: PP.filter((PP => JP[PP])),
+           flagVariants: Object.keys(JP).filter((PP => JP[PP])).reduce(((PP, RP) => (PP[RP] = JP[RP], PP)), {})
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6219-L6220` → after: `L10046-L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10046-L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10046-L10089) · [Before (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6219-L6220)

```diff
-       _shouldConvertRHS() {
-         return this._scene.useRightHandedSystem && this.sideOrientation === jb.c.CounterClockWiseSideOrientation
+       _fireFeatureFlagsCallbacks(PP) {
+         this._rebuildEventProperties();
+         const {
+           flags: JP,
+           flagVariants: RP
+         } = this._prepareFeatureFlagsForCallbacks();
+         this.featureFlagEventHandlers.forEach((AP => {
+           try {
+             AP(JP, RP, {
+               errorsLoading: PP
+             })
+           } catch (PP) {
+             this._logger.error("Error while running feature flags callback", PP)
+           }
+         }))
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6222-L6224` → after: `L10091-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10091-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10091-L10108) · [Before (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6222-L6224)

```diff
-       _getRenderingFillMode(bb) {
-         const Lb = this.N_();
-         return Lb.forcePointsCloud ? jb.c.PointFillMode : Lb.forceWireframe ? jb.c.WireFrameFillMode : this.overrideRenderingFillMode ?? bb
+       setGroupPropertiesForFlags(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const RP = this._prop("$stored_group_properties") || {},
+           AP = Lf({}, RP);
+         for (const fP of Object.keys(PP)) AP[fP] = Lf(Lf({}, RP[fP]), PP[fP]);
+         this._set({
+           [yP]: AP
+         }), JP && this.reloadFeatureFlags()
+       }
+       resetGroupPropertiesForFlags(PP) {
+         if (PP) {
+           const JP = this._prop("$stored_group_properties") || {};
+           this._set({
+             [yP]: Lf(Lf({}, JP), {}, {
+               [PP]: {}
+             })
+ ... (2 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6226-L6227` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10110-L10111) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6226-L6227)

```diff
-       setMaterialByID(bb) {
-         return this.setMaterialById(bb)
+       reset() {
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "NR"), this._settleReloads(this._activeReloads, "NR"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6229-L6230` → after: `L10113-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10113-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10113-L10144) · [Before (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6229-L6230)

```diff
-       static CreateRibbon(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         throw new Error("Import MeshBuilder to populate this function")
+     };
+     const Uj = dS("[FeatureFlags]");
+     var tj = class {
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(PP, JP)
+       }
+       update(PP, JP) {
+         this._snapshot = ((PP, JP) => {
+           var RP, AP, fP, sP, SP, GP, lP, wP;
+           return {
+             bootstrap: {
+               featureFlags: null !== (RP = null === (AP = PP.bootstrap) || void 0 === AP ? void 0 : AP.featureFlags) && void 0 !== RP ? RP : void 0,
+               featureFlagPayloads: null !== (fP = null === (sP = PP.bootstrap) || void 0 === sP ? void 0 : sP.featureFlagPayloads) && void 0 !== fP ? fP : void 0
+             },
+             remoteRequestsDisabled: JP,
+ ... (16 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6232-L6233` → after: `L10146-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10146-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10146-L10210) · [Before (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6232-L6233)

```diff
-       static CreateDisc(bb, Lb, Qb, Yb, Vb, Hb) {
-         throw new Error("Import MeshBuilder to populate this function")
+     };
+     const bj = PP => cR(PP) && ("RangeError" === PP.name && 0 === PP.message.indexOf("Maximum call stack size exceeded") || "InternalError" === PP.name && "too much recursion" === PP.message),
+       Vj = dS("[Error tracking]"),
+       Ej = "webkit-masked-url:",
+       uj = [{
+         value: "isolatedAPI.contexts.topHostname",
+         exact: !1
+       }, {
+         value: "No response from target",
+         exact: !0
+       }],
+       Pv = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Ej],
+       Jv = ["__firefox__", "__gCrWeb"],
+       Rv = "Refusing to render web experiment since the viewer is a likely bot",
+       Av = {
+         icontains: (PP, JP) => JP.toLowerCase().indexOf(PP.toLowerCase()) > -1,
+ ... (49 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6235-L6236` → after: `L10212-L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10212-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10212-L10233) · [Before (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6235-L6236)

```diff
-       static CreateBox(bb, Lb, Qb, Yb, Vb) {
-         throw new Error("Import MeshBuilder to populate this function")
+     }
+     const Gv = ["debug", "log", "warn", "error", "info"],
+       lv = PP => {
+         for (; null == PP ? void 0 : PP.__rrweb_original__;) PP = PP.__rrweb_original__;
+         return PP
+       },
+       wv = "console",
+       Iv = "__posthogHandledLogsRequestError",
+       gv = (PP, JP) => {
+         const RP = PP instanceof Error ? PP : new Error(JP);
+         return RP[Iv] = !0, RP
+       },
+       jv = PP => !!PP && "object" == typeof PP && !0 === PP[Iv];
+     var vv = class {
+       get _coreLogger() {
+         var PP = this;
+ ... (6 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6238-L6239` → after: `L10235-L10240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10235-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10235-L10240) · [Before (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6238-L6239)

```diff
-       static CreateSphere(bb, Lb, Qb, Yb, Vb, Hb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       constructor(PP, JP) {
+         var RP;
+         this._configSource = PP, this._getSdkContext = JP, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = dS("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var PP, JP;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (PP = this._core) || void 0 === PP || PP.onReconnect(), null === (JP = this._consoleCore) || void 0 === JP || JP.onReconnect())
+         }, this._isLogsEnabled = !!(null === (RP = PP.get()) || void 0 === RP ? void 0 : RP.captureConsoleLogs)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6241-L6242` → after: `L10242-L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10242-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10242-L10243) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6241-L6242)

```diff
-       static CreateHemisphere(bb, Lb, Qb, Yb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       get _isRequestReady() {
+         return !0
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6244-L6245` → after: `L10245-L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10245-L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10245-L10254) · [Before (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6244-L6245)

```diff
-       static CreateCylinder(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
+           try {
+             this._window = typeof window > "u" ? void 0 : window
+           } catch (AP) {
+             this._window = void 0
+           }
+           this._window && (ES(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+         }
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6247-L6248` → after: `L10256-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10256-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10256-L10259) · [Before (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6247-L6248)

```diff
-       static CreateTorus(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _buildCore(PP, JP, RP, AP) {
+         this._listenForReconnect();
+         const fP = Sv(this._configSource.get(), RP);
+         return [new oS(this._createHost(PP, JP), fP, this._coreLogger, (() => this._getSdkContext()), (PP => PP()), void 0, AP), fP]
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6250-L6251` → after: `L10261-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10261-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10261-L10266) · [Before (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6250-L6251)

```diff
-       static CreateTorusKnot(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getCore() {
+         const PP = this._configSource.get();
+         var JP;
+         return this._core && this._resolvedFrom === PP || (null === (JP = this._core) || void 0 === JP || JP.reset(), this._resolvedFrom = PP, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (PP => {
+           this._queue = PP
+         }))), this._core
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6253-L6254` → after: `L10268-L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10268-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10268-L10281) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6253-L6254)

```diff
-       static CreateLines(bb, Lb, Qb, Yb, Vb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getConsoleCore() {
+         const PP = this._configSource.get();
+         var JP;
+         return this._consoleCore && this._consoleResolvedFrom === PP || (null === (JP = this._consoleCore) || void 0 === JP || JP.reset(), this._consoleResolvedFrom = PP, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (PP => {
+           this._consoleQueue = PP
+         }), {
+           serviceNameDefault: "posthog-browser-logs",
+           consoleCapture: !0
+         }, wv)), this._consoleCore
+       }
+       setup(PP) {
+         if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = PP, this._logger = PP.logger.createLogger("[logs]"), hj(PP.kv.initialize(), (() => {
+           this._disposed || this._finishSetup(PP)
+         }))
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6256-L6257` → after: `L10283-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10283-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10283-L10291) · [Before (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6256-L6257)

```diff
-       static CreateDashedLines(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _finishSetup(PP) {
+         var JP;
+         this._listenForReconnect(), (null === (JP = this._configSource.get()) || void 0 === JP ? void 0 : JP.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && PP.kv.get(this._configSource.captureHintKey)) && th … [truncated]
+         let RP = !1;
+         const AP = PP.onRemoteConfig((PP => {
+           var JP;
+           RP = PP.ok && !0 === (null === (JP = PP.config.logs) || void 0 === JP ? void 0 : JP.captureConsoleLogs), this.onRemoteConfig(PP)
+         }));
+         this._disposed ? AP.dispose() : (this._remoteConfigSubscription = AP, RP || this.loadIfEnabled())
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6259-L6260` → after: `L10293-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10293-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10293-L10295) · [Before (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6259-L6260)

```diff
-       static CreatePolygon(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       dispose() {
+         var PP, JP, RP, AP, fP, sP, SP;
+         this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (JP = this._window) || void … [truncated]
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6262-L6263` → after: `L10297-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10297-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10297-L10301) · [Before (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6262-L6263)

```diff
-       static ExtrudePolygon(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       onRemoteConfig(PP) {
+         var JP, RP;
+         if (this._disposed) return;
+         const AP = PP.ok ? null === (JP = PP.config.logs) || void 0 === JP ? void 0 : JP.captureConsoleLogs : void 0;
+         iR(AP) ? this._stopRecorderStartedByPersistedHint() : (null === (RP = this._client) || void 0 === RP || RP.kv.set(this._configSource.captureHintKey, !!AP), AP ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRe … [truncated]
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6265-L6266` → after: `L10303-L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10303-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10303-L10305) · [Before (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6265-L6266)

```diff
-       static ExtrudeShape(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       reset() {
+         var PP, JP, RP, AP;
+         this._stopConsoleRecorder(), null === (PP = this._core) || void 0 === PP || PP.clearQueue(), this._queue = [], null === (JP = this._core) || void 0 === JP || JP.reset(), null === (RP = this._consoleCore) || void 0 === RP || RP.clearQueue(), this._consoleQueue = [], null = … [truncated]
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6268-L6269` → after: `L10307-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10307-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10307-L10308) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6268-L6269)

```diff
-       static ExtrudeShapeCustom(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureLog(PP) {
+         !this._disposed && this._client && this._getCore().captureLog(PP)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6271-L6272` → after: `L10310-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10310-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10310-L10311) · [Before (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6271-L6272)

```diff
-       static CreateLathe(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureConsoleLog(PP) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(PP)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6274-L6275` → after: `L10313-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10313-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10313-L10317) · [Before (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6274-L6275)

```diff
-       static CreatePlane(bb, Lb, Qb, Yb, Vb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureBufferedConsoleLog(PP, JP, RP) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(PP, {
+           context: JP,
+           occurredAtMs: RP
+         })
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6277-L6278` → after: `L10319-L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10319-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10319-L10354) · [Before (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6277-L6278)

```diff
-       static CreateGround(bb, Lb, Qb, Yb, Vb, Hb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _onOptOut() {
+         var PP;
+         this._stopConsoleRecorder(), null === (PP = this._consoleCore) || void 0 === PP || PP.clearQueue(), this._consoleQueue = []
+       }
+       _stopRecorderStartedByPersistedHint() {
+         this._isLogsEnabled || this._stopConsoleRecorder()
+       }
+       _startConsoleRecorder() {
+         var PP, JP = this;
+         if (this._isRecordingConsole || !(null === (PP = this._window) || void 0 === PP ? void 0 : PP.console)) return;
+         const RP = Sv(this._configSource.get()).maxBufferSize;
+         let AP = !0;
+         this._consoleRecorderUnpatchers.push((() => {
+           AP = !1
+         }));
+         for (const fP of Gv) {
+ ... (20 more added lines; see GitHub link above)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6280-L6281` → after: `L10356-L10418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10356-L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10356-L10418) · [Before (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6280-L6281)

```diff
-       static CreateTiledGround(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _recordConsoleEntry(PP, JP, RP) {
+         var AP;
+         if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== JP.length)
+           if (null === (AP = this._client) || void 0 === AP ? void 0 : AP.canCapture) {
+             if (RP > this._consoleBuffer.length) {
+               this._isRecordingConsoleEntry = !0;
+               try {
+                 this._consoleBuffer.push({
+                   level: PP,
+                   args: JP,
+                   occurredAtMs: Date.now(),
+                   context: this._getSdkContext()
+                 })
+               } finally {
+                 this._isRecordingConsoleEntry = !1
+               }
+ ... (47 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6283-L6284` → after: `L10420-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10420-L10421) · [Before (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6283-L6284)

```diff
-       static CreateGroundFromHeightMap(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
-         throw new Error("Import MeshBuilder to populate this function")
+       flushLogs(PP) {
+         this._client && (PP ? this._flushViaTransport(PP) : (this._core && this._core.flush().catch((PP => this._logFlushError(PP))), this._consoleCore && this._consoleCore.flush().catch((PP => this._logFlushError(PP)))))
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6286-L6287` → after: `L10423-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10423-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10423-L10452) · [Before (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6286-L6287)

```diff
-       static CreateTube(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       flush() {
+         var PP = this;
+         return BR((function*() {
+           var JP, RP;
+           const AP = null === (JP = PP._core) || void 0 === JP ? void 0 : JP.flush().catch((JP => PP._logFlushError(JP))),
+             fP = null === (RP = PP._consoleCore) || void 0 === RP ? void 0 : RP.flush().catch((JP => PP._logFlushError(JP)));
+           yield AP, yield fP
+         }))()
+       }
+       _logFlushError(PP) {
+         jv(PP) || this._logger.error("PostHog logs flush failed:", PP)
+       }
+       loadIfEnabled() {
+         if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
+         const PP = this._getConsoleLoader();
+         if (PP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6289-L6290` → after: `L10454-L10470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10454-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10454-L10470) · [Before (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6289-L6290)

```diff
-       static CreatePolyhedron(bb, Lb, Qb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _createHost(PP, JP) {
+         const RP = this._client;
+         return {
+           get isDisabled() {
+             return !1
+           },
+           get optedOut() {
+             return !RP.canCapture
+           },
+           getPersistedProperty: JP => JP === lR.LogsQueue ? PP() : void 0,
+           setPersistedProperty(PP, RP) {
+             PP === lR.LogsQueue && JP(null != RP ? RP : [])
+           },
+           _sendLogsBatch: PP => this._sendLogsBatch(PP),
+           getLibraryId: () => RP.library.name,
+           getLibraryVersion: () => RP.library.version
+ ... (1 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6292-L6293` → after: `L10472-L10520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10472-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10472-L10520) · [Before (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6292-L6293)

```diff
-       static CreateIcoSphere(bb, Lb, Qb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _sendLogsBatch(PP) {
+         return new Promise((JP => {
+           if (kl(this._consecutiveStatusZeroFailures, 3)) return void JP({
+             kind: "fatal",
+             error: gv(void 0, "logs endpoint is unreachable, dropping batch")
+           });
+           let RP = !1;
+           const AP = PP => {
+               RP || (RP = !0, clearTimeout(fP), JP(PP))
+             },
+             fP = setTimeout((() => {
+               this._logger.warn("Logs request timed out before receiving a response"), AP({
+                 kind: "retry-later",
+                 error: gv(void 0, "logs request timed out")
+               })
+             }), 9e4),
+ ... (33 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6295-L6296` → after: `L10522-L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10522-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10522-L10523) · [Before (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6295-L6296)

```diff
-       static CreateDecal(bb, Lb, Qb, Yb, Vb, Hb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _trackEndpointReachability(PP, JP) {
+         (0 !== PP || JP) && (this._consecutiveStatusZeroFailures = ql(PP, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. S … [truncated]
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6298-L6299` → after: `L10525-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10525-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10525-L10530) · [Before (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6298-L6299)

```diff
-       static CreateCapsule(bb, Lb, Qb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _flushViaTransport(PP) {
+         this._queue.length > 0 && this._drainQueueViaTransport(PP, this._queue, this._resolvedConfig, this._client.library.name, (PP => {
+           this._queue = PP
+         })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(PP, this._consoleQueue, this._consoleResolvedConfig, wv, (PP => {
+           this._consoleQueue = PP
+         }))
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6301-L6302` → after: `L10532-L10546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10532-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10532-L10546) · [Before (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6301-L6302)

```diff
-       static ExtendToGoldberg(bb) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _drainQueueViaTransport(PP, JP, RP, AP, fP) {
+         if (0 === JP.length) return;
+         const sP = JP.map((PP => PP.record));
+         fP([]);
+         const SP = mS(sP, WS(RP, this._client.library.name, this._client.library.version), AP, this._client.library.version);
+         this._client.sendRequest("/i/v1/logs", {
+           method: "POST",
+           query: {
+             token: this._client.projectToken
+           },
+           body: SP,
+           compression: "best-available",
+           transport: PP,
+           timeoutMs: 6e4
+         }).catch((PP => this._logFlushError(PP)))
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6324-L6350` → after: `L10549-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10549-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10549-L10564) · [Before (L6324-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6324-L6350)

```diff
-     let Rb = !1;
- 
-     function db() {
-       Rb || (Rb = !0, (0, tb.e)("BABYLON.Mesh", vb))
-     }(Yb = vb.prototype).K9 ?? (Yb.K9 = (0, Cb.e)("Mesh", "K9")), (Vb = vb.prototype).simplify ?? (Vb.simplify = (0, Cb.e)("Mesh", "simplify")), (Hb = vb.prototype).thinInstanceAdd ?? (Hb.thinInstanceAdd = (0, Cb.e)("Mesh", "thinInstanceAdd")), (Sb = vb.prototype).thinInstanceAdd … [truncated]
-   },
-   44613: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Gb
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(40628),
-       Hb = Qb(44337),
-       Sb = Qb(44066),
-       rb = Qb(40749),
-       fb = Qb(42366),
- ... (11 more removed lines; see GitHub link above)
+     const yv = dS("[NetworkMetrics]"),
+       zv = () => {
+         var PP;
+         return (null == bJ || null === (PP = bJ.performance) || void 0 === PP ? void 0 : PP.now) ? bJ.performance.now() : Date.now()
+       },
+       pv = {
+         "http:": 80,
+         "https:": 443
+       },
+       xv = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
+       Lv = (PP, JP) => {
+         var RP;
+         const AP = String(JP);
+         return {
+           method: String(PP).toUpperCase(),
+           url: (null === (RP = dl(AP)) || void 0 === RP ? void 0 : RP.href) || AP
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6352-L6395` → after: `L10566-L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10566-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10566-L10628) · [Before (L6352-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6352-L6395)

```diff
-         set(bb, Lb) {
-           switch (bb.length || fb.d.Warn(`Setting vertex data kind '${Lb}' with an empty array`), Lb) {
-             case Hb.j.PositionKind:
-               this.positions = bb;
-               break;
-             case Hb.j.NormalKind:
-               this.normals = bb;
-               break;
-             case Hb.j.TangentKind:
-               this.tangents = bb;
-               break;
-             case Hb.j.UVKind:
-               this.uvs = bb;
-               break;
-             case Hb.j.UV2Kind:
-               this.uvs2 = bb;
- ... (28 more removed lines; see GitHub link above)
+       },
+       Hv = function(PP, JP, RP, AP, fP, sP) {
+         let SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         try {
+           var GP, lP;
+           const wP = fP();
+           if (!wP) return;
+           const IP = RP || void 0,
+             gP = zv() - AP,
+             jP = dl(JP.url);
+           if (jP && "http:" !== jP.protocol && "https:" !== jP.protocol) return;
+           const vP = {
+               url: (null == jP ? void 0 : jP.href) || JP.url,
+               method: JP.method
+             },
+             yP = ZR(wP.name) ? wP.name(vP) : hR(wP.name) ? wP.name : "http.client.request.duration";
+ ... (47 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6397-L6398` → after: `L10630-L10666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10630-L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10630-L10666) · [Before (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6397-L6398)

```diff
-         applyToMesh(bb, Lb) {
-           return this._applyTo(bb, Lb, !1), this
+       })) : Zv,
+       Dv = (PP, JP) => {
+         var RP;
+         const AP = null == bJ || null === (RP = bJ.XMLHttpRequest) || void 0 === RP ? void 0 : RP.prototype;
+         if (!AP) return Zv;
+         const fP = new WeakMap,
+           sP = Sj(AP, "open", (PP => function() {
+             for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+             try {
+               (() => DI.has(this))() || fP.set(this, Lv(RP[0], RP[1]))
+             } catch (PP) {
+               yv.error("Failed to observe XHR open", PP)
+             }
+             return PP.apply(this, RP)
+           })),
+           SP = Sj(AP, "send", (RP => function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6400-L6401` → after: `L10668-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10668-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10668-L10758) · [Before (L6400-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6400-L6401)

```diff
-         applyToGeometry(bb, Lb) {
-           return this._applyTo(bb, Lb, !1), this
+       },
+       Tv = new WeakMap,
+       hv = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
+       av = {
+         maxStringLength: 2048,
+         truncationSuffix: "..."
+       };
+ 
+     function Yv(PP) {
+       if (PP) return !0 === PP ? {
+         intent: !0,
+         model: !0
+       } : {
+         intent: !1 !== PP.intent,
+         model: !1 !== PP.model
+       }
+ ... (75 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6403-L6404` → after: `L10760-L10971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10760-L10971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10760-L10971) · [Before (L6403-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6403-L6404)

```diff
-         updateMesh(bb) {
-           return this._update(bb), this
+       },
+       Xv = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
+           }
+           get _persistence() {
+             return this._instance.persistence
+           }
+           get started() {
+             var PP;
+             return !!(null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP ? void 0 : PP.isStarted)
+           }
+           get status() {
+             var PP, JP;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (PP = null === (JP = this._lazyLoadedSessionRecording) || void 0 === JP ? void 0 : JP.status) && void 0 !== PP ? PP : this._recordingSta … [truncated]
+ ... (196 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6406-L6413` → after: `L10973-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10973-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10973-L10977) · [Before (L6406-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6406-L6413)

```diff
-         updateGeometry(bb) {
-           return this._update(bb), this
-         }* _applyToCoroutine(bb) {
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             Qb = arguments.length > 2 ? arguments[2] : void 0;
-           if (this.positions && (bb.setVerticesData(Hb.j.PositionKind, this.positions, Lb), Qb && (yield)), this.normals && (bb.setVerticesData(Hb.j.NormalKind, this.normals, Lb), Qb && (yield)), this.tangents && (bb.setVerticesData(Hb.j.TangentKind, this.tangents, Lb), Qb && (yi … [truncated]
-             const Yb = this.positions && this.colors.length === this.positions.length ? 3 : 4;
-             bb.setVerticesData(Hb.j.ColorKind, this.colors, Lb, Yb), this.hasVertexAlpha && void 0 !== bb.hasVertexAlpha && (bb.hasVertexAlpha = !0), Qb && (yield)
+       },
+       ov = {
+         autocapture: class extends Jj {
+           constructor(PP) {
+             super(new Rj(PP)), this.instance = PP
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6415-L6465` → after: `L10979-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10979-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L10979-L11017) · [Before (L6415-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6415-L6465)

```diff
-           if (this.matricesIndices && (bb.setVerticesData(Hb.j.MatricesIndicesKind, this.matricesIndices, Lb), Qb && (yield)), this.matricesWeights && (bb.setVerticesData(Hb.j.MatricesWeightsKind, this.matricesWeights, Lb), Qb && (yield)), this.matricesIndicesExtra && (bb.setVert … [truncated]
-             const Lb = bb;
-             Lb.bC = [];
-             for (const bb of this.materialInfos) new wb.b(bb.materialIndex, bb.verticesStart, bb.verticesCount, bb.indexStart, bb.indexCount, Lb)
-           }
-           return this
-         }
-         _update(bb, Lb, Qb) {
-           return this.positions && bb.updateVerticesData(Hb.j.PositionKind, this.positions, Lb, Qb), this.normals && bb.updateVerticesData(Hb.j.NormalKind, this.normals, Lb, Qb), this.tangents && bb.updateVerticesData(Hb.j.TangentKind, this.tangents, Lb, Qb), this.uvs && bb.updat … [truncated]
-         }
-         static _TransformVector3Coordinates(bb, Lb) {
-           let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-             Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.length;
-           const Hb = Vb.h.jG[0],
-             Sb = Vb.h.jG[1];
-           for (let rb = Qb; rb < Qb + Yb; rb += 3) Vb.l.FromArrayToRef(bb, rb, Hb), Vb.l.TransformCoordinatesToRef(Hb, Lb, Sb), bb[rb] = Sb.x, bb[rb + 1] = Sb.y, bb[rb + 2] = Sb.z
- ... (35 more removed lines; see GitHub link above)
+         },
+         historyAutocapture: class {
+           constructor(PP) {
+             this._isFlushingPageview = !1, this._instance = PP, this._lastLocation = this._getCurrentLocation()
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get isEnabled() {
+             const PP = this._getCaptureOptions();
+             return !!(PP.path || PP.search || this._shouldCaptureHashChanges(PP))
+           }
+           startIfEnabled() {
+             this.isEnabled && (eS.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
+           }
+           startIfEnabledOrStop() {
+ ... (23 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6470-L6512` → after: `L11020-L11042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11020-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11020-L11042) · [Before (L6470-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6470-L6512)

```diff
-           return Lb
-         }
-         merge(bb) {
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           const Hb = Array.isArray(bb) ? bb.map((bb => ({
-             vertexData: bb
-           }))) : [{
-             vertexData: bb
-           }];
-           return (0, Ab.j)(this._mergeCoroutine(void 0, Hb, Lb, !1, Qb, Yb, Vb))
-         }* _mergeCoroutine(Lb, Qb) {
-           let Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             Vb = arguments.length > 3 ? arguments[3] : void 0,
- ... (27 more removed lines; see GitHub link above)
+           _getCaptureOptions() {
+             const PP = this._instance.config.capture_pageview;
+             return "history_change" === PP ? {
+               path: !0
+             } : nR(PP) ? PP : {}
+           }
+           _shouldCaptureHashChanges() {
+             return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
+           }
+           _hasLocationChanged(PP) {
+             const JP = this._getCaptureOptions(),
+               RP = this._lastLocation;
+             return !(!RP || !(JP.path && PP.pathname !== RP.pathname || JP.search && PP.search !== RP.search || this._shouldCaptureHashChanges(JP) && PP.hash !== RP.hash))
+           }
+           _capturePageview(PP) {
+             let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (7 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6514-L6524` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11044) · [Before (L6514-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6514-L6524)

```diff
-             rb.sort(((bb, Lb) => {
-               const Qb = bb.vertexData.materialInfos ? bb.vertexData.materialInfos[0].materialIndex : 0,
-                 Yb = Lb.vertexData.materialInfos ? Lb.vertexData.materialInfos[0].materialIndex : 0;
-               return Qb > Yb ? 1 : Qb === Yb ? 0 : -1
-             }));
-             for (const Lb of rb) {
-               const Qb = Lb.vertexData;
-               if (bb = Qb.materialInfos ? Qb.materialInfos[0].materialIndex : 0, Sb && Sb.materialIndex === bb) Sb.indexCount += Qb.indices.length, Sb.verticesCount += Qb.positions.length / 3;
-               else {
-                 const Lb = new Xb;
-                 Lb.materialIndex = bb, Lb.indexStart = Yb, Lb.indexCount = Qb.indices.length, Lb.verticesStart = Vb, Lb.verticesCount = Qb.positions.length / 3, Hb.push(Lb), Sb = Lb
+                 JP ? (this._pendingPageview = RP, Promise.resolve().then((() => this._flushPendingPageview()))) : RP()
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6526` → after: `L11046-L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11046-L11048) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6526)

```diff
-               Yb += Qb.indices.length, Vb += Qb.positions.length / 3
+               this._lastLocation = RP
+             } catch (JP) {
+               eS.error(`Error capturing ${PP} pageview`, JP)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6528-L6539` → after: `L11050-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11050-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11050-L11064) · [Before (L6528-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6528-L6539)

```diff
-             const fb = rb.splice(0, 1)[0];
-             Ab = fb.vertexData, Lb = fb.transform, mb = rb.map((bb => bb.vertexData)), Qb = rb, this.materialInfos = Hb
-           }
-           const Fb = mb.reduce(((bb, Lb) => bb + (Lb.indices?.length ?? 0)), Ab.indices?.length ?? 0);
-           let wb = Sb || mb.some((bb => bb.indices === Ab.indices)) ? Ab.indices?.slice() : Ab.indices;
-           if (Fb > 0) {
-             let Hb = wb?.length ?? 0;
-             if (wb || (wb = new Array(Fb)), wb.length !== Fb) {
-               if (Array.isArray(wb)) wb.length = Fb;
-               else {
-                 const bb = Yb || wb instanceof Uint32Array ? new Uint32Array(Fb) : new Uint16Array(Fb);
-                 bb.set(wb), wb = bb
+           }
+           _isUrlChanging(PP) {
+             var JP, RP;
+             return !(iR(PP) || !bJ) && (null === (JP = dl(String(PP))) || void 0 === JP ? void 0 : JP.href) !== (null === (RP = bJ.location) || void 0 === RP ? void 0 : RP.href)
+           }
+           _flushPendingPageview() {
+             const PP = this._pendingPageview;
+             if (PP) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 PP()
+               } catch (PP) {
+                 eS.error("Error capturing deferred pageview", PP)
+               } finally {
+                 this._isFlushingPageview = !1
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6541` → after: `L11066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11066) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6541)

```diff
-               Lb && Lb.determinant() < 0 && bb._FlipFaces(wb, 0, Hb)
+               this._lastLocation = this._getCurrentLocation()
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6554-L6575` → after: `L11069-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11069-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11069-L11075) · [Before (L6554-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6554-L6575)

```diff
-           return this.indices = wb, this.positions = bb._MergeElement(Hb.j.PositionKind, Ab.positions, Lb, Qb.map((bb => [bb.vertexData.positions, bb.transform]))), Vb && (yield), Ab.normals && (this.normals = bb._MergeElement(Hb.j.NormalKind, Ab.normals, Lb, Qb.map((bb => [bb.ve … [truncated]
-         }
-         static _MergeElement(Lb, Qb, Yb, Vb) {
-           const Sb = Vb.filter((bb => null !== bb[0] && void 0 !== bb[0]));
-           if (!Qb && 0 == Sb.length) return Qb;
-           if (!Qb) return this._MergeElement(Lb, Sb[0][0], Sb[0][1], Sb.slice(1));
-           const rb = Sb.reduce(((bb, Lb) => bb + Lb[0].length), Qb.length),
-             fb = Lb === Hb.j.PositionKind ? bb._TransformVector3Coordinates : Lb === Hb.j.NormalKind ? bb._TransformVector3Normals : Lb === Hb.j.TangentKind ? bb._TransformVector4Normals : () => {};
-           if (Qb instanceof Float32Array) {
-             const bb = new Float32Array(rb);
-             bb.set(Qb), Yb && fb(bb, Yb, 0, Qb.length);
-             let Lb = Qb.length;
-             for (const [Qb, Yb] of Sb) bb.set(Qb, Lb), Yb && fb(bb, Yb, Lb, Qb.length), Lb += Qb.length;
-             return bb
-           } {
-             const bb = new Array(rb);
- ... (6 more removed lines; see GitHub link above)
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const PP = () => {
+               this._capturePageview("popstate")
+             };
+             ES(bJ, "popstate", PP), this._popstateListener = () => {
+               bJ && bJ.removeEventListener("popstate", PP)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6579-L6590` → after: `L11078-L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11078-L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11078-L11081) · [Before (L6579-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6579-L6590)

```diff
-         }
-         _validate() {
-           if (!this.positions) throw new Fb.f("Positions are required", Fb.e.MeshInvalidPositionsError);
-           const bb = (bb, Lb) => {
-               const Qb = (0, Hb.f)(bb);
-               if (Lb.length % Qb !== 0) throw new Error("The " + bb + "s array count must be a multiple of " + Qb);
-               return Lb.length / Qb
-             },
-             Lb = bb(Hb.j.PositionKind, this.positions),
-             Qb = (Qb, Yb) => {
-               const Vb = bb(Qb, Yb);
-               if (Vb !== Lb) throw new Error("The " + Qb + "s element count (" + Vb + ") does not match the positions count (" + Lb + ")")
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const PP = () => {
+               this._capturePageview("hashchange")
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6592-L6610` → after: `L11083-L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11083-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11083-L11084) · [Before (L6592-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6592-L6610)

```diff
-           this.normals && Qb(Hb.j.NormalKind, this.normals), this.tangents && Qb(Hb.j.TangentKind, this.tangents), this.uvs && Qb(Hb.j.UVKind, this.uvs), this.uvs2 && Qb(Hb.j.UV2Kind, this.uvs2), this.uvs3 && Qb(Hb.j.UV3Kind, this.uvs3), this.uvs4 && Qb(Hb.j.UV4Kind, this.uvs4),  … [truncated]
-         }
-         clone() {
-           const Lb = this.serialize();
-           return bb.Parse(Lb)
-         }
-         serialize() {
-           const bb = {};
-           if (this.positions && (bb.positions = Array.from(this.positions)), this.normals && (bb.normals = Array.from(this.normals)), this.tangents && (bb.tangents = Array.from(this.tangents)), this.uvs && (bb.uvs = Array.from(this.uvs)), this.uvs2 && (bb.uvs2 = Array.from(this.u … [truncated]
-             bb.materialInfos = [];
-             for (const Lb of this.materialInfos) {
-               const Qb = {
-                 indexStart: Lb.indexStart,
-                 indexCount: Lb.indexCount,
-                 materialIndex: Lb.materialIndex,
-                 verticesStart: Lb.verticesStart,
- ... (3 more removed lines; see GitHub link above)
+             ES(bJ, "hashchange", PP), this._hashchangeListener = () => {
+               bJ && bJ.removeEventListener("hashchange", PP)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6613-L6630` → after: `L11087-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11087-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11087-L11109) · [Before (L6613-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6613-L6630)

```diff
-           return bb
-         }
-         static ExtractFromMesh(Lb, Qb, Yb) {
-           return bb._ExtractFrom(Lb, Qb, Yb)
-         }
-         static ExtractFromGeometry(Lb, Qb, Yb) {
-           return bb._ExtractFrom(Lb, Qb, Yb)
-         }
-         static _ExtractFrom(Lb, Qb, Yb) {
-           const Vb = new bb;
-           if (Lb.isVerticesDataPresent(Hb.j.PositionKind) && (Vb.positions = Lb.getVerticesData(Hb.j.PositionKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.NormalKind) && (Vb.normals = Lb.getVerticesData(Hb.j.NormalKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.TangentKind) && (Vb. … [truncated]
-             const bb = Lb.geometry || Lb,
-               Sb = bb.getVertexBuffer(Hb.j.ColorKind),
-               rb = bb.getVerticesData(Hb.j.ColorKind, Qb, Yb);
-             if (3 === Sb.getSize()) {
-               const bb = new Float32Array(4 * rb.length / 3);
- ... (2 more removed lines; see GitHub link above)
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
+           }
+           constructor(PP) {
+             var JP;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = PP, this._enabledServerSide = !!(null === (JP = this.instance.persistence) || void 0 === JP ? void 0 : JP.props[NP]), this.rageclicks = new bg(PP.config.rageclick)
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get flushIntervalMilliseconds() {
+             let PP = 5e3;
+             return nR(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (PP = this._config.capture_heatmaps.flush_interval_milliseconds), PP
+           }
+ ... (7 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6632-L6633` → after: `L11111-L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11111-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11111-L11112) · [Before (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6632-L6633)

```diff
-               if (4 !== Sb.getSize()) throw new Error(`Unexpected number of color components: ${Sb.getSize()}`);
-               Vb.colors = rb
+               var PP;
+               clearInterval(null !== (PP = this._flushInterval) && void 0 !== PP ? PP : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6636-L6733` → after: `L11115-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11115-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11115-L11173) · [Before (L6636-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6636-L6733)

```diff
-           return Lb.isVerticesDataPresent(Hb.j.MatricesIndicesKind) && (Vb.matricesIndices = Lb.getVerticesData(Hb.j.MatricesIndicesKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.MatricesWeightsKind) && (Vb.matricesWeights = Lb.getVerticesData(Hb.j.MatricesWeightsKind, Qb, Yb)), L … [truncated]
-         }
-         static CreateRibbon(bb) {
-           throw (0, Sb.h)("ribbonBuilder")
-         }
-         static CreateBox(bb) {
-           throw (0, Sb.h)("boxBuilder")
-         }
-         static CreateTiledBox(bb) {
-           throw (0, Sb.h)("tiledBoxBuilder")
-         }
-         static CreateTiledPlane(bb) {
-           throw (0, Sb.h)("tiledPlaneBuilder")
-         }
-         static CreateSphere(bb) {
-           throw (0, Sb.h)("sphereBuilder")
- ... (82 more removed lines; see GitHub link above)
+           onRemoteConfig(PP) {
+             if (!PP.ok) return;
+             const JP = PP.config;
+             if (!("heatmaps" in JP)) return;
+             const RP = !!JP.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [NP]: RP
+             }), this._enabledServerSide = RP, this.startIfEnabled()
+           }
+           getAndClearBuffer() {
+             const PP = this._buffer;
+             return this._buffer = void 0, PP
+           }
+           _onDeadClick(PP) {
+             Lj(PP.originalEvent) && this._onClick(PP.originalEvent, "deadclick")
+           }
+ ... (43 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6737` → after: `L11176-L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11176-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11176-L11342) · [Before (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6737)

```diff
-           for (Hb = 0; Hb < Qb.length / 3; Hb++) wb = Qb[3 * Hb], Xb = Qb[3 * Hb + 1], Gb = Qb[3 * Hb + 2], Tb = Math.sqrt(wb * wb + Xb * Xb + Gb * Gb), Tb = 0 === Tb ? 1 : Tb, wb /= Tb, Xb /= Tb, Gb /= Tb, Qb[3 * Hb] = wb, Qb[3 * Hb + 1] = Xb, Qb[3 * Hb + 2] = Gb
+           _onClick(PP) {
+             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
+             var RP;
+             if (OG(PP.target) || !Lj(PP)) return;
+             const AP = this._getProperties(PP, JP);
+             (null === (RP = this.rageclicks) || void 0 === RP ? void 0 : RP.isRageClick(PP.clientX, PP.clientY, (new Date).getTime())) && fl(dG(PP), this.instance.config.rageclick) && this._capture(Lf(Lf({}, AP), {}, {
+               type: "rageclick"
+             })), this._capture(AP)
+           }
+           _onMouseMove(PP) {
+             !OG(PP.target) && Lj(PP) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
+               this._capture(this._getProperties(PP, "mousemove"))
+             }), 500))
+           }
+           _capture(PP) {
+             if (!bJ) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6739-L6749` → after: `L11344-L11358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11344-L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11344-L11358) · [Before (L6739-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6739-L6749)

```diff
-         static _ComputeSides(Lb, Qb, Yb, Hb, Sb, rb, fb) {
-           const mb = Yb.length,
-             Ab = Hb.length;
-           let Fb, wb;
-           switch (Lb = Lb || bb.DEFAULTSIDE) {
-             case bb.FRONTSIDE:
-               break;
-             case bb.BACKSIDE:
-               for (Fb = 0; Fb < mb; Fb += 3) {
-                 const bb = Yb[Fb];
-                 Yb[Fb] = Yb[Fb + 2], Yb[Fb + 2] = bb
+       },
+       Nv = {
+         exceptionObserver: class {
+           constructor(PP) {
+             var JP;
+             this._startCapturing = () => {
+               var PP;
+               if (!bJ || !this.isEnabled || !(null === (PP = GR.__PosthogExtensions__) || void 0 === PP ? void 0 : PP.errorWrappingFunctions)) return;
+               const JP = GR.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 RP = GR.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 AP = GR.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = JP(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = RP(this.captureExceptio … [truncated]
+               } catch (PP) {
+                 Aj.error("failed to start", PP), this._stopCapturing()
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6751-L6763` → after: `L11360-L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11360-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11360-L11538) · [Before (L6751-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6751-L6763)

```diff
-               for (wb = 0; wb < Ab; wb++) Hb[wb] = -Hb[wb];
-               break;
-             case bb.DOUBLESIDE: {
-               const bb = Qb.length,
-                 Lb = bb / 3;
-               for (let Yb = 0; Yb < bb; Yb++) Qb[bb + Yb] = Qb[Yb];
-               for (Fb = 0; Fb < mb; Fb += 3) Yb[Fb + mb] = Yb[Fb + 2] + Lb, Yb[Fb + 1 + mb] = Yb[Fb + 1] + Lb, Yb[Fb + 2 + mb] = Yb[Fb] + Lb;
-               for (wb = 0; wb < Ab; wb++) Hb[Ab + wb] = -Hb[wb];
-               const Xb = Sb.length;
-               let Gb;
-               for (Gb = 0; Gb < Xb; Gb++) Sb[Gb + Xb] = Sb[Gb];
-               for (rb = rb || new Vb.m(0, 0, 1, 1), fb = fb || new Vb.m(0, 0, 1, 1), Gb = 0, Fb = 0; Fb < Xb / 2; Fb++) Sb[Gb] = rb.x + (rb.z - rb.x) * Sb[Gb], Sb[Gb + 1] = rb.y + (rb.w - rb.y) * Sb[Gb + 1], Sb[Gb + Xb] = fb.x + (fb.z - fb.x) * Sb[Gb + Xb], Sb[Gb + Xb + 1] = fb.y … [truncated]
-               break
+             }, this._instance = PP, this._remoteEnabled = !!(null === (JP = this._instance.persistence) || void 0 === JP ? void 0 : JP.props[cP]), this._rateLimiter = new tR(Lf(Lf({}, function() {
+               let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+               var JP, RP, AP, fP;
+               return {
+                 refillRate: null !== (JP = null !== (RP = PP.exceptionRateLimiterRefillRate) && void 0 !== RP ? RP : PP.__exceptionRateLimiterRefillRate) && void 0 !== JP ? JP : 1,
+                 bucketSize: null !== (AP = null !== (fP = PP.exceptionRateLimiterBucketSize) && void 0 !== fP ? fP : PP.__exceptionRateLimiterBucketSize) && void 0 !== AP ? AP : 10
+               }
+             }(this._instance.config.error_tracking)), {}, {
+               refillInterval: 1e4,
+               _logger: Aj
+             })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
+           }
+           _requiredConfig() {
+             const PP = this._instance.config.capture_exceptions;
+             let JP = {
+               capture_unhandled_errors: !1,
+ ... (163 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6766-L6800` → after: `L11541-L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11541-L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11541-L11580) · [Before (L6766-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6766-L6800)

```diff
-         }
-         static Parse(Lb) {
-           const Qb = new bb,
-             Yb = Lb.positions;
-           Yb && Qb.set(Yb, Hb.j.PositionKind);
-           const Vb = Lb.normals;
-           Vb && Qb.set(Vb, Hb.j.NormalKind);
-           const Sb = Lb.tangents;
-           Sb && Qb.set(Sb, Hb.j.TangentKind);
-           const fb = Lb.uvs;
-           fb && Qb.set(fb, Hb.j.UVKind);
-           const mb = Lb.uvs2;
-           mb && Qb.set(mb, Hb.j.UV2Kind);
-           const Ab = Lb.uvs3;
-           Ab && Qb.set(Ab, Hb.j.UV3Kind);
-           const Fb = Lb.uvs4;
- ... (19 more removed lines; see GitHub link above)
+           sendExceptionEvent(PP) {
+             try {
+               const JP = PP.$exception_list;
+               if (this._isExceptionList(JP)) {
+                 if (this._matchesSuppressionRule(JP)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Vj.info("Skipping exception capture because a suppression rule matched");
+                 if (!this._captureExtensionExceptions && this._isExtensionException(JP)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Vj.info("Skipping exception capture because it was thrown by an extension");
+                 if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(JP)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Vj.info("Skipping exception capture because it was thrown by an injected brow … [truncated]
+                 if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(JP)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Vj.info("Skipping exception capture because it was thrown by the PostHo … [truncated]
+               }
+               const RP = this._exceptionStepsConfig.enabled && iR(PP.$exception_steps) ? this._addBufferedExceptionSteps(PP) : PP,
+                 AP = function() {
+                   if ("u" > typeof process) {
+                     var PP;
+                     const JP = null === (PP = {
+                       NODE_ENV: "production",
+                       PUBLIC_URL: "",
+ ... (24 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6803` → after: `L11583-L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11583-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11583-L11688) · [Before (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6803)

```diff
-           return Qb
+           _addBufferedExceptionSteps(PP) {
+             try {
+               const JP = this._exceptionStepsBuffer.getAttachable();
+               return 0 === JP.length ? PP : Lf(Lf({}, PP), {}, {
+                 $exception_steps: JP
+               })
+             } catch (fP) {
+               return Vj.error("Failed to read buffered exception steps. Capturing exception without steps.", fP), PP
+             }
+           }
+           _addDroppedExceptionStep(PP) {
+             this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
+               [ls]: PP,
+               [ws]: (new Date).toISOString()
+             })
+           }
+ ... (90 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6934-L7013` → after: `L11691-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11691-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11691-L11710) · [Before (L6934-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L6934-L7013)

```diff
-       set: function(bb) {
-         const Lb = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
-         bb <= (Lb ? Lb.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = bb)
-       },
-       enumerable: !0,
-       configurable: !0
-     }), Sb.b.prototype._thinInstanceCreateMatrixBuffer = function(bb, Lb) {
-       let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const Yb = new rb.b(this.MG(), Lb, !Qb, 16, !1, !0);
-       for (let Vb = 0; Vb < 4; Vb++) this.setVerticesBuffer(Yb.createVertexBuffer(bb + Vb, 4 * Vb, 4));
-       return Yb
-     }, Sb.b.prototype.yYb = function(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       if (Qb = Qb || 16, "matrix" === bb) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Lb ? Lb.length : 32 * Qb, this._thinInstanceDataStorage.matrixData = Lb, this._thin … [truncated]
-       else if ("previousMatrix" === bb) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Lb, null !== Lb && (this._thinInstanceDataStorage.previousMatrixBuf … [truncated]
- ... (64 more removed lines; see GitHub link above)
+       cv = Lf({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(PP) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = PP
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(PP) {
+             if (!PP.ok) return;
+             const JP = PP.config;
+             if ("productTours" in JP) {
+               var RP, AP;
+ ... (4 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7015-L7348` → after: `L11712-L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11712-L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11712-L11806) · [Before (L7015-L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7015-L7348)

```diff
-             return !(!isFinite(ab.x) || !isFinite(Nb.x)) && (bb.W9().reConstruct(Nb, sb), bb.rawBoundingInfo = new Hb.b(ab, lb), function(bb, Lb) {
-               bb.length = 0;
-               for (let Qb = 0; Qb < Lb.boundingBox.vectors.length; ++Qb) bb.push(Lb.boundingBox.vectors[Qb].clone())
-             }(Lb, bb.rawBoundingInfo), bb._updateBoundingInfo(), !0)
-           }(this, Sb, Qb)) return;
-         Vb && this.bakedVertexAnimationManager?.isEnabled && mb(this) ? this.refreshBoundingInfo({
-           applySkeleton: Lb,
-           applyMorph: Qb,
-           applyBakedVertexAnimation: !0,
-           updatePositionsArray: !1
-         }) : this.refreshBoundingInfo(Lb, Qb);
-         const bb = this.W9();
-         this.rawBoundingInfo = new Hb.b(bb.minimum, bb.maximum)
-       }
-       const Gb = this.W9(),
-         Tb = this._thinInstanceDataStorage.matrixData;
- ... (318 more removed lines; see GitHub link above)
+           }
+           loadIfEnabled() {
+             !this._productTourManager && Zj(this._instance) && this._loadScript((() => this._startProductTours()))
+           }
+           _loadScript(PP) {
+             var JP, RP, AP;
+             (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.generateProductTours) ? PP(): null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, "product-tours … [truncated]
+               JP ? Hj.error("Could not load product tours script", JP) : PP()
+             }))
+           }
+           _startProductTours() {
+             var PP;
+             !this._productTourManager && (null === (PP = GR.__PosthogExtensions__) || void 0 === PP ? void 0 : PP.generateProductTours) && (this._productTourManager = GR.__PosthogExtensions__.generateProductTours(this._instance, !0))
+           }
+           getProductTours(PP) {
+             let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (79 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7350-L7356` → after: `L11808-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11808-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11808-L11831) · [Before (L7350-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7350-L7356)

```diff
-         rotate(Lb, Qb, Yb) {
-           let Vb;
-           if (Lb.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.sYb(0)), Yb && 0 !== Yb) {
-             if (this.parent) {
-               const bb = this.parent.getWorldMatrix(),
-                 Yb = Fb.h.Matrix[0];
-               bb.invertToRef(Yb), Lb = Fb.l.TransformNormal(Lb, Yb), bb.determinant() < 0 && (Qb *= -1)
+       }, rv),
+       Fv = {
+         siteApps: class {
+           constructor(PP) {
+             this._instance = PP, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(PP, JP) {
+             if (!JP) return;
+             const RP = this.globalsForEvent(JP);
+             this._bufferedInvocations.push(RP), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var PP;
+ ... (8 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7381-L7413` → after: `L11834-L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11834-L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11834-L11862) · [Before (L7381-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7381-L7413)

```diff
-           return this
-         }
-         addRotation(bb, Lb, Qb) {
-           let Yb;
-           this.rotationQuaternion ? Yb = this.rotationQuaternion : (Yb = Fb.h.Quaternion[1], Fb.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Yb));
-           const Vb = Fb.h.Quaternion[0];
-           return Fb.d.RotationYawPitchRollToRef(Lb, bb, Qb, Vb), Yb.multiplyInPlace(Vb), this.rotationQuaternion || Yb.toEulerAnglesToRef(this.rotation), this
-         }
-         _getEffectiveParent() {
-           return this.parent
-         }
-         isWorldMatrixCameraDependent() {
-           return this._infiniteDistance && !this.parent || this._billboardMode !== bb.BILLBOARDMODE_NONE
-         }
-         computeWorldMatrix() {
-           let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
- ... (17 more removed lines; see GitHub link above)
+           globalsForEvent(PP) {
+             var JP, RP, AP, fP, sP, SP, GP;
+             if (!PP) throw new Error("Event payload is required");
+             const lP = {},
+               wP = this._instance.get_property("$groups") || [],
+               IP = this._instance.get_property("$stored_group_properties") || {};
+             for (const [vP, yP] of Object.entries(IP)) lP[vP] = {
+               id: wP[vP],
+               type: vP,
+               properties: yP
+             };
+             const {
+               $set_once: gP,
+               $set: jP
+             } = PP;
+             return {
+ ... (13 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7415-L7478` → after: `L11864-L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11864-L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11864-L11933) · [Before (L7415-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7415-L7478)

```diff
-           } else rb = bb._TmpRotation, Fb.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, rb);
-           if (this._usePivotMatrix) {
-             const bb = Fb.h.Matrix[1];
-             Fb.c.ScalingToRef(Sb.x, Sb.y, Sb.z, bb);
-             const Lb = Fb.h.Matrix[0];
-             rb.toRotationMatrix(Lb), this._pivotMatrix.multiplyToRef(bb, Fb.h.Matrix[4]), Fb.h.Matrix[4].multiplyToRef(Lb, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else Fb.c.ComposeToRef(Sb, rb, fb, this._localMatrix);
-           if (Hb && Hb.getWorldMatrix) {
-             if (Lb && Hb.computeWorldMatrix(Lb), this.billboardMode) {
-               if (this._transformToBoneReferal) {
-                 const bb = this.parent;
-                 bb.getSkeleton().prepare(), bb.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Fb.h.Matrix[7])
-               } else Fb.h.Matrix[7].qD(Hb.getWorldMatrix());
-               const Lb = Fb.h.jG[5],
-                 Qb = Fb.h.jG[6],
-                 Yb = Fb.h.Quaternion[0];
- ... (48 more removed lines; see GitHub link above)
+           }
+           _prepareElementForSiteApp(PP) {
+             var JP;
+             const RP = null === (JP = PP.tagName) || void 0 === JP ? void 0 : JP.toLowerCase();
+             return "style" === RP && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(PP) || (Dj.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === RP && this._instance.con … [truncated]
+           }
+           _patchSiteAppElementInsertionMethods() {
+             var PP, JP, RP, AP, fP, sP, SP, GP;
+             if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
+             const lP = null == uJ ? void 0 : uJ.defaultView,
+               wP = null == lP || null === (PP = lP.Node) || void 0 === PP ? void 0 : PP.prototype;
+             if (!lP || !wP) return () => {};
+             if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
+             const IP = [],
+               gP = this,
+               jP = new WeakSet,
+ ... (54 more added lines; see GitHub link above)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7481-L7504` → after: `L11936-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11936-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11936-L11943) · [Before (L7481-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7481-L7504)

```diff
-           this.gF.vYb(1, 1, 1), this.position.vYb(0, 0, 0), this.rotation.vYb(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Fb.d.Identity()), this._worldMatrix = Fb.c.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(bb) {
-           return this.onAfterWorldMatrixUpdateObservable.add(bb), this
-         }
-         unregisterAfterWorldMatrixUpdate(bb) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(bb), this
-         }
-         getPositionInCameraSpace() {
-           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return bb || (bb = this.N_().activeCamera), Fb.l.TransformCoordinates(this.getAbsolutePosition(), bb.getViewMatrix())
-         }
-         getDistanceToCamera() {
-           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return bb || (bb = this.N_().activeCamera), this.getAbsolutePosition().subtract(bb.globalPosition).length()
- ... (8 more removed lines; see GitHub link above)
+           _runWithPreparedSiteAppElements(PP) {
+             let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+             const RP = this._patchSiteAppElementInsertionMethods();
+             try {
+               const AP = PP(RP);
+               return JP && RP(), AP
+             } catch (PP) {
+               throw RP(), PP
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7507` → after: `L11946-L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L11946-L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L11946-L12017) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7507)

```diff
-           return Vb
+           setupSiteApp(PP) {
+             const JP = this.apps[PP.id],
+               RP = () => {
+                 var RP;
+                 !JP.errored && this._bufferedInvocations.length && (Dj.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${PP.id}`), this._bufferedInvocations.forEach((PP => this._runWithPreparedSiteAppElements((() => {
+                   var RP;
+                   return null === (RP = JP.processEvent) || void 0 === RP ? void 0 : RP.call(JP, PP)
+                 })))), JP.processedBuffer = !0), Object.values(this.apps).every((PP => PP.processedBuffer || PP.errored)) && (null === (RP = this._stopBuffering) || void 0 === RP || RP.call(this))
+               };
+             let AP = !1;
+             const fP = fP => {
+               JP.errored = !fP, JP.loaded = !0, Dj.info(`Site app with id ${PP.id} ${fP?"loaded":"errored"}`), AP && RP()
+             };
+             try {
+               const {
+                 processEvent: RP
+ ... (56 more added lines; see GitHub link above)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7509-L7511` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12019-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12019-L12053) · [Before (L7509-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7509-L7511)

```diff
-         serialize(bb) {
-           const Lb = mb.b.Serialize(this, bb);
-           return Lb.type = this.getClassName(), Lb.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Lb), Lb.localMatrix = this.getPivotMatrix().hrb(), Lb.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Lb.o_ = !0), mb.b.AppendSerializedAnimation … [truncated]
+       },
+       kv = {
+         tracingHeaders: class {
+           constructor(PP) {
+             this._instance = PP, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const PP = this._syncHostnamesForPatch();
+               var JP, RP;
+               PP ? (TR(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (JP = GR.__PosthogExtensions__) || void 0 === JP || null === (JP = JP.tracingHeadersPatchFns) || void 0 === JP ? void 0 : JP._patchXHR(PP, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(PP) {
+             var JP, RP, AP;
+             (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.tracingHeadersPatchFns) ? PP(): null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7513-L7515` → after: `L12055-L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12055-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12055-L12084) · [Before (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7513-L7515)

```diff
-         getChildTransformNodes(Lb, Qb) {
-           const Yb = [];
-           return this._getDescendants(Yb, Lb, (Lb => (!Qb || Qb(Lb)) && Lb instanceof bb)), Yb
+       },
+       qv = Lf({
+         surveys: class extends ij {
+           constructor(PP) {
+             var JP;
+             super(new oj(PP), (JP = PP, {
+               get projectToken() {
+                 return JP.config.token
+               },
+               kv: new Xj(JP)
+             })), this._instance = PP
+           }
+           _sendSurveysRequest(PP, JP) {
+             const RP = JP.query ? iI(PP, JP.query) : PP;
+             return new Promise((PP => {
+               var AP;
+ ... (14 more added lines; see GitHub link above)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7517-L7521` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12086-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12086-L12090) · [Before (L7517-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7517-L7521)

```diff
-         dispose(bb) {
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.N_().stopAnimation(this), this.N_().removeTransformNode(this), this._parentContainer) {
-             const bb = this._parentContainer.transformNodes.indexOf(this);
-             bb > -1 && this._parentContainer.transformNodes.splice(bb, 1), this._parentContainer = null
+       }, rv),
+       ev = {
+         toolbar: class {
+           constructor(PP) {
+             this.instance = PP
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7523-L7525` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12092-L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12092-L12093) · [Before (L7523-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7523-L7525)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), bb) {
-             const bb = this.getChildTransformNodes(!0);
-             for (const Lb of bb) Lb.parent = null, Lb.computeWorldMatrix(!0)
+           _setToolbarState(PP) {
+             GR.ph_toolbar_state = PP
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7527-L7557` → after: `L12095-L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12095-L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12095-L12124) · [Before (L7527-L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7527-L7557)

```diff
-           super.dispose(bb, Lb)
-         }
-         normalizeToUnitCube() {
-           let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             Qb = arguments.length > 2 ? arguments[2] : void 0,
-             Yb = null,
-             Vb = null;
-           Lb && (this.rotationQuaternion ? (Vb = this.rotationQuaternion.clone(), this.rotationQuaternion.vYb(0, 0, 0, 1)) : this.rotation && (Yb = this.rotation.clone(), this.rotation.vYb(0, 0, 0)));
-           const Hb = this.getHierarchyBoundingVectors(bb, Qb),
-             Sb = Hb.max.subtract(Hb.min),
-             rb = Math.max(Sb.x, Sb.y, Sb.z);
-           if (0 === rb) return this;
-           const fb = 1 / rb;
-           return this.gF.scaleInPlace(fb), Lb && (this.rotationQuaternion && Vb ? this.rotationQuaternion.qD(Vb) : this.rotation && Yb && this.rotation.qD(Yb)), this
-         }
- ... (15 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var PP;
+             return null !== (PP = GR.ph_toolbar_state) && void 0 !== PP ? PP : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var AP, fP;
+             if (uS(this.instance.config)) return !1;
+             if (!bJ || !uJ) return !1;
+             PP = null !== (AP = PP) && void 0 !== AP ? AP : bJ.location, RP = null !== (fP = RP) && void 0 !== fP ? fP : bJ.history;
+             try {
+ ... (14 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7559-L7570` → after: `L12126-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12126-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12126-L12152) · [Before (L7559-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7559-L7570)

```diff
-           },
-           metadata: mb
-         }, ib, ab), (0, rb.i)(null, null, Qb, {
-           kind: "field",
-           name: "_rotation",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_rotation" in bb,
-             get: bb => bb._rotation,
-             set: (bb, Lb) => {
-               bb._rotation = Lb
+           }
+           _callLoadToolbar(PP) {
+             const JP = GR.ph_load_toolbar || GR.ph_load_editor;
+             !iR(JP) && ZR(JP) ? JP(PP, this.instance) : Fj.warn("No toolbar load function found")
+           }
+           loadToolbar(PP) {
+             const JP = !!(null == uJ ? void 0 : uJ.getElementById("__POSTHOG_TOOLBAR__"));
+             if (!bJ || JP) return !1;
+             const RP = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
+               AP = Lf(Lf({
+                 token: this.instance.config.token
+               }, PP), {}, {
+                 apiURL: this.instance.requestRouter.endpointFor("ui")
+               }, RP ? {
+                 instrument: !1
+               } : {});
+ ... (11 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7572-L7583` → after: `L12154-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12154-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12154-L12207) · [Before (L7572-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7572-L7583)

```diff
-           },
-           metadata: mb
-         }, lb, Nb), (0, rb.i)(null, null, Yb, {
-           kind: "field",
-           name: "_rotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_rotationQuaternion" in bb,
-             get: bb => bb._rotationQuaternion,
-             set: (bb, Lb) => {
-               bb._rotationQuaternion = Lb
+             return !0
+           }
+           _loadEditor(PP) {
+             return this.loadToolbar(PP)
+           }
+           maybeLoadEditor() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(PP, JP, RP)
+           }
+         }
+       },
+       dv = Lf({
+         experiments: class PP {
+           get _config() {
+ ... (38 more added lines; see GitHub link above)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7585-L7596` → after: `L12209-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12209-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12209-L12217) · [Before (L7585-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7585-L7596)

```diff
-           },
-           metadata: mb
-         }, sb, xb), (0, rb.i)(null, null, Vb, {
-           kind: "field",
-           name: "_scaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_scaling" in bb,
-             get: bb => bb._scaling,
-             set: (bb, Lb) => {
-               bb._scaling = Lb
+           }
+           previewWebExperiment() {
+             const JP = PP.getWindowLocation();
+             if (null == JP ? void 0 : JP.search) {
+               const RP = Kl(null == JP ? void 0 : JP.search, "__experiment_id"),
+                 AP = Kl(null == JP ? void 0 : JP.search, "__experiment_variant");
+               RP && AP && (PP._logInfo(`previewing web experiments ${RP} && ${AP}`), this.getWebExperiments((PP => {
+                 this._showPreviewWebExperiment(parseInt(RP), AP, PP)
+               }), !1, !0))
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7598-L7609` → after: `L12219-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12219-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12219-L12248) · [Before (L7598-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7598-L7609)

```diff
-           },
-           metadata: mb
-         }, zb, Pb), (0, rb.i)(null, null, Hb, {
-           kind: "field",
-           name: "_billboardMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_billboardMode" in bb,
-             get: bb => bb._billboardMode,
-             set: (bb, Lb) => {
-               bb._billboardMode = Lb
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(PP, JP, RP) {
+             if (this._config.disable_web_experiments && !RP) return PP([]);
+             const AP = this._instance.get_property("$web_experiments");
+             if (AP && !JP) return PP(AP);
+             this._instance._send_request({
+               url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
+               method: "GET",
+               timestampMode: "query",
+               callback: JP => PP(200 === JP.statusCode && JP.json && JP.json.experiments || [])
+             })
+           }
+           _showPreviewWebExperiment(JP, RP, AP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7611-L7622` → after: `L12250-L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12250-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12250-L12265) · [Before (L7611-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7611-L7622)

```diff
-           },
-           metadata: mb
-         }, gb, Jb), (0, rb.i)(null, null, Sb, {
-           kind: "field",
-           name: "scalingDeterminant",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "scalingDeterminant" in bb,
-             get: bb => bb.scalingDeterminant,
-             set: (bb, Lb) => {
-               bb.scalingDeterminant = Lb
+             return !1
+           }
+           static getWindowLocation() {
+             return null == bJ ? void 0 : bJ.location
+           }
+           static _matchUTMConditions(PP) {
+             var JP;
+             if (iR(PP.conditions) || iR(null === (JP = PP.conditions) || void 0 === JP ? void 0 : JP.utm)) return !0;
+             const RP = bl();
+             if (RP.utm_source) {
+               var AP, fP, sP, SP, GP, lP, wP, IP;
+               const JP = !(null === (AP = PP.conditions) || void 0 === AP || null === (AP = AP.utm) || void 0 === AP ? void 0 : AP.utm_campaign) || (null === (fP = PP.conditions) || void 0 === fP || null === (fP = fP.utm) || void 0 === fP ? void 0 : fP.utm_campaign) == RP.utm_cam … [truncated]
+                 gP = !(null === (sP = PP.conditions) || void 0 === sP || null === (sP = sP.utm) || void 0 === sP ? void 0 : sP.utm_source) || (null === (SP = PP.conditions) || void 0 === SP || null === (SP = SP.utm) || void 0 === SP ? void 0 : SP.utm_source) == RP.utm_source,
+                 jP = !(null === (GP = PP.conditions) || void 0 === GP || null === (GP = GP.utm) || void 0 === GP ? void 0 : GP.utm_medium) || (null === (lP = PP.conditions) || void 0 === lP || null === (lP = lP.utm) || void 0 === lP ? void 0 : lP.utm_medium) == RP.utm_medium,
+                 vP = !(null === (wP = PP.conditions) || void 0 === wP || null === (wP = wP.utm) || void 0 === wP ? void 0 : wP.utm_term) || (null === (IP = PP.conditions) || void 0 === IP || null === (IP = IP.utm) || void 0 === IP ? void 0 : IP.utm_term) == RP.utm_term;
+               return JP && jP && vP && gP
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7624-L7635` → after: `L12267-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12267-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12267-L12533) · [Before (L7624-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7624-L7635)

```diff
-           },
-           metadata: mb
-         }, eb, Kb), (0, rb.i)(null, null, Xb, {
-           kind: "field",
-           name: "_infiniteDistance",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_infiniteDistance" in bb,
-             get: bb => bb._infiniteDistance,
-             set: (bb, Lb) => {
-               bb._infiniteDistance = Lb
+             return !1
+           }
+           static _logInfo(PP) {
+             for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
+             eS.info(`[WebExperiments] ${PP}`, RP)
+           }
+           _applyTransforms(JP, RP, AP) {
+             this._is_bot() ? PP._logInfo(Rv) : "control" !== RP ? AP.forEach((AP => {
+               if (AP.selector) {
+                 var fP;
+                 PP._logInfo(`applying transform of variant ${RP} for experiment ${JP} `, AP);
+                 const sP = null === (fP = document) || void 0 === fP ? void 0 : fP.querySelectorAll(AP.selector);
+                 null == sP || sP.forEach((PP => {
+                   const JP = PP;
+                   AP.html && (JP.innerHTML = AP.html), AP.css && JP.setAttribute("style", AP.css)
+                 }))
+ ... (251 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7637-L7648` → after: `L12535-L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12535-L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12535-L12557) · [Before (L7637-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7637-L7648)

```diff
-           },
-           metadata: mb
-         }, pb, Mb), (0, rb.i)(null, null, Gb, {
-           kind: "field",
-           name: "ignoreNonUniformScaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "ignoreNonUniformScaling" in bb,
-             get: bb => bb.ignoreNonUniformScaling,
-             set: (bb, Lb) => {
-               bb.ignoreNonUniformScaling = Lb
+             return this._core.flush().catch((PP => this._logger.error("PostHog metrics flush failed:", PP)))
+           }
+           reset() {
+             var PP;
+             null === (PP = this._core) || void 0 === PP || PP.reset()
+           }
+           dispose() {
+             var PP, JP;
+             this._disposed = !0, null === (PP = this._stopNetworkMetrics) || void 0 === PP || PP.call(this), this._stopNetworkMetrics = void 0, null === (JP = this._core) || void 0 === JP || JP.reset()
+           }
+           _createHost() {
+             const PP = this._instance,
+               JP = this;
+             return {
+               get isDisabled() {
+                 return !1
+ ... (7 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7650-L7661` → after: `L12559-L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12559-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12559-L12765) · [Before (L7650-L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7650-L7661)

```diff
-           },
-           metadata: mb
-         }, ob, jb), (0, rb.i)(null, null, Tb, {
-           kind: "field",
-           name: "reIntegrateRotationIntoRotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "reIntegrateRotationIntoRotationQuaternion" in bb,
-             get: bb => bb.reIntegrateRotationIntoRotationQuaternion,
-             set: (bb, Lb) => {
-               bb.reIntegrateRotationIntoRotationQuaternion = Lb
+           }
+           _sendMetricsBatch(PP, JP) {
+             return new Promise((RP => {
+               let AP = !1;
+               const fP = PP => {
+                   AP || (AP = !0, clearTimeout(sP), RP(PP))
+                 },
+                 sP = setTimeout((() => fP({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(Lf(Lf({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: PP,
+                 compression: "best-available",
+ ... (191 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7663-L7680` → after: `L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12767) · [Before (L7663-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7663-L7680)

```diff
-           },
-           metadata: mb
-         }, Ib, Eb), mb && Object.defineProperty(bb, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: mb
-         })
-       })(), bb.BILLBOARDMODE_NONE = 0, bb.BILLBOARDMODE_X = 1, bb.BILLBOARDMODE_Y = 2, bb.BILLBOARDMODE_Z = 4, bb.BILLBOARDMODE_ALL = 7, bb.BILLBOARDMODE_USE_POSITION = 128, bb.BillboardUseParentOrientation = !1, bb._TmpRotation = Fb.d.Zero(), bb._TmpScaling = Fb.l.Zero(), bb._Tm … [truncated]
-     })();
- 
-     function kb(bb, Lb, Qb) {
-       const Yb = mb.b.Parse((() => new Tb(bb.name, Lb)), bb, Lb, Qb);
-       if (bb.localMatrix ? Yb.setPreTransformMatrix(Fb.c.FromArray(bb.localMatrix)) : bb.pivotMatrix && Yb.setPivotMatrix(Fb.c.FromArray(bb.pivotMatrix)), Yb.NK(bb.isEnabled), Yb._waitingParsedUniqueId = bb.uniqueId, void 0 !== bb.parentId && (Yb._waitingParentId = bb.parentId),  … [truncated]
-         for (let Lb = 0; Lb < bb.animations.length; Lb++) {
-           const Qb = bb.animations[Lb],
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7724-L7739` → after: `L12770-L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12770-L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12770-L12773) · [Before (L7724-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7724-L7739)

```diff
-       Hb()
-     }
- 
-     function Sb(bb, Lb) {
-       let Qb;
-       return Hb(bb, Yb, (bb => Qb = bb), (bb => {
-         throw bb
-       }), Lb), Qb
-     }
-     async function rb(bb, Lb, Qb) {
-       return await new Promise(((Yb, Vb) => {
-         Hb(bb, Lb, Yb, Vb, Qb)
-       }))
-     }
- 
-     function fb(bb, Lb) {
+     tg.__defaultExtensionClasses = Lf({}, Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf({}, rv), Xv), ov), Nv), cv), Fv), qv), kv), ev), dv), Kv), Bv), Qv), Cv));
+     const Mv = function() {
+       sP.SDK_DIST_CHANNEL = "npm";
+       const PP = ig[Kg] = new tg;
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7741-L7749` → after: `L12775-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L12775-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/319.js#L12775-L12783) · [Before (L7741-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/319.js#L7741-L7749)

```diff
-         return Sb(bb(...arguments), Lb)
-       }
-     }
-     Qb.d(Lb, {
-       e: () => Vb,
-       f: () => fb,
-       g: () => rb,
-       j: () => Sb
-     })
+         function PP() {
+           PP.done || (PP.done = !0, dI = !1, BS(ig, (function(PP) {
+             PP._dom_loaded()
+           })))
+         }(null == uJ ? void 0 : uJ.addEventListener) ? "complete" === uJ.readyState ? PP() : ES(uJ, "DOMContentLoaded", PP, {
+           capture: !1
+         }): bJ && eS.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), PP
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L9)

```diff
-   44337: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => rb,
-       d: () => Tb,
-       f: () => mb,
-       j: () => fb
+   44360: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       playDocsSound: () => lP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L11-L616` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L12) · [Before (L11-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/320.js#L11-L616)

```diff
-     var Yb = Qb(44109),
-       Vb = Qb(42366),
-       Hb = Qb(44258),
-       Sb = Qb(44163);
-     class rb {
-       get nC() {
-         return this._isDisposed
-       }
-       constructor(bb, Lb, Qb) {
-         let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           fb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           mb = arguments.length > 7 ? arguments[7] : void 0,
-           Ab = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Sb.e)(), bb && bb.N_ ? this._engine = bb.N_().MG() : this._engine = bb, this._updatable = Qb, this._instanced = rb, this._divisor = mb || 1, this._label = Ab, Lb instanceof Yb.e ? (this._data = null, this._buffer = Lb) … [truncated]
- ... (590 more removed lines; see GitHub link above)
+     var AP = RP(6921),
+       fP = RP(40004),
+       sP = RP(1453),
+       SP = RP(40009);
+     const GP = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L618-L906` → after: `L14-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/320.js#L14-L48) · [Before (L618-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/320.js#L618-L906)

```diff
-     function ib(bb, Lb) {
-       if (Lb) {
-         const {
-           requestAnimationFrame: Qb
-         } = Lb;
-         if ("function" === typeof Qb) return Qb(bb)
-       }
-       if ((0, Tb.g)()) {
-         const {
-           requestAnimationFrame: Qb
-         } = Lb || window;
-         if ("function" === typeof Qb) return Qb(bb)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(bb);
-       return setTimeout(bb, 16)
-     }
-     class ab {
- ... (273 more removed lines; see GitHub link above)
+     function lP(PP, JP, RP, lP, wP) {
+       let IP, gP = 0;
+       if (JP) IP = new AP.Howl({
+         src: [`${sP.clientSideServerUrls.staticUrl}/sounds/music/${PP}.mp3`],
+         html5: !0,
+         volume: RP
+       });
+       else {
+         const JP = (0, fP.w)(PP);
+         gP = JP.ms / 1e3, IP = GP.get(PP), IP || (IP = new AP.Howl({
+           src: [...JP.src],
+           volume: 1
+         }), GP.set(PP, IP))
+       }
+       const jP = JP ? IP.play() : IP.play(SP.c);
+       IP.volume(RP, jP), lP > 0 && IP.seek(lP, jP);
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L908-L1047` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/320.js#L50-L71) · [Before (L908-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/320.js#L908-L1047)

```diff
-         if (eb) {
-           const Lb = async bb => {
-             (await eb).loadData(bb, zb, ((bb, Lb, Qb, Hb, Sb, rb) => {
-               rb ? pb("TextureLoader failed to load data") : mb(zb, Jb, Yb, {
-                 width: bb,
-                 height: Lb
-               }, zb.invertY, !Qb, Hb, (() => (Sb(), !1)), Vb)
-             }), ib)
-           };
-           if (Fb) {
-             const bb = async bb => {
-               try {
-                 await Lb(bb)
-               } catch (Qb) {
-                 pb("Failed to parse texture data", Qb)
-               }
- ... (124 more removed lines; see GitHub link above)
+       return IP.on("play", pP, jP), IP.once("end", xP, jP), IP.once("loaderror", HP), IP.once("playerror", LP, jP), {
+         pause: () => {
+           IP.pause(jP)
+         },
+         resume: () => {
+           IP.play(jP)
+         },
+         seek: PP => {
+           const JP = vP(),
+             RP = Math.max(PP, 0);
+           IP.seek(JP > 0 ? Math.min(RP, JP) : RP, jP)
+         },
+         YH: () => {
+           const PP = IP.seek(jP);
+           return "number" === typeof PP ? Math.max(0, PP) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321, 713];
+ export const ids = [321];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L2529) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   44028: (bb, Lb, Qb) => {
+   44764: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => pP,
+       g: () => HP
+     });
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(44662),
+       SP = RP(40997),
+       GP = RP(40968),
+       lP = RP(44769),
+       wP = RP(42702),
+       IP = RP(41014),
+       gP = RP(44430),
+       jP = RP(42036),
+       vP = RP(41681),
+ ... (2510 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L10` → after: `L4619-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4619-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L4619-L5073) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
+       constructor() {
+         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
+       }
+     }
+     const bP = {
+       source: null,
+       parent: null,
+       doNotCloneChildren: !1,
+       clonePhysicsImpostor: !0,
+       cloneThinInstances: !1
+     };
+     class VP extends OP.d {
+       static _GetDefaultSideOrientation(PP) {
+         return PP || VP.FRONTSIDE
+       }
+       get useLODScreenCoverage() {
+ ... (439 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L12-L13` → after: `L5075-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L5075-L5078) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
+       markVerticesDataAsUpdatable(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const RP = this.getVertexBuffer(PP);
+         RP && RP.isUpdatable() !== JP && this.setVerticesData(PP, this.getVerticesData(PP), JP)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L15-L16` → after: `L5080-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L5080-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L5080-L6302) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
+       setVerticesBuffer(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         return this._geometry || (this._geometry = mP.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(PP, RP, JP), this
+       }
+       updateVerticesData(PP, JP, RP, AP) {
+         return this._geometry ? (AP ? (this.makeGeometryUnique(), this.updateVerticesData(PP, JP, RP, !1)) : this._geometry.updateVerticesData(PP, JP, RP), this) : this
+       }
+       updateMeshPositions(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const RP = this.getVerticesData(iP.k.PositionKind);
+         if (!RP) return this;
+         if (PP(RP), this.updateVerticesData(iP.k.PositionKind, RP, !1, !1), JP) {
+           const PP = this.SGP(),
+             JP = this.getVerticesData(iP.k.NormalKind);
+           if (!JP) return this;
+ ... (1207 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L19` → after: `L6305-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6305-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L6305-L6328) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L19)

```diff
-     Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
+     VP.FRONTSIDE = WP.b.FRONTSIDE, VP.BACKSIDE = WP.b.BACKSIDE, VP.DOUBLESIDE = WP.b.DOUBLESIDE, VP.DEFAULTSIDE = WP.b.DEFAULTSIDE, VP.NO_CAP = 0, VP.CAP_START = 1, VP.CAP_END = 2, VP.CAP_ALL = 3, VP.NO_FLIP = 0, VP.FLIP_TILE = 1, VP.ROTATE_TILE = 2, VP.FLIP_ROW = 3, VP.ROTATE_RO … [truncated]
+       throw (0, eP.m)("GroundMesh")
+     }, VP._GoldbergMeshParser = (PP, JP) => {
+       throw (0, eP.m)("GoldbergMesh")
+     }, VP._LinesMeshParser = (PP, JP) => {
+       throw (0, eP.m)("LinesMesh")
+     }, VP._GreasedLineMeshParser = (PP, JP) => {
+       throw (0, eP.m)("GreasedLineMesh")
+     }, VP._GreasedLineRibbonMeshParser = (PP, JP) => {
+       throw (0, eP.m)("GreasedLineRibbonMesh")
+     }, VP._TrailMeshParser = (PP, JP) => {
+       throw (0, eP.m)("TrailMesh")
+     }, VP._GaussianSplattingMeshParser = (PP, JP) => {
+       throw (0, eP.m)("GaussianSplattingMesh")
+     }, VP._GaussianSplattingPartProxyMeshParser = (PP, JP) => {
+       throw (0, eP.m)("GaussianSplattingPartProxyMesh")
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L21-L23` → after: `L6330-L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6330-L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L6330-L6332) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L21-L23)

```diff
-   68036: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       postprocessVertexShader: () => Sb
+   44969: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => yP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L25-L31` → after: `L6334-L7701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6334-L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/321.js#L6334-L7701) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/321.js#L25-L31)

```diff
-     var Yb = Qb(44028);
-     const Vb = "postprocessVertexShader",
-       Hb = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
-     const Sb = {
-       name: Vb,
-       shader: Hb
+     var AP = RP(44547),
+       fP = RP(40968),
+       sP = RP(44680),
+       SP = RP(44430),
+       GP = RP(41088),
+       lP = RP(42702),
+       wP = RP(44553),
+       IP = RP(44964),
+       gP = RP(44602),
+       jP = RP(44846);
+     class vP {}
+     let yP = (() => {
+       var PP;
+       let JP, RP, yP, zP, pP = [];
+       return PP = class {
+         constructor() {
+ ... (1352 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   44258: (bb, Lb, Qb) => {
+   44680: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L7-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L9) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L7-L12)

```diff
-       g: () => Fb,
-       j: () => fb,
-       l: () => Xb,
-       n: () => mb,
-       r: () => rb,
-       u: () => Ab
+       h: () => wP,
+       k: () => lP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L14-L44` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L11-L17) · [Before (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L14-L44)

```diff
-     var Yb = Qb(42366),
-       Vb = Qb(44260);
- 
-     function Hb(bb, Lb, Qb, Yb) {
-       switch (Lb) {
-         case 5120: {
-           let Lb = bb.getInt8(Qb);
-           return Yb && (Lb = Math.max(Lb / 127, -1)), Lb
-         }
-         case 5121: {
-           let Lb = bb.getUint8(Qb);
-           return Yb && (Lb /= 255), Lb
-         }
-         case 5122: {
-           let Lb = bb.getInt16(Qb, !0);
-           return Yb && (Lb = Math.max(Lb / 32767, -1)), Lb
- ... (15 more removed lines; see GitHub link above)
+     var AP = RP(44479),
+       fP = RP(42702),
+       sP = RP(44616),
+       SP = RP(44523);
+     class GP {
+       get qm() {
+         return this._isDisposed
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L46-L75` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L19-L26) · [Before (L46-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L46-L75)

```diff
-     }
- 
-     function Sb(bb, Lb, Qb, Yb, Hb) {
-       switch (Lb) {
-         case 5120:
-           Yb && (Hb = Math.round(127 * Hb)), bb.setInt8(Qb, Hb);
-           break;
-         case 5121:
-           Yb && (Hb = Math.round(255 * Hb)), bb.setUint8(Qb, Hb);
-           break;
-         case 5122:
-           Yb && (Hb = Math.round(32767 * Hb)), bb.setInt16(Qb, Hb, !0);
-           break;
-         case 5123:
-           Yb && (Hb = Math.round(65535 * Hb)), bb.setUint16(Qb, Hb, !0);
-           break;
- ... (14 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP) {
+         let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           wP = arguments.length > 7 ? arguments[7] : void 0,
+           IP = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, SP.e)(), PP && PP.YM ? this._engine = PP.YM().Ky() : this._engine = PP, this._updatable = RP, this._instanced = GP, this._divisor = wP || 1, this._label = IP, JP instanceof AP.d ? (this._data = null, this._buffer = JP) … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L77-L93` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L28-L33) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L77-L93)

```diff
-     }
- 
-     function rb(bb) {
-       switch (bb) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
- ... (1 more removed lines; see GitHub link above)
+       createVertexBuffer(PP, JP, RP, AP, fP) {
+         let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           SP = arguments.length > 6 ? arguments[6] : void 0;
+         const GP = sP ? JP : JP * Float32Array.BYTES_PER_ELEMENT,
+           wP = AP ? sP ? AP : AP * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new lP(this._engine, this, PP, this._updatable, !0, wP, void 0 === fP ? this._instanced : fP, GP, RP, void 0, void 0, !0, this._divisor || SP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L95-L117` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L35-L36) · [Before (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L95-L117)

```diff
-     }
- 
-     function fb(bb, Lb, Qb, Yb, Vb, fb, mb, Ab) {
-       const Fb = new Array(Yb),
-         wb = new Array(Yb);
-       if (bb instanceof Array) {
-         let Vb = Lb / 4;
-         const Hb = Qb / 4;
-         for (let Lb = 0; Lb < fb; Lb += Yb) {
-           for (let Lb = 0; Lb < Yb; Lb++) Fb[Lb] = wb[Lb] = bb[Vb + Lb];
-           Ab(wb, Lb);
-           for (let Lb = 0; Lb < Yb; Lb++) Fb[Lb] !== wb[Lb] && (bb[Vb + Lb] = wb[Lb]);
-           Vb += Hb
-         }
-       } else {
-         const Xb = ArrayBuffer.isView(bb) ? new DataView(bb.buffer, bb.byteOffset, bb.byteLength) : new DataView(bb),
- ... (7 more removed lines; see GitHub link above)
+       isUpdatable() {
+         return this._updatable
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L119-L128` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L38-L39) · [Before (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L119-L128)

```diff
-     }
- 
-     function mb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
-       const Fb = Lb * rb(Qb),
-         wb = mb * Lb;
-       if (5126 !== Qb || Hb !== Fb) {
-         const Yb = new Float32Array(wb);
-         return fb(bb, Vb, Hb, Lb, Qb, wb, Sb, ((bb, Qb) => {
-           for (let Vb = 0; Vb < Lb; Vb++) Yb[Qb + Vb] = bb[Vb]
-         })), Yb
+       getData() {
+         return this._data
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L130-L137` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L41-L56) · [Before (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L130-L137)

```diff
-       if (!(bb instanceof Array || bb instanceof Float32Array) || 0 !== Vb || bb.length !== wb) {
-         if (bb instanceof Array) {
-           const Lb = Vb / 4;
-           return bb.slice(Lb, Lb + wb)
-         }
-         if (ArrayBuffer.isView(bb)) {
-           const Lb = bb.byteOffset + Vb;
-           return 0 !== (3 & Lb) && (Yb.d.Warn("Float array must be aligned to 4-bytes border"), Ab = !0), Ab ? new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(bb.buffer, Lb, wb)
+       getBuffer() {
+         return this._buffer
+       }
+       getStrideSize() {
+         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       }
+       create() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         !PP && this._buffer || (PP = PP || this._data, PP && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, PP), this._data = PP) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(PP, this._label), this._data = PP … [truncated]
+       }
+       _rebuild() {
+         if (this._data) this._buffer = null, this.create(this._data);
+         else {
+           if (!this._buffer) return;
+           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
+           fP.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L193` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L59-L60) · [Before (L141-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L141-L193)

```diff
-       return Ab ? bb.slice() : bb
-     }
- 
-     function Ab(bb, Lb, Qb, Vb, Hb, Sb, mb) {
-       const Ab = rb(Qb),
-         Fb = function(bb) {
-           switch (bb) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
- ... (37 more removed lines; see GitHub link above)
+       update(PP) {
+         this.create(PP)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L195-L225` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L62-L70) · [Before (L195-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L195-L225)

```diff
-       return 1 !== Ab && 0 !== (Gb & Ab - 1) && (Yb.d.Warn("Array must be aligned to border of element size. Data will be copied."), mb = !0), mb ? new Fb(Xb.slice(Gb, Gb + wb * Ab)) : new Fb(Xb, Gb, wb)
-     }
- 
-     function Fb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
-       const Fb = Lb * rb(Qb),
-         wb = mb * Lb;
-       if (Ab.length !== wb) throw new Error("Output length is not valid");
-       if (5126 === Qb && Hb === Fb)
-         if (bb instanceof Array) {
-           const Lb = Vb / 4;
-           Ab.set(bb, Lb)
-         } else if (ArrayBuffer.isView(bb)) {
-         const Lb = bb.byteOffset + Vb;
-         if (0 !== (3 & Lb)) return Yb.d.Warn("Float array must be aligned to 4-bytes border"), void Ab.set(new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)));
-         const Qb = new Float32Array(bb.buffer, Lb, wb);
-         Ab.set(Qb)
- ... (15 more removed lines; see GitHub link above)
+       updateDirectly(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, PP, AP ? JP : JP * Float32Array.BYTES_PER_ELEMENT, RP ? RP * this.byteStride : void 0), this._data = 0 === JP && void 0 === RP ? PP : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L246-L247` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L74-L75) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L246-L247)

```diff
-       constructor() {
-         this.children = []
+       get qm() {
+         return this._isDisposed
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L249-L250` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L77-L78) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L249-L250)

```diff
-       isValid(bb) {
-         return !0
+       get instanceDivisor() {
+         return this._instanceDivisor
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L252-L271` → after: `L80-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L80-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L80-L119) · [Before (L252-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L252-L271)

```diff
-       process(bb, Lb, Qb) {
-         let Yb = "";
-         if (this.line) {
-           let Qb = this.line;
-           const Vb = Lb.processor;
-           if (Vb) {
-             Vb.lineProcessor && (Qb = Vb.lineProcessor(Qb, Lb.isFragment, Lb.processingContext));
-             const Yb = Lb.processor?.attributeKeywordName ?? "attribute",
-               Hb = Lb.isFragment && Lb.processor?.varyingFragmentKeywordName ? Lb.processor?.varyingFragmentKeywordName : !Lb.isFragment && Lb.processor?.varyingVertexKeywordName ? Lb.processor?.varyingVertexKeywordName : "varying";
-             if (!Lb.isFragment && Vb.attributeProcessor && this.line.startsWith(Yb)) Qb = Vb.attributeProcessor(this.line, bb, Lb.processingContext);
-             else if (Vb.varyingProcessor && (Vb.varyingCheck?.(this.line, Lb.isFragment) || !Vb.varyingCheck && this.line.startsWith(Hb))) Qb = Vb.varyingProcessor(this.line, Lb.isFragment, bb, Lb.processingContext);
-             else if (Vb.uniformProcessor && Vb.uniformRegexp && Vb.uniformRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformProcessor(this.line, Lb.isFragment, bb, Lb.processingContext));
-             else if (Vb.uniformBufferProcessor && Vb.uniformBufferRegexp && Vb.uniformBufferRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformBufferProcessor(this.line, Lb.isFragment, Lb.processingContext), Lb.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (Vb.textureProcessor && Vb.textureRegexp && Vb.textureRegexp.test(this.line)) Qb = Vb.textureProcessor(this.line, Lb.isFragment, bb, Lb.processingContext);
-             else if ((Vb.uniformProcessor || Vb.uniformBufferProcessor) && this.line.startsWith("uniform") && !Lb.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Vb.uniformProcessor && (Qb = Vb.uniformProcessor(this.line, Lb.isFragment, bb, Lb.processingContext)) : Vb.uniformBufferProcessor && (Qb = Vb.uniformBufferProcessor(this.line, Lb.isFragment,  … [truncated]
- ... (4 more removed lines; see GitHub link above)
+       set instanceDivisor(PP) {
+         const JP = 0 != PP;
+         this._instanceDivisor = PP, JP !== this._instanced && (this._instanced = JP, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const PP = this.getData();
+         return PP ? Array.isArray(PP) ? PP.length / (this.byteStride / 4) - this.byteOffset / 4 : (PP.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(PP, JP, RP, AP, fP, SP, gP, jP, vP, yP) {
+         let zP, pP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           xP = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           LP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           HP = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+         if (this._isDisposed = !1, this.engine = PP, "object" === typeof AP && null !== AP ? (zP = AP.updatable ?? !1, fP = AP.postponeInternalCreation, SP = AP.stride, gP = AP.instanced, jP = AP.offset, vP = AP.size, yP = AP.type, pP = AP.normalized ?? !1, xP = AP.useBytes ?? !1 … [truncated]
+           const PP = this.getData();
+           this.type = PP ? IP(PP) : lP.FLOAT
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L276-L279` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L122-L123) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L276-L279)

```diff
-     }
-     class Vb {
-       constructor() {
-         this._lines = []
+       _computeHashCode() {
+         this.hashCode = (lP._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L281-L282` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L125-L126) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L281-L282)

```diff
-       get currentLine() {
-         return this._lines[this.lineIndex]
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L284-L285` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L128-L129) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L284-L285)

```diff
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+       getKind() {
+         return this._kind
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L287-L311` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L131-L132) · [Before (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L287-L311)

```diff
-       set lines(bb) {
-         this._lines.length = 0;
-         for (const Lb of bb) {
-           if (!Lb || "\r" === Lb) continue;
-           if ("#" === Lb[0]) {
-             this._lines.push(Lb);
-             continue
-           }
-           const bb = Lb.trim();
-           if (!bb) continue;
-           if (bb.startsWith("//")) {
-             this._lines.push(Lb);
-             continue
-           }
-           const Qb = bb.indexOf(";");
-           if (-1 === Qb) this._lines.push(bb);
- ... (9 more removed lines; see GitHub link above)
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L313-L320` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L134-L135) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L313-L320)

```diff
-     }
-     class Hb extends Yb {
-       process(bb, Lb, Qb) {
-         for (let Yb = 0; Yb < this.children.length; Yb++) {
-           const Vb = this.children[Yb];
-           if (Vb.isValid(bb)) return Vb.process(bb, Lb, Qb)
-         }
-         return ""
+       getData() {
+         return this._buffer.getData()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L322-L325` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L137-L139) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L322-L325)

```diff
-     }
-     class Sb extends Yb {
-       isValid(bb) {
-         return this.testExpression.isTrue(bb)
+       getFloatData(PP, JP) {
+         const RP = this.getData();
+         return RP ? (0, sP.q)(RP, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, PP, JP) : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L327-L330` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L141-L142) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L327-L330)

```diff
-     }
-     class rb {
-       isTrue(bb) {
-         return !0
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L332-L391` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L144-L145) · [Before (L332-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L332-L391)

```diff
-       static postfixToInfix(bb) {
-         const Lb = [];
-         for (const Qb of bb)
-           if (void 0 === rb._OperatorPriority[Qb]) Lb.push(Qb);
-           else {
-             const bb = Lb[Lb.length - 1],
-               Yb = Lb[Lb.length - 2];
-             Lb.length -= 2, Lb.push(`(${Yb}${Qb}${bb})`)
-           } return Lb[Lb.length - 1]
-       }
-       static infixToPostfix(bb) {
-         const Lb = rb._InfixToPostfixCache.get(bb);
-         if (Lb) return Lb.accessTime = Date.now(), Lb.result;
-         if (!bb.includes("&&") && !bb.includes("||") && !bb.includes(")") && !bb.includes("(")) return [bb];
-         const Qb = [];
-         let Yb = -1;
- ... (44 more removed lines; see GitHub link above)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L393-L395` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L147-L148) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L393-L395)

```diff
-       isTrue(bb) {
-         let Lb = void 0 !== bb[this.define];
-         return this.not && (Lb = !Lb), Lb
+       getStrideSize() {
+         return this.byteStride / (0, sP.t)(this.type)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L397-L400` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L150-L151) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L397-L400)

```diff
-     }
-     class mb extends rb {
-       isTrue(bb) {
-         return this.leftOperand.isTrue(bb) || this.rightOperand.isTrue(bb)
+       CsP() {
+         return this.byteOffset / (0, sP.t)(this.type)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L402-L405` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L153-L154) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L402-L405)

```diff
-     }
-     class Ab extends rb {
-       isTrue(bb) {
-         return this.leftOperand.isTrue(bb) && this.rightOperand.isTrue(bb)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, sP.t)(this.type) : this._size
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L407-L410` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L156-L157) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L407-L410)

```diff
-     }
-     class Fb extends rb {
-       constructor(bb, Lb, Qb) {
-         super(), this.define = bb, this.operand = Lb, this.testValue = Qb
+       getIsInstanced() {
+         return this._instanced
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L412-L413` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L159-L160) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L412-L413)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       getInstanceDivisor() {
+         return this._instanceDivisor
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L415-L439` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L162-L166) · [Before (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L415-L439)

```diff
-       isTrue(bb) {
-         let Lb = !1;
-         const Qb = parseInt(void 0 != bb[this.define] ? bb[this.define] : this.define),
-           Yb = parseInt(void 0 != bb[this.testValue] ? bb[this.testValue] : this.testValue);
-         if (isNaN(Qb) || isNaN(Yb)) return !1;
-         switch (this.operand) {
-           case ">":
-             Lb = Qb > Yb;
-             break;
-           case "<":
-             Lb = Qb < Yb;
-             break;
-           case "<=":
-             Lb = Qb <= Yb;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       create(PP) {
+         this._buffer.create(PP), this._alignBuffer()
+       }
+       update(PP) {
+         this._buffer.update(PP), this._alignBuffer()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L454-L485` → after: `L184-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L184-L204) · [Before (L454-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L454-L485)

```diff
-       bb.processor && bb.processor.initializeShaders && bb.processor.initializeShaders(bb.processingContext)
-     }
- 
-     function zb(bb, Lb, Qb, Yb) {
-       Lb.processor?.preProcessShaderCode && (bb = Lb.processor.preProcessShaderCode(bb, Lb.isFragment)), ob(bb, Lb, (bb => {
-         Lb.processCodeAfterIncludes && (bb = Lb.processCodeAfterIncludes(Lb.isFragment ? "fragment" : "vertex", bb, Lb.defines));
-         const Vb = function(bb, Lb, Qb) {
-           let Yb = function(bb, Lb) {
-             if (Lb.processor?.noPrecision) return bb;
-             const Qb = Lb.shouldUseHighPrecisionShader; - 1 === bb.indexOf("precision highp float") ? bb = Qb ? "precision highp float;\n" + bb : "precision mediump float;\n" + bb : Qb || (bb = bb.replace("precision highp float", "precision mediump float"));
-             return bb
-           }(bb, Lb);
-           if (!Lb.processor) return Yb;
-           if (0 === Lb.processor.shaderLanguage && -1 !== Yb.indexOf("#version 3") && (Yb = Yb.replace("#version 300 es", ""), !Lb.processor.parseGLES3)) return Yb;
-           const Vb = Lb.defines,
-             Hb = Mb(Lb, Qb);
- ... (16 more removed lines; see GitHub link above)
+       switch (PP) {
+         case lP.UVKind:
+         case lP.UV2Kind:
+         case lP.UV3Kind:
+         case lP.UV4Kind:
+         case lP.UV5Kind:
+         case lP.UV6Kind:
+           return 2;
+         case lP.NormalKind:
+         case lP.PositionKind:
+           return 3;
+         case lP.ColorKind:
+         case lP.ColorInstanceKind:
+         case lP.MatricesIndicesKind:
+         case lP.MatricesIndicesExtraKind:
+         case lP.MatricesWeightsKind:
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L490-L500` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L209) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L490-L500)

```diff
-       const Lb = /defined\((.+)\)/.exec(bb);
-       if (Lb && Lb.length) return new fb(Lb[1].trim(), "!" === bb[0]);
-       const Qb = ["==", "!=", ">=", "<=", "<", ">"];
-       let Yb = "",
-         Vb = 0;
-       for (Yb of Qb)
-         if (Vb = bb.indexOf(Yb), Vb > -1) break;
-       if (-1 === Vb) return new fb(bb);
-       const Hb = bb.substring(0, Vb).trim(),
-         Sb = bb.substring(Vb + Yb.length).trim();
-       return new Fb(Hb, Yb, Sb)
+       return PP instanceof Int8Array ? lP.BYTE : PP instanceof Uint8Array ? lP.UNSIGNED_BYTE : PP instanceof Int16Array ? lP.SHORT : PP instanceof Uint16Array ? lP.UNSIGNED_SHORT : PP instanceof Int32Array ? lP.INT : PP instanceof Uint32Array ? lP.UNSIGNED_INT : lP.FLOAT
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L503-L522` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L212-L213) · [Before (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L503-L522)

```diff
-     function Jb(bb, Lb) {
-       const Qb = new Sb,
-         Yb = bb.substring(0, Lb);
-       let Vb = bb.substring(Lb);
-       return Vb = Vb.substring(0, (Vb.indexOf("//") + 1 || Vb.length + 1) - 1).trim(), Qb.testExpression = "#ifdef" === Yb ? new fb(Vb) : "#ifndef" === Yb ? new fb(Vb, !0) : function(bb) {
-         bb = bb.replace(Gb, "defined[$1]");
-         const Lb = rb.infixToPostfix(bb),
-           Qb = [];
-         for (const Vb of Lb)
-           if ("||" !== Vb && "&&" !== Vb) Qb.push(Vb);
-           else if (Qb.length >= 2) {
-           let bb = Qb[Qb.length - 1],
-             Lb = Qb[Qb.length - 2];
-           Qb.length -= 2;
-           const Yb = "&&" == Vb ? new Ab : new mb;
-           "string" === typeof bb && (bb = bb.replace(Tb, "defined($1)")), "string" === typeof Lb && (Lb = Lb.replace(Tb, "defined($1)")), Yb.leftOperand = "string" === typeof Lb ? gb(Lb) : Lb, Yb.rightOperand = "string" === typeof bb ? gb(bb) : bb, Qb.push(Yb)
- ... (4 more removed lines; see GitHub link above)
+     function gP(PP) {
+       return (0, sP.t)(PP)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L525-L538` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L216-L219) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L525-L538)

```diff
-     function eb(bb, Lb, Qb, Vb) {
-       let Hb;
-       for (; Kb(bb, Qb, Vb);) {
-         Hb = bb.currentLine;
-         const Sb = Hb.substring(0, 5).toLowerCase();
-         if ("#else" === Sb) {
-           const Qb = new Yb;
-           return Lb.children.push(Qb), void Kb(bb, Qb, Vb)
-         }
-         if ("#elif" === Sb) {
-           const bb = Jb(Hb, 5);
-           Lb.children.push(bb), Qb = bb
-         }
-       }
+     function jP(PP, JP, RP, AP, fP, SP, GP, lP) {
+       (0, sP.m)(PP, JP, RP, AP, fP, SP, GP, ((PP, JP) => {
+         for (let RP = 0; RP < AP; RP++) lP(PP[RP], JP + RP)
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L541-L584` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L222-L223) · [Before (L541-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L541-L584)

```diff
-     function Kb(bb, Lb, Qb) {
-       for (; bb.canRead;) {
-         bb.lineIndex++;
-         const Vb = bb.currentLine;
-         if (Vb.indexOf("#") >= 0) {
-           const Yb = sb.exec(Vb);
-           if (Yb && Yb.length) {
-             switch (Yb[0]) {
-               case "#ifdef": {
-                 const Yb = new Hb;
-                 Lb.children.push(Yb);
-                 const Sb = Jb(Vb, 6);
-                 Yb.children.push(Sb), eb(bb, Yb, Sb, Qb);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function vP(PP, JP, RP, AP, fP, SP, GP, lP) {
+       return (0, sP.q)(PP, JP, RP, AP, fP, SP, GP, lP)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L587-L590` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L228-L229) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L587-L590)

```diff
-     function pb(bb, Lb, Qb, Hb) {
-       const Sb = new Yb,
-         rb = new Vb;
-       return rb.lineIndex = -1, rb.lines = bb.split("\n"), Kb(rb, Sb, Hb), Sb.process(Lb, Qb, Hb)
+     function zP() {
+       yP || (yP = !0, lP.DeduceStride = wP, lP.GetDataType = IP, lP.GetTypeByteLength = gP, lP.ForEach = jP, lP.GetFloatData = vP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L592-L598` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L231-L241) · [Before (L592-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L592-L598)

```diff
- 
-     function Mb(bb, Lb) {
-       const Qb = bb.defines,
-         Yb = {};
-       for (const Vb of Qb) {
-         const bb = Vb.replace("#define", "").replace(";", "").trim().split(" ");
-         Yb[bb[0]] = bb.length > 1 ? bb[1] : ""
+   },
+   44479: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+     class AP {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = AP._Counter++
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L602-L622` → after: `L244-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L244-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L244-L286) · [Before (L602-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L602-L622)

```diff
- 
-     function ob(bb, Lb, Qb) {
-       let Yb;
-       for (Nb.length = 0; null !== (Yb = kb.exec(bb));) Nb.push(Yb);
-       let Vb = [bb],
-         Hb = !1;
-       for (const rb of Nb) {
-         let bb = rb[1];
-         if (-1 !== bb.indexOf("__decl__") && (bb = bb.replace(ib, ""), Lb.supportsUniformBuffers && (bb = bb.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), bb += "Declaration"), !Lb.includesShadersStore[bb]) {
-           const Yb = Lb.shadersRepository + "ShadersInclude/" + bb + ".fx";
-           return void jb.loadFile(Yb, (Yb => {
-             Lb.includesShadersStore[bb] = Yb, ob(Vb.join(""), Lb, Qb)
-           }))
-         } {
-           let Qb = Lb.includesShadersStore[bb];
-           if (rb[2]) {
- ... (5 more removed lines; see GitHub link above)
+     AP._Counter = 0
+   },
+   44677: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP
+     });
+     var AP = RP(40968),
+       fP = RP(44680);
+     class sP {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+       }
+       getNormal() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!this.pickedMesh || JP && !this.pickedMesh.isVerticesDataPresent(fP.k.NormalKind)) return null;
+ ... (27 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L625-L642` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L289-L294) · [Before (L625-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L625-L642)

```diff
-           if (rb[4]) {
-             const bb = rb[5];
-             if (-1 !== bb.indexOf("..")) {
-               const Yb = bb.split(".."),
-                 Vb = parseInt(Yb[0]);
-               let Hb = parseInt(Yb[1]),
-                 Sb = Qb.slice(0);
-               Qb = "", isNaN(Hb) && (Hb = Lb.indexParameters[Yb[1]]);
-               for (let bb = Vb; bb < Hb; bb++) Lb.supportsUniformBuffers || (Sb = Sb.replace(ab, ((bb, Lb) => Lb + "{X}"))), Qb += Sb.replace(lb, bb.toString()) + "\n"
-             } else Lb.supportsUniformBuffers || (Qb = Qb.replace(ab, ((bb, Lb) => Lb + "{X}"))), Qb = Qb.replace(lb, bb)
-           }
-           const Yb = [];
-           for (const bb of Vb) {
-             const Lb = bb.split(rb[0]);
-             for (let bb = 0; bb < Lb.length - 1; bb++) Yb.push(Lb[bb]), Yb.push(Qb);
-             Yb.push(Lb[Lb.length - 1])
- ... (2 more removed lines; see GitHub link above)
+           let RP = PP.getWorldMatrix();
+           PP.nonUniformScaling && (AP.m.Matrix[0].Wk(RP), RP = AP.m.Matrix[0], RP.setTranslationFromFloats(0, 0, 0), RP.invert(), RP.transposeToRef(AP.m.Matrix[1]), RP = AP.m.Matrix[1]), AP.s.TransformNormalToRef(JP, RP, JP)
+         };
+         if (PP && wP(this.pickedMesh, RP), this.ray) {
+           const JP = AP.m.Cy[0].Wk(RP);
+           PP || wP(this.pickedMesh, JP), AP.s.Dot(JP, this.ray.direction) > 0 && RP.negateInPlace()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L645-L651` → after: `L298-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L298-L308) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L645-L651)

```diff
-       Nb.length = 0;
-       const Sb = Vb.join("");
-       Hb ? ob(Sb.toString(), Lb, Qb) : Qb(Sb)
-     }
-     const jb = {
-       loadFile: (bb, Lb, Qb, Yb, Vb, Hb) => {
-         throw (0, wb.h)("FileTools")
+       getTextureCoordinates() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fP.k.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(PP)) return null;
+         const JP = this.pickedMesh.SGP();
+         if (!JP) return null;
+         const RP = this.pickedMesh.getVerticesData(PP);
+         if (!RP) return null;
+         let sP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId]),
+           SP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId + 1]),
+           GP = AP.o.FromArray(RP, 2 * JP[3 * this.faceId + 2]);
+         return sP = sP.scale(this.bu), SP = SP.scale(this.bv), GP = GP.scale(1 - this.bu - this.bv), new AP.o(sP.x + SP.x + GP.x, sP.y + SP.y + GP.y)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L655` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L312) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L655)

```diff
-   44060: (bb, Lb, Qb) => {
+   44523: (PP, JP, RP) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L657-L661` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L314) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L657-L661)

```diff
-       e: () => Vb,
-       i: () => Hb,
-       m: () => rb,
-       q: () => Sb,
-       s: () => fb
+       e: () => sP
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L663-L682` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L316-L317) · [Before (L663-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L663-L682)

```diff
-     var Yb = Qb(44066);
-     const Vb = {};
- 
-     function Hb(bb, Lb) {
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lb ? Lb + "\n" : "") + bb
-     }
- 
-     function Sb(bb, Lb, Qb, Hb, Sb, rb, fb) {
-       const mb = fb || Vb.loadFile;
-       if (!mb) throw (0, Yb.h)("FileTools");
-       return mb(bb, Lb, Qb, Hb, Sb, rb)
-     }
- 
-     function rb(bb, Lb, Qb, Yb) {
-       if (bb) return Lb ? bb.IS_NDC_HALF_ZRANGE = "" : delete bb.IS_NDC_HALF_ZRANGE, Qb ? bb.USE_REVERSE_DEPTHBUFFER = "" : delete bb.USE_REVERSE_DEPTHBUFFER, void(Yb ? bb.USE_EXACT_SRGB_CONVERSIONS = "" : delete bb.USE_EXACT_SRGB_CONVERSIONS);
-       {
- ... (4 more removed lines; see GitHub link above)
+     var AP = RP(44395);
+     let fP = !1;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L684-L727` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L319-L327) · [Before (L684-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L684-L727)

```diff
-     function fb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Yb = arguments.length > 3 ? arguments[3] : void 0;
-       switch (bb) {
-         case 3: {
-           const bb = new Int8Array(Lb);
-           return Yb && bb.set(new Int8Array(Yb)), bb
-         }
-         case 0: {
-           const bb = new Uint8Array(Lb);
-           return Yb && bb.set(new Uint8Array(Yb)), bb
-         }
-         case 4: {
-           const bb = "number" !== typeof Lb ? new Int16Array(Lb) : new Int16Array(Qb ? Lb / 2 : Lb);
-           return Yb && bb.set(new Int16Array(Yb)), bb
-         }
- ... (28 more removed lines; see GitHub link above)
+     function sP() {
+       fP || (fP = !0, AP.ThinEngine.prototype.updateDynamicIndexBuffer = function(PP, JP) {
+         let RP;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(PP), RP = PP.is32Bits ? JP instanceof Uint32Array ? JP : new Uint32Array(JP) : JP instanceof Uint16Array ? JP : new Uint16Array(JP), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, RP, … [truncated]
+       }, AP.ThinEngine.prototype.updateDynamicVertexBuffer = function(PP, JP, RP, AP) {
+         this.bindArrayBuffer(PP), void 0 === RP && (RP = 0);
+         const fP = JP.byteLength || JP.length;
+         void 0 === AP || AP >= fP && 0 === RP ? JP instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, new Float32Array(JP)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, JP) : JP instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, RP, new Floa … [truncated]
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L730` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L330) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L730)

```diff
-   44066: (bb, Lb, Qb) => {
+   44486: (PP, JP, RP) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L732-L735` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L332) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L732-L735)

```diff
-       c: () => mb,
-       d: () => Ab,
-       e: () => fb,
-       h: () => Vb
+       b: () => AP
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L737-L751` → after: `L334-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L334-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L334-L357) · [Before (L737-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L737-L751)

```diff
-     const Yb = {};
- 
-     function Vb(bb) {
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Yb[bb]) return Yb[bb] = !0, `${bb} needs to be imported before as it contains a side-effect required by your code.`
-     }
-     const Hb = {};
-     let Sb = !1,
-       rb = 0;
- 
-     function fb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const Yb = function() {
-         if ((Qb || Sb) && 0 === rb) {
-           const Qb = `${bb}.${Lb}`;
-           Hb[Qb] || (Hb[Qb] = !0, console.warn(`[Babylon.js] ${Qb}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+     class AP {
+       get underlyingResource() {
+         return this._webGLTexture
+       }
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           JP = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = JP, !PP && (PP = JP.createTexture(), !PP)) throw new Error("Unable to create webGL texture");
+         this.set(PP)
+       }
+       setUsage() {}
+       set(PP) {
+         this._webGLTexture = PP
+       }
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L753-L773` → after: `L359-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L359-L365) · [Before (L753-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L753-L773)

```diff
-       };
-       return Yb.__isSideEffectStub = !0, Yb
-     }
- 
-     function mb(bb) {
-       return !!bb && !bb.__isSideEffectStub
-     }
- 
-     function Ab(bb, Lb) {
-       return {
-         get() {},
-         set(bb) {
-           Object.defineProperty(this, Lb, {
-             value: bb,
-             writable: !0,
-             configurable: !0,
- ... (5 more removed lines; see GitHub link above)
+       }
+       getMSAARenderBuffer() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[PP] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L777-L795` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L369) · [Before (L777-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L777-L795)

```diff
-   44044: (bb, Lb, Qb) => {
-     function Yb() {
-       return "undefined" !== typeof window
-     }
- 
-     function Vb() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function Hb() {
-       return "undefined" !== typeof document
-     }
- 
-     function Sb(bb) {
-       let Lb = "",
-         Qb = bb.firstChild;
- ... (3 more removed lines; see GitHub link above)
+   44448: (PP, JP, RP) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L797-L801` → after: `L371-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L371-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L371-L1168) · [Before (L797-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L797-L801)

```diff
-       d: () => Sb,
-       e: () => Hb,
-       f: () => Vb,
-       g: () => Yb
-     })
+       d: () => LP
+     });
+     var AP = RP(40997),
+       fP = RP(44397),
+       sP = RP(40988),
+       SP = RP(42702),
+       GP = RP(40984),
+       lP = RP(44455);
+     class wP {
+       constructor() {
+         let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, PP && this.reset()
+       }
+       get isDirty() {
+         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
+       }
+ ... (782 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L803` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L1170) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L803)

```diff
-   44241: (bb, Lb, Qb) => {
+   44419: (PP, JP, RP) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L807` → after: `L1175-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1175-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L1175-L1182) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L807)

```diff
-       f: () => Hb
+       i: () => vP,
+       k: () => zP,
+       l: () => LP,
+       m: () => gP,
+       p: () => wP,
+       q: () => IP,
+       u: () => lP,
+       y: () => GP
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L809-L822` → after: `L1184-L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1184-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L1184-L9114) · [Before (L809-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L809-L822)

```diff
-     class Yb extends Error {}
-     Yb._setPrototypeOf = Object.setPrototypeOf || ((bb, Lb) => (bb.__proto__ = Lb, bb));
-     const Vb = {
-       MeshInvalidPositionsError: 0,
-       UnsupportedTextureError: 1e3,
-       GLTFLoaderUnexpectedMagicError: 2e3,
-       SceneLoaderError: 3e3,
-       LoadFileError: 4e3,
-       RequestFileError: 4001,
-       ReadFileError: 4002
-     };
-     class Hb extends Yb {
-       constructor(bb, Lb, Qb) {
-         super(bb), this.errorCode = Lb, this.innerError = Qb, this.name = "RuntimeError", Yb._setPrototypeOf(this, Hb.prototype)
+     class AP {
+       constructor() {
+         this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
+       }
+       get isAsync() {
+         return this.isParallelCompiled
+       }
+       get isReady() {
+         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
+       }
+       _handlesSpectorRebuildCallback(PP) {
+         PP && this.program && PP(this.program)
+       }
+       setEngine(PP) {
+         this.engine = PP
+       }
+ ... (7915 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L824-L855` → after: `L9116-L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9116-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9116-L9131) · [Before (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L824-L855)

```diff
-     }
-   },
-   44226: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Mb,
-       e: () => lb,
-       f: () => Jb,
-       g: () => Kb,
-       k: () => Pb,
-       n: () => xb,
-       o: () => zb,
-       p: () => Ob,
-       r: () => gb,
-       t: () => Nb
-     });
-     var Yb = Qb(44234),
- ... (16 more removed lines; see GitHub link above)
+       _advancePhysicsEngineStep(PP) {}
+       _animate(PP) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let PP = Math.max(sR.MinDeltaTime, Math.min(this._engine.getDeltaTime(), sR.MaxDeltaTime)) + this._timeAccumulator;
+           const JP = this._engine.getTimeStep(),
+             RP = 1e3 / JP / 1e3;
+           let AP = 0;
+           const fP = this._engine.getLockstepMaxSteps();
+           let sP = Math.floor(PP / JP);
+           for (sP = Math.min(sP, fP); PP > 0 && AP < sP;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = JP * RP, this._animate(JP), this.onAfterAnimationsObservable.notifyObservers(this), this.N_ && this._advancePhysicsEngineStep(JP), this.onAfterStepO … [truncated]
+           this._timeAccumulator = PP < 0 ? 0 : PP
+         } else {
+           const PP = this.useConstantAnimationDeltaTime ? 16 : Math.max(sR.MinDeltaTime, Math.min(this._engine.getDeltaTime(), sR.MaxDeltaTime));
+           this._animationRatio = .06 * PP, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.N_ && this._advancePhysicsEngineStep(PP)
+         }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L857-L860` → after: `L9133-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9133-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9133-L9134) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L857-L860)

```diff
-     }
-     class ib extends rb.f {
-       constructor(bb, Lb) {
-         super(bb, rb.e.RequestFileError), this.request = Lb, this.name = "RequestFileError", rb.c._setPrototypeOf(this, ib.prototype)
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L862-L906` → after: `L9136-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9136-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9136-L9140) · [Before (L862-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L862-L906)

```diff
-     }
-     class ab extends rb.f {
-       constructor(bb, Lb) {
-         super(bb, rb.e.ReadFileError), this.file = Lb, this.name = "ReadFileError", rb.c._setPrototypeOf(this, ab.prototype)
-       }
-     }
-     const lb = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (Qb, Yb, Vb) => 0 !== Yb.status || Vb >= bb || -1 !== Qb.indexOf("file:") ? -1 : Math.pow(2, Vb) * Lb
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
- ... (29 more removed lines; see GitHub link above)
+       _checkCameraRenderTarget(PP) {
+         if (PP?.outputRenderTarget && !PP?.isRigCamera && (PP.outputRenderTarget._cleared = !1), PP?.rigCameras?.length)
+           for (let JP = 0; JP < PP.rigCameras.length; ++JP) {
+             const RP = PP.rigCameras[JP].outputRenderTarget;
+             RP && (RP._cleared = !1)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L908-L914` → after: `L9142-L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9142-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9142-L9158) · [Before (L908-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L908-L914)

```diff
-           return Fb.createImageBitmap(Yb, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             ...Ab
-           }).then(Lb).catch((Lb => {
-             Qb && Qb("Error while trying to load image: " + bb, Lb)
-           })), null
+       }
+       resetDrawCache(PP) {
+         if (this.meshes)
+           for (const JP of this.meshes) JP.resetDrawCache(PP)
+       }
+       _renderWithFrameGraph() {
+         let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, PP)
+           for (const RP of this.cameras)
+             if (RP.update(), 0 !== RP.cameraRigMode)
+               for (let PP = 0; PP < RP._rigCameras.length; PP++) RP._rigCameras[PP].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(JP)
+         } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L916-L928` → after: `L9160-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9160-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9160-L9169) · [Before (L916-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L916-L928)

```diff
-         let wb = !1;
-         if (bb instanceof ArrayBuffer || ArrayBuffer.isView(bb))
-           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
-             let Lb;
-             Lb = bb instanceof ArrayBuffer ? bb : (0, Gb.l)(bb), Hb = URL.createObjectURL(new Blob([Lb], {
-               type: rb
-             })), wb = !0
-           } else Hb = `data:${rb};base64,` + (0, fb.i)(bb);
-         else bb instanceof Blob ? (Hb = URL.createObjectURL(bb), wb = !0) : (Hb = lb.CleanUrl(bb), Hb = lb.PreprocessUrl(Hb));
-         const Xb = Lb => {
-           if (Qb) {
-             const Yb = Hb || bb.toString();
-             Qb(`Error while trying to load image: ${0===Yb.indexOf("http")||Yb.length<=128?Yb:Yb.slice(0,128)+"..."}`, Lb)
+       }
+       _renderWithFrameGraphAfterBeforeRender(PP) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const JP = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), AP.e.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let PP = 0; PP < this._renderTargets.length; PP++) {
+             const RP = this._renderTargets.data[PP],
+               AP = RP.activeCamera || JP;
+             this._renderRenderTarget(RP, AP, !0, this.dumpNextRenderTargets)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L930-L949` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9171) · [Before (L930-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L930-L949)

```diff
-         };
-         if (Fb?._features.forceBitmapOverHTMLImageElement) return Pb(Hb, (Yb => {
-           Fb.createImageBitmap(new Blob([Yb], {
-             type: rb
-           }), {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             ...Ab
-           }).then((bb => {
-             Lb(bb), wb && URL.revokeObjectURL(Hb)
-           })).catch((Lb => {
-             Qb && Qb("Error while trying to load image: " + bb, Lb)
-           }))
-         }), void 0, Vb || void 0, !0, ((bb, Lb) => {
-           Xb(Lb)
-         })), null;
- ... (4 more removed lines; see GitHub link above)
+           AP.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L951-L997` → after: `L9173-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9173-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9173-L9177) · [Before (L951-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L951-L997)

```diff
-         Nb(Hb, Tb);
-         const kb = [],
-           ib = () => {
-             for (const bb of kb) bb.target.removeEventListener(bb.name, bb.handler);
-             kb.length = 0
-           };
-         kb.push({
-           target: Tb,
-           name: "load",
-           handler: () => {
-             ib(), Lb(Tb), wb && Tb.src && URL.revokeObjectURL(Tb.src)
-           }
-         }), kb.push({
-           target: Tb,
-           name: "error",
-           handler: bb => {
- ... (31 more removed lines; see GitHub link above)
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let RP = 0, AP = this._beforeClearStage; RP < AP.length; RP++) {
+           AP[RP].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L999-L1011` → after: `L9179-L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9179-L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9179-L9185) · [Before (L999-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L999-L1011)

```diff
-           if (-1 !== Hb.indexOf("file:")) {
-             const bb = decodeURIComponent(Hb.substring(5).toLowerCase());
-             if (Sb.FilesToLoad[bb] && "undefined" !== typeof URL) {
-               try {
-                 let Lb;
-                 try {
-                   Lb = URL.createObjectURL(Sb.FilesToLoad[bb])
-                 } catch (Jb) {
-                   Lb = URL.createObjectURL(Sb.FilesToLoad[bb])
-                 }
-                 Tb.src = Lb, wb = !0
-               } catch (eb) {
-                 Tb.src = ""
+           const JP = this.getActiveMeshCandidates(),
+             RP = JP.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let PP = 0; PP < RP; PP++) {
+                 const RP = JP.data[PP];
+                 RP._internalAbstractMeshDataInfo._wasActiveLastFrame && RP.computeWorldMatrix()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1013` → after: `L9187-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9187-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9187-L9195) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1013)

```diff
-               return Tb
+             if (this.particlesEnabled) {
+               const PP = this._activeParticleSystems.length;
+               for (let JP = 0; JP < PP; JP++) this._activeParticleSystems.data[JP].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let AP = 0; AP < RP; AP++) {
+               const RP = JP.data[AP];
+               RP._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, RP.isBlocked || (this._totalVertices.addCount(RP.getTotalVertices(), !1), RP.isReady() && RP.isEnabled() && !RP.rg.hasAZeroComponent && (RP.computeWorldMatrix(PP), RP.actionManager && RP.actionManager.hasSpe … [truncated]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1018-L1041` → after: `L9206-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9206-L9213) · [Before (L1018-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1018-L1041)

```diff
-         return Tb
-       },
-       zb = (bb, Lb, Qb, Yb, Vb) => {
-         const Sb = new FileReader,
-           rb = {
-             onCompleteObservable: new Hb.c,
-             abort: () => Sb.abort()
-           };
-         return Sb.onloadend = () => rb.onCompleteObservable.notifyObservers(rb), Vb && (Sb.onerror = () => {
-           Vb(new ab(`Unable to read ${bb.name}`, bb))
-         }), Sb.onload = bb => {
-           Lb(bb.target.result)
-         }, Qb && (Sb.onprogress = Qb), Yb ? Sb.readAsArrayBuffer(bb) : Sb.readAsText(bb), rb
-       },
-       Pb = (bb, Lb, Qb, Yb, Vb, fb, mb) => {
-         if (bb.name) return zb(bb, Lb, Qb, Vb, fb ? bb => {
- ... (8 more removed lines; see GitHub link above)
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, PP._shouldRender()) {
+           if (this._renderId++, this.activeCamera = JP, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), PP.render(RP, AP)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1043-L1181` → after: `L9215-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9215-L9225) · [Before (L1043-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1043-L1181)

```diff
-         const {
-           match: Fb,
-           type: Gb
-         } = pb(Ab);
-         if (Fb) {
-           const bb = {
-             onCompleteObservable: new Hb.c,
-             abort: () => () => {}
-           };
-           try {
-             const bb = Vb ? Mb(Ab) : ob(Ab);
-             Lb(bb, void 0, Gb)
-           } catch (rb) {
-             fb ? fb(void 0, rb) : wb.d.Error(rb.message || "Failed to parse the Data URL")
-           }
-           return Xb.d.SetImmediate((() => {
- ... (123 more removed lines; see GitHub link above)
+         this._intermediateRendering = !1
+       }
+       render() {
+         let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.qm) return;
+         const RP = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(PP, JP)
+         } finally {
+           this._renderingMeshEvaluationDepth = RP
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1183-L1231` → after: `L9227-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9227-L9233) · [Before (L1183-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1183-L1231)

```diff
-       };
- 
-     function Mb(bb) {
-       return (0, fb.e)(bb.split(",")[1])
-     }
-     const ob = bb => (0, fb.h)(bb.split(",")[1]);
-     let jb;
-     const Ib = (bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) => {
-       jb = {
-         DecodeBase64UrlToBinary: bb,
-         DecodeBase64UrlToString: Lb,
-         DefaultRetryStrategy: Qb.DefaultRetryStrategy,
-         BaseUrl: Qb.BaseUrl,
-         CorsBehavior: Qb.CorsBehavior,
-         PreprocessUrl: Qb.PreprocessUrl,
-         IsBase64DataUrl: Yb,
- ... (33 more removed lines; see GitHub link above)
+       }
+       _renderFrame(PP, JP) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), pP.c.YM = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const RP of this.activeCameras) this._checkCameraRenderTarget(RP);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let RP = 0, AP = this._beforeCameraUpdateStage; RP < AP.length; RP++) {
+           AP[RP].action()
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1233-L1337` → after: `L9235-L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9235-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9235-L9282) · [Before (L1233-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1233-L1337)

```diff
-       })
-     };
-     let Eb = !1;
- 
-     function Ob() {
-       Eb || (Eb = !0, Ib(Mb, ob, lb, Kb, eb, Pb, xb, zb, gb, Nb), Ab.e.loadFile = Pb, Ab.e.loadImage = xb, Fb.o.loadFile = Pb)
-     }
-   },
-   44260: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => rb,
-       g: () => Hb,
-       j: () => Sb
-     });
-     let Yb = null;
- 
- ... (89 more removed lines; see GitHub link above)
+         if (PP)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let RP = 0; RP < this.activeCameras.length; RP++) {
+               const PP = this.activeCameras[RP];
+               if (PP.update(), 0 !== PP.cameraRigMode)
+                 for (let JP = 0; JP < PP._rigCameras.length; JP++) PP._rigCameras[JP].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let RP = 0; RP < this.activeCamera._rigCameras.length; RP++) this.activeCamera._rigCameras[RP].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(PP, JP);
+         else {
+           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
+           const PP = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
+           if (this.renderTargetsEnabled) {
+             AP.e.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             for (let JP = 0; JP < this.customRenderTargets.length; JP++) {
+               const RP = this.customRenderTargets[JP],
+ ... (32 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1339-L1345` → after: `L9284-L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9284-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9284-L9285) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1339-L1345)

```diff
-     }
- 
-     function Hb(bb, Lb, Qb) {
-       try {
-         if (bb()) return Lb(), !0
-       } catch (Yb) {
-         return Qb?.(Yb), !0
+       freezeMaterials() {
+         for (let PP = 0; PP < this.materials.length; PP++) this.materials[PP].freeze()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1347-L1366` → after: `L9287-L9288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9287-L9288) · [Before (L1347-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1347-L1366)

```diff
-       return !1
-     }
-     const Sb = function(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         Sb = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Hb(bb, Lb, Qb)) return null;
-       const rb = setInterval((() => {
-         Hb(bb, Lb, Qb) ? clearInterval(rb) : (Vb -= Yb, Vb < 0 && (clearInterval(rb), Qb?.(new Error("Operation timed out after maximum retries. " + (Sb || "")), !0)))
-       }), Yb);
-       return () => clearInterval(rb)
-     }
-   },
-   44234: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Yb
- ... (4 more removed lines; see GitHub link above)
+       unfreezeMaterials() {
+         for (let PP = 0; PP < this.materials.length; PP++) this.materials[PP].unfreeze()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1368-L1369` → after: `L9290-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9290-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9290-L9325) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1368-L1369)

```diff
-       static get IsCustomRequestAvailable() {
-         return Object.keys(Yb.CustomRequestHeaders).length > 0 || Yb.CustomRequestModifiers.length > 0
+       dispose() {
+         if (this.qm) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const PP of this._activeAnimatables) PP.onAnimationEndObservable.clear(), PP.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const PP = this._activeRequests.slice();
+         for (const sP of PP) sP.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.PU.notifyObservers(this)
+         } catch (fP) {
+           PR.e.Error("An error occurred while calling onDisposeObservable!", fP)
+         }
+         this.detachControl();
+ ... (20 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1371-L1372` → after: `L9327-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9327-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9327-L9331) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1371-L1372)

```diff
-       static _CleanUrl(bb) {
-         return bb = (bb = bb.replace("file:http:", "http:")).replace("file:https:", "https:")
+       _disposeList(PP, JP) {
+         const RP = PP.slice(0);
+         JP = JP ?? (PP => PP.dispose());
+         for (const AP of RP) JP(AP);
+         PP.length = 0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1374-L1375` → after: `L9333-L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9333-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9333-L9334) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1374-L1375)

```diff
-       static _ShouldSkipRequestModifications(bb) {
-         return Yb.SkipRequestModificationForBabylonCDN && (bb.includes("preview.babylonjs.com") || bb.includes("cdn.babylonjs.com"))
+       get qm() {
+         return this._isDisposed
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1377-L1387` → after: `L9336-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9336-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9336-L9339) · [Before (L1377-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1377-L1387)

```diff
-       static _CollectCustomizations(bb) {
-         const Lb = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (Yb._ShouldSkipRequestModifications(bb)) return {
-           url: bb,
-           headers: Lb
-         };
-         for (const Vb in Yb.CustomRequestHeaders) {
-           const bb = Yb.CustomRequestHeaders[Vb];
-           bb && (Lb[Vb] = bb)
+       clearCachedVertexData() {
+         for (let PP = 0; PP < this.meshes.length; PP++) {
+           const JP = this.meshes[PP].geometry;
+           JP && JP.clearCachedData()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1389-L1397` → after: `L9341-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9341-L9344) · [Before (L1389-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1389-L1397)

```diff
-         const Qb = {
-           setRequestHeader: (bb, Qb) => {
-             Lb[bb] = Qb
-           }
-         };
-         for (const Vb of Yb.CustomRequestModifiers) {
-           if (Yb._ShouldSkipRequestModifications(bb)) break;
-           const Lb = Vb(Qb, bb);
-           "string" === typeof Lb && (bb = Lb)
+       }
+       cleanCachedTextureBuffer() {
+         for (const PP of this.textures) {
+           PP._buffer && (PP._buffer = null)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1399-L1416` → after: `L9346-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9346-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9346-L9493) · [Before (L1399-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1399-L1416)

```diff
-         return {
-           url: bb,
-           headers: Lb
-         }
-       }
-       static async FetchAsync(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Qb = Lb.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: Vb,
-             headers: Hb
-           } = Yb._CollectCustomizations(Yb._CleanUrl(bb), Lb.headers ?? {});
-           return await fetch(Vb, {
-             method: Qb,
-             headers: Hb,
- ... (2 more removed lines; see GitHub link above)
+       }
+       getWorldExtends(PP) {
+         const JP = new IP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           RP = new IP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         PP = PP || (() => !0);
+         const AP = this.meshes.filter(PP);
+         for (const fP of AP) {
+           if (fP.computeWorldMatrix(!0), !fP.wW || 0 === fP.wW.length || fP.infiniteDistance) continue;
+           const PP = fP.yE(),
+             AP = PP.boundingBox.minimumWorld,
+             sP = PP.boundingBox.maximumWorld;
+           IP.s.CheckExtends(AP, JP, RP), IP.s.CheckExtends(sP, JP, RP)
+         }
+         return JP.x === Number.MAX_VALUE ? {
+           min: IP.s.Zero(),
+           max: IP.s.Zero()
+ ... (132 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1419-L1439` → after: `L9505-L9524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9505-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9505-L9524) · [Before (L1419-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1419-L1439)

```diff
-           const Sb = new Yb;
-           Sb.responseType = "arraybuffer", Sb.addEventListener("readystatechange", (() => {
-             if (4 === Sb.readyState)
-               if (Sb.status >= 200 && Sb.status < 300) {
-                 const bb = "undefined" !== typeof Headers ? new Headers : void 0,
-                   Lb = Sb.getResponseHeader("Content-Type");
-                 Lb && bb && bb.set("Content-Type", Lb), "undefined" !== typeof Response ? Vb(new Response(Sb.response, {
-                   status: Sb.status,
-                   statusText: Sb.statusText,
-                   headers: bb
-                 })) : Vb({
-                   ok: !0,
-                   status: Sb.status,
-                   statusText: Sb.statusText,
-                   headers: {
-                     get: bb => Sb.getResponseHeader(bb)
- ... (5 more removed lines; see GitHub link above)
+           this._requestFile(PP, (PP => {
+             sP(PP)
+           }), JP, RP, AP, (PP => {
+             SP(PP)
+           }), fP)
+         }))
+       }
+       _readFile(PP, JP, RP, AP, fP) {
+         const sP = (0, tP.u)(PP, JP, RP, AP, fP);
+         return this._activeRequests.push(sP), sP.onCompleteObservable.add((PP => {
+           this._activeRequests.splice(this._activeRequests.indexOf(PP), 1)
+         })), sP
+       }
+       async _readFileAsync(PP, JP, RP) {
+         return await new Promise(((AP, fP) => {
+           this._readFile(PP, (PP => {
+ ... (4 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1442-L1443` → after: `L9527-L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9527-L9528) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+       getPerfCollector() {
+         throw (0, nP.m)("performanceViewerSceneExtension")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1445-L1446` → after: `L9530-L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9530-L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9530-L9531) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+       setActiveCameraByID(PP) {
+         return this.setActiveCameraById(PP)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1448-L1449` → after: `L9533-L9534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9533-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9533-L9534) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1448-L1449)

```diff
-       set onprogress(bb) {
-         this._xhr.onprogress = bb
+       getMaterialByID(PP) {
+         return this.getMaterialById(PP)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1451-L1452` → after: `L9536-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9536-L9537) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+       getLastMaterialByID(PP) {
+         return this.getLastMaterialById(PP)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1454-L1455` → after: `L9539-L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9539-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9539-L9540) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+       getTextureByUniqueID(PP) {
+         return this.getTextureByUniqueId(PP)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1457-L1458` → after: `L9542-L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9542-L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9542-L9543) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       getCameraByID(PP) {
+         return this.getCameraById(PP)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1460-L1461` → after: `L9545-L9546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9545-L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9545-L9546) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       getCameraByUniqueID(PP) {
+         return this.getCameraByUniqueId(PP)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1463-L1464` → after: `L9548-L9549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9548-L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9548-L9549) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       getBoneByID(PP) {
+         return this.getBoneById(PP)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1466-L1467` → after: `L9551-L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9551-L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9551-L9552) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+       getLightByID(PP) {
+         return this.getLightById(PP)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1469-L1470` → after: `L9554-L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9554-L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9554-L9555) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       getLightByUniqueID(PP) {
+         return this.getLightByUniqueId(PP)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1472-L1473` → after: `L9557-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9557-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9557-L9558) · [Before (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1472-L1473)

```diff
-       set responseType(bb) {
-         this._xhr.responseType = bb
+       getParticleSystemByID(PP) {
+         return this.getParticleSystemById(PP)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1475-L1476` → after: `L9560-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9560-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9560-L9561) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1475-L1476)

```diff
-       get timeout() {
-         return this._xhr.timeout
+       getGeometryByID(PP) {
+         return this.getGeometryById(PP)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1478-L1479` → after: `L9563-L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9563-L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9563-L9564) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1478-L1479)

```diff
-       set timeout(bb) {
-         this._xhr.timeout = bb
+       getMeshByID(PP) {
+         return this.getMeshById(PP)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1481-L1482` → after: `L9566-L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9566-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9566-L9567) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1481-L1482)

```diff
-       addEventListener(bb, Lb, Qb) {
-         this._xhr.addEventListener(bb, Lb, Qb)
+       getMeshByUniqueID(PP) {
+         return this.getMeshByUniqueId(PP)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1484-L1485` → after: `L9569-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9569-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9569-L9570) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1484-L1485)

```diff
-       removeEventListener(bb, Lb, Qb) {
-         this._xhr.removeEventListener(bb, Lb, Qb)
+       getLastMeshByID(PP) {
+         return this.getLastMeshById(PP)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1487-L1488` → after: `L9572-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9572-L9573) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+       getMeshesByID(PP) {
+         return this.getMeshesById(PP)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1490-L1491` → after: `L9575-L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9575-L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9575-L9576) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1490-L1491)

```diff
-       send(bb) {
-         this._xhr.send(bb)
+       getTransformNodeByID(PP) {
+         return this.getTransformNodeById(PP)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1493-L1499` → after: `L9578-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9578-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9578-L9613) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1493-L1499)

```diff
-       open(bb, Lb, Qb) {
-         const {
-           url: Vb,
-           headers: Hb
-         } = Yb._CollectCustomizations(Lb, Qb);
-         this._requestURL = Yb._CleanUrl(Vb), this._xhr.open(bb, this._requestURL, !0);
-         for (const Yb in Hb) this._xhr.setRequestHeader(Yb, Hb[Yb])
+       getTransformNodeByUniqueID(PP) {
+         return this.getTransformNodeByUniqueId(PP)
+       }
+       getTransformNodesByID(PP) {
+         return this.getTransformNodesById(PP)
+       }
+       getNodeByID(PP) {
+         return this.getNodeById(PP)
+       }
+       getLastEntryByID(PP) {
+         return this.getLastEntryById(PP)
+       }
+       getLastSkeletonByID(PP) {
+         return this.getLastSkeletonById(PP)
+       }
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1501-L1502` → after: `L9615-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9615-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9615-L9643) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1501-L1502)

```diff
-       setRequestHeader(bb, Lb) {
-         this._xhr.setRequestHeader(bb, Lb)
+       registerStep(PP, JP, RP) {
+         let AP, fP = 0;
+         for (; fP < this.length; fP++) {
+           if (AP = this[fP].index, PP < AP) break
+         }
+         this.splice(fP, 0, {
+           index: PP,
+           component: JP,
+           action: RP.bind(JP)
+         })
+       }
+       clear() {
+         this.length = 0
+       }
+     }
+   },
+ ... (13 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1504-L1505` → after: `L9645-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9645-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9645-L9661) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1504-L1505)

```diff
-       getResponseHeader(bb) {
-         return this._xhr.getResponseHeader(bb)
+       for (var GP, lP = AP.kind, wP = "getter" === lP ? "get" : "setter" === lP ? "set" : "value", IP = !JP && PP ? AP.static ? PP : PP.prototype : null, gP = JP || (IP ? Object.getOwnPropertyDescriptor(IP, AP.name) : {}), jP = !1, vP = RP.length - 1; vP >= 0; vP--) {
+         var yP = {};
+         for (var zP in AP) yP[zP] = "access" === zP ? {} : AP[zP];
+         for (var zP in AP.access) yP.access[zP] = AP.access[zP];
+         yP.addInitializer = function(PP) {
+           if (jP) throw new TypeError("Cannot add initializers after decoration has completed");
+           sP.push(SP(PP || null))
+         };
+         var pP = (0, RP[vP])("accessor" === lP ? {
+           get: gP.get,
+           set: gP.set
+         } : gP[wP], yP);
+         if ("accessor" === lP) {
+           if (void 0 === pP) continue;
+           if (null === pP || "object" !== typeof pP) throw new TypeError("Object expected");
+           (GP = SP(pP.get)) && (gP.get = GP), (GP = SP(pP.set)) && (gP.set = GP), (GP = SP(pP.init)) && fP.unshift(GP)
+ ... (1 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1508` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/322.js#L9692) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/322.js#L1508)

```diff
-     Yb.CustomRequestHeaders = {}, Yb.CustomRequestModifiers = new Array, Yb.SkipRequestModificationForBabylonCDN = !0
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L2)

```diff
- export const ids = [323];
+ export const ids = [323, 715];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   44297: (bb, Lb, Qb) => {
+   44399: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L6)

```diff
-       b: () => Hb
+       c: () => AP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L19` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L16) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L11-L19)

```diff
-       static Instantiate(bb) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[bb]) return this.RegisteredExternalClasses[bb];
-         const Lb = (0, Vb.c)(bb);
-         if (Lb) return Lb;
-         Yb.d.Warn(bb + " not found, you may have missed an import.");
-         const Qb = bb.split(".");
-         let Hb = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let Yb = 0, Vb = Qb.length; Yb < Vb; Yb++) Hb = Hb[Qb[Yb]];
-         return "function" !== typeof Hb ? null : Hb
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L22` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L19) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L22)

```diff
-     Hb.RegisteredExternalClasses = {}
+     AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L24-L26` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L21-L23) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L24-L26)

```diff
-   44091: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Vb
+   68242: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       postprocessVertexShader: () => SP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L28-L612` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/323.js#L25-L31) · [Before (L28-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/323.js#L28-L612)

```diff
-     var Yb = Qb(44044);
-     class Vb {
-       static get Now() {
-         return (0, Yb.g)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   44115: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       let Lb = 1;
-       do {
-         Lb *= 2
-       } while (Lb < bb);
-       return Lb === bb
-     }
- 
- ... (569 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "postprocessVertexShader",
+       sP = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   44625: (bb, Lb, Qb) => {
+   44616: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L6)

```diff
-       d: () => Yb
+       e: () => jP,
+       i: () => gP,
+       m: () => lP,
+       p: () => vP,
+       q: () => wP,
+       t: () => GP,
+       u: () => IP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L8` → after: `L14-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L14-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L14-L235) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L8)

```diff
-     let Yb = !1
+     var AP = RP(42702),
+       fP = RP(44618);
+ 
+     function sP(PP, JP, RP, AP) {
+       switch (JP) {
+         case 5120: {
+           let JP = PP.getInt8(RP);
+           return AP && (JP = Math.max(JP / 127, -1)), JP
+         }
+         case 5121: {
+           let JP = PP.getUint8(RP);
+           return AP && (JP /= 255), JP
+         }
+         case 5122: {
+           let JP = PP.getInt16(RP, !0);
+           return AP && (JP = Math.max(JP / 32767, -1)), JP
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L10` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L237) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L10)

```diff
-   44180: (bb, Lb, Qb) => {
+   44439: (PP, JP, RP) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L12` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L239-L243) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L12)

```diff
-       e: () => Gb
+       e: () => hP,
+       f: () => DP,
+       k: () => TP,
+       g: () => rP,
+       l: () => XP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L22-L23` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L246-L247) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L22-L23)

```diff
-       get wrapU() {
-         return this._wrapU
+       constructor() {
+         this.children = []
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L25-L26` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L249-L250) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L25-L26)

```diff
-       set wrapU(bb) {
-         this._wrapU = bb
+       isValid(PP) {
+         return !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L28-L29` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L252-L274) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L28-L29)

```diff
-       get wrapV() {
-         return this._wrapV
+       process(PP, JP, RP) {
+         let AP = "";
+         if (this.line) {
+           let RP = this.line;
+           const fP = JP.processor;
+           if (fP) {
+             fP.lineProcessor && (RP = fP.lineProcessor(RP, JP.isFragment, JP.processingContext));
+             const AP = JP.processor?.attributeKeywordName ?? "attribute",
+               sP = JP.isFragment && JP.processor?.varyingFragmentKeywordName ? JP.processor?.varyingFragmentKeywordName : !JP.isFragment && JP.processor?.varyingVertexKeywordName ? JP.processor?.varyingVertexKeywordName : "varying";
+             if (!JP.isFragment && fP.attributeProcessor && this.line.startsWith(AP)) RP = fP.attributeProcessor(this.line, PP, JP.processingContext);
+             else if (fP.varyingProcessor && (fP.varyingCheck?.(this.line, JP.isFragment) || !fP.varyingCheck && this.line.startsWith(sP))) RP = fP.varyingProcessor(this.line, JP.isFragment, PP, JP.processingContext);
+             else if (fP.uniformProcessor && fP.uniformRegexp && fP.uniformRegexp.test(this.line)) JP.lookForClosingBracketForUniformBuffer || (RP = fP.uniformProcessor(this.line, JP.isFragment, PP, JP.processingContext));
+             else if (fP.uniformBufferProcessor && fP.uniformBufferRegexp && fP.uniformBufferRegexp.test(this.line)) JP.lookForClosingBracketForUniformBuffer || (RP = fP.uniformBufferProcessor(this.line, JP.isFragment, JP.processingContext), JP.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (fP.textureProcessor && fP.textureRegexp && fP.textureRegexp.test(this.line)) RP = fP.textureProcessor(this.line, JP.isFragment, PP, JP.processingContext);
+             else if ((fP.uniformProcessor || fP.uniformBufferProcessor) && this.line.startsWith("uniform") && !JP.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? fP.uniformProcessor && (RP = fP.uniformProcessor(this.line, JP.isFragment, PP, JP.processingContext)) : fP.uniformBufferProcessor && (RP = fP.uniformBufferProcessor(this.line, JP.isFragment,  … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L31-L32` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L276-L279) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L31-L32)

```diff
-       set wrapV(bb) {
-         this._wrapV = bb
+     }
+     class fP {
+       constructor() {
+         this._lines = []
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L34-L35` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L281-L282) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L34-L35)

```diff
-       get coordinatesMode() {
-         return 0
+       get currentLine() {
+         return this._lines[this.lineIndex]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L37-L38` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L284-L285) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L40-L41` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L287-L311) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L40-L41)

```diff
-       set isCube(bb) {
-         this._texture && (this._texture.isCube = bb)
+       set lines(PP) {
+         this._lines.length = 0;
+         for (const JP of PP) {
+           if (!JP || "\r" === JP) continue;
+           if ("#" === JP[0]) {
+             this._lines.push(JP);
+             continue
+           }
+           const PP = JP.trim();
+           if (!PP) continue;
+           if (PP.startsWith("//")) {
+             this._lines.push(JP);
+             continue
+           }
+           const RP = PP.indexOf(";");
+           if (-1 === RP) this._lines.push(PP);
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L43-L44` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L313-L320) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+     }
+     class sP extends AP {
+       process(PP, JP, RP) {
+         for (let AP = 0; AP < this.children.length; AP++) {
+           const fP = this.children[AP];
+           if (fP.isValid(PP)) return fP.process(PP, JP, RP)
+         }
+         return ""
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L46-L47` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L322-L325) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L46-L47)

```diff
-       set is3D(bb) {
-         this._texture && (this._texture.is3D = bb)
+     }
+     class SP extends AP {
+       isValid(PP) {
+         return this.testExpression.isTrue(PP)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L49-L50` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L327-L330) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+     }
+     class GP {
+       isTrue(PP) {
+         return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L52-L53` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L332-L340) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L52-L53)

```diff
-       set is2DArray(bb) {
-         this._texture && (this._texture.is2DArray = bb)
+       static postfixToInfix(PP) {
+         const JP = [];
+         for (const RP of PP)
+           if (void 0 === GP._OperatorPriority[RP]) JP.push(RP);
+           else {
+             const PP = JP[JP.length - 1],
+               AP = JP[JP.length - 2];
+             JP.length -= 2, JP.push(`(${AP}${RP}${PP})`)
+           } return JP[JP.length - 1]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L55-L56` → after: `L342-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L342-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L342-L375) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+       static infixToPostfix(PP) {
+         const JP = GP._InfixToPostfixCache.get(PP);
+         if (JP) return JP.accessTime = Date.now(), JP.result;
+         if (!PP.includes("&&") && !PP.includes("||") && !PP.includes(")") && !PP.includes("(")) return [PP];
+         const RP = [];
+         let AP = -1;
+         const fP = () => {
+             IP = IP.trim(), "" !== IP && (RP.push(IP), IP = "")
+           },
+           sP = PP => {
+             AP < GP._Stack.length - 1 && (GP._Stack[++AP] = PP)
+           },
+           SP = () => GP._Stack[AP],
+           lP = () => -1 === AP ? "!!INVALID EXPRESSION!!" : GP._Stack[AP--];
+         let wP = 0,
+           IP = "";
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L58-L59` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L377-L379) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(bb) {
-         return void 0 !== bb?.shareDepth
+       static ClearCache() {
+         const PP = Array.from(GP._InfixToPostfixCache.entries()).sort(((PP, JP) => PP[1].accessTime - JP[1].accessTime));
+         for (let JP = 0; JP < GP.InfixToPostfixCacheCleanupSize; JP++) GP._InfixToPostfixCache.delete(PP[JP][0])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L62-L65` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L390-L391) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L62-L65)

```diff
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = mb.c.Zero(), this._cachedBaseSize = mb.c.Zero(), this._initialSamplingMode = 2, this._texture = Ab. … [truncated]
-       }
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = PP, this.not = JP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L67-L69` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L393-L395) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       isTrue(PP) {
+         let JP = void 0 !== PP[this.define];
+         return this.not && (JP = !JP), JP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L71-L76` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L397-L400) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L71-L76)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
-         }
-         return this._cachedSize
+     }
+     class wP extends GP {
+       isTrue(PP) {
+         return this.leftOperand.isTrue(PP) || this.rightOperand.isTrue(PP)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L78-L79` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L402-L405) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+     }
+     class IP extends GP {
+       isTrue(PP) {
+         return this.leftOperand.isTrue(PP) && this.rightOperand.isTrue(PP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L81-L82` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L407-L410) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+     }
+     class gP extends GP {
+       constructor(PP, JP, RP) {
+         super(), this.define = PP, this.operand = JP, this.testValue = RP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L84-L86` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L412-L413) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L84-L86)

```diff
-       updateSamplingMode(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(bb, this._texture, this._texture.generateMipMaps && Lb)
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L88-L89` → after: `L415-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L415-L439) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       isTrue(PP) {
+         let JP = !1;
+         const RP = parseInt(void 0 != PP[this.define] ? PP[this.define] : this.define),
+           AP = parseInt(void 0 != PP[this.testValue] ? PP[this.testValue] : this.testValue);
+         if (isNaN(RP) || isNaN(AP)) return !1;
+         switch (this.operand) {
+           case ">":
+             JP = RP > AP;
+             break;
+           case "<":
+             JP = RP < AP;
+             break;
+           case "<=":
+             JP = RP <= AP;
+             break;
+           case ">=":
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L91-L92` → after: `L441-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L441-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L441-L485) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+     }
+     var jP = RP(44430),
+       vP = RP(44422);
+     const yP = /defined\s*?\((.+?)\)/g,
+       zP = /defined\s*?\[(.+?)\]/g,
+       pP = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       xP = /__decl__/,
+       LP = /light\{X\}.(\w*)/g,
+       HP = /\{X\}/g,
+       ZP = [],
+       nP = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function DP(PP) {
+       PP.processor && PP.processor.initializeShaders && PP.processor.initializeShaders(PP.processingContext)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L95-L181` → after: `L488-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L488-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L488-L518) · [Before (L95-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L95-L181)

```diff
-     var Fb, wb = Qb(44202),
-       Xb = Qb(44066);
-     let Gb = (() => {
-       var bb;
-       let Lb, Qb, mb, Fb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb = Ab,
-         Ob = [],
-         Bb = [],
-         hb = [],
-         tb = [],
-         Cb = [],
-         qb = [],
-         ub = [],
-         cb = [],
-         yb = [],
-         Wb = [],
-         Db = [],
- ... (71 more removed lines; see GitHub link above)
+ 
+     function aP(PP) {
+       const JP = /defined\((.+)\)/.exec(PP);
+       if (JP && JP.length) return new lP(JP[1].trim(), "!" === PP[0]);
+       const RP = ["==", "!=", ">=", "<=", "<", ">"];
+       let AP = "",
+         fP = 0;
+       for (AP of RP)
+         if (fP = PP.indexOf(AP), fP > -1) break;
+       if (-1 === fP) return new lP(PP);
+       const sP = PP.substring(0, fP).trim(),
+         SP = PP.substring(fP + AP.length).trim();
+       return new gP(sP, AP, SP)
+     }
+ 
+     function YP(PP, JP) {
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L183-L184` → after: `L520-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L520-L532) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L183-L184)

```diff
-         set is2DArray(bb) {
-           this._texture && (this._texture.is2DArray = bb)
+         let AP = RP[RP.length - 1];
+         return "string" === typeof AP && (AP = AP.replace(zP, "defined($1)")), "string" === typeof AP ? aP(AP) : AP
+       }(fP), RP
+     }
+ 
+     function iP(PP, JP, RP, fP) {
+       let sP;
+       for (; WP(PP, RP, fP);) {
+         sP = PP.currentLine;
+         const SP = sP.substring(0, 5).toLowerCase();
+         if ("#else" === SP) {
+           const RP = new AP;
+           return JP.children.push(RP), void WP(PP, RP, fP)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L186-L187` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L534-L536) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L186-L187)

```diff
-         get gammaSpace() {
-           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
+         if ("#elif" === SP) {
+           const PP = YP(sP, 5);
+           JP.children.push(PP), RP = PP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L189-L195` → after: `L538-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L538-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L538-L575) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L189-L195)

```diff
-         set gammaSpace(bb) {
-           if (this._texture) {
-             if (this._texture._gammaSpace === bb) return;
-             this._texture._gammaSpace = bb
-           } else {
-             if (this._gammaSpace === bb) return;
-             this._gammaSpace = bb
+       }
+     }
+ 
+     function WP(PP, JP, RP) {
+       for (; PP.canRead;) {
+         PP.lineIndex++;
+         const fP = PP.currentLine;
+         if (fP.indexOf("#") >= 0) {
+           const AP = nP.exec(fP);
+           if (AP && AP.length) {
+             switch (AP[0]) {
+               case "#ifdef": {
+                 const AP = new sP;
+                 JP.children.push(AP);
+                 const SP = YP(fP, 6);
+                 AP.children.push(SP), iP(PP, AP, SP, RP);
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L238-L239` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L578-L581) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L238-L239)

```diff
-         getClassName() {
-           return "BaseTexture"
+         const SP = new AP;
+         if (SP.line = fP, JP.children.push(SP), "#" === fP[0] && "d" === fP[1]) {
+           const PP = fP.replace(";", "").split(" ");
+           SP.additionalDefineKey = PP[1], 3 === PP.length && (SP.additionalDefineValue = PP[2])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L241-L286` → after: `L583-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L583-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L583-L623) · [Before (L241-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L241-L286)

```diff
-         set onDispose(bb) {
-           this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
-         }
-         get isBlocking() {
-           return !0
-         }
-         get loadingError() {
-           return this._loadingError
-         }
-         get errorObject() {
-           return this._errorObject
-         }
-         constructor(Lb) {
-           let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, Yb.l)(this, Ob), (0, Yb.l)(this, Bb, void 0)), this.name = ((0, Yb.l)(this, hb), (0, Yb.l)(this, tb, void 0)), this.displayName = ((0, Yb.l)(this, Cb), (0, Yb.l)(this, qb, void 0)), this.metadata = ((0, Yb.l)(this, ub), (0, Yb.l)(this,  … [truncated]
-         }
- ... (30 more removed lines; see GitHub link above)
+       }
+       return !1
+     }
+ 
+     function mP(PP, JP, RP, sP) {
+       const SP = new AP,
+         GP = new fP;
+       return GP.lineIndex = -1, GP.lines = PP.split("\n"), WP(GP, SP, sP), SP.process(JP, RP, sP)
+     }
+ 
+     function OP(PP, JP) {
+       const RP = PP.defines,
+         AP = {};
+       for (const fP of RP) {
+         const PP = fP.replace("#define", "").replace(";", "").trim().split(" ");
+         AP[PP[0]] = PP.length > 1 ? PP[1] : ""
+ ... (25 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L288-L324` → after: `L625-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L625-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L625-L634) · [Before (L288-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L288-L324)

```diff
-           return null
-         }
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const bb = this.N_();
-           bb && bb.markAllMaterialsAsDirty(1)
-         }
- ... (21 more removed lines; see GitHub link above)
+           if (GP[4]) {
+             const PP = GP[5];
+             if (-1 !== PP.indexOf("..")) {
+               const AP = PP.split(".."),
+                 fP = parseInt(AP[0]);
+               let sP = parseInt(AP[1]),
+                 SP = RP.slice(0);
+               RP = "", isNaN(sP) && (sP = JP.indexParameters[AP[1]]);
+               for (let PP = fP; PP < sP; PP++) JP.supportsUniformBuffers || (SP = SP.replace(LP, ((PP, JP) => JP + "{X}"))), RP += SP.replace(HP, PP.toString()) + "\n"
+             } else JP.supportsUniformBuffers || (RP = RP.replace(LP, ((PP, JP) => JP + "{X}"))), RP = RP.replace(HP, PP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L326-L343` → after: `L636-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L636-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L636-L640) · [Before (L326-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L326-L343)

```diff
-         }
-         _readPixelsSync() {
-           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const Hb = this.getSize();
-           let Sb = Hb.width,
-             rb = Hb.height;
-           const fb = this._getEngine();
-           if (!fb) return null;
-           0 != Lb && (Sb /= Math.pow(2, Lb), rb /= Math.pow(2, Lb), Sb = Math.round(Sb), rb = Math.round(rb));
-           try {
-             return this._texture.isCube ? fb._readTexturePixelsSync(this._texture, Sb, rb, bb, Lb, Qb, Yb, Vb) : fb._readTexturePixelsSync(this._texture, Sb, rb, -1, Lb, Qb, Yb, Vb)
- ... (2 more removed lines; see GitHub link above)
+           const AP = [];
+           for (const PP of fP) {
+             const JP = PP.split(GP[0]);
+             for (let PP = 0; PP < JP.length - 1; PP++) AP.push(JP[PP]), AP.push(RP);
+             AP.push(JP[JP.length - 1])
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L346-L347` → after: `L644-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L644-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L644-L690) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L346-L347)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+       }
+       ZP.length = 0;
+       const SP = fP.join("");
+       sP ? rP(SP.toString(), JP, RP) : RP(SP)
+     }
+     const XP = {
+       loadFile: (PP, JP, RP, AP, fP, sP) => {
+         throw (0, jP.m)("FileTools")
+       }
+     }
+   },
+   44422: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       h: () => sP,
+       l: () => GP,
+ ... (31 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L349-L350` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L692-L694) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L349-L350)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         case 0: {
+           const PP = new Uint8Array(JP);
+           return AP && PP.set(new Uint8Array(AP)), PP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L352-L353` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L696-L698) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L352-L353)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         case 4: {
+           const PP = "number" !== typeof JP ? new Int16Array(JP) : new Int16Array(RP ? JP / 2 : JP);
+           return AP && PP.set(new Int16Array(AP)), PP
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L355-L364` → after: `L700-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L700-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L700-L706) · [Before (L355-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L355-L364)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const bb = this._scene.textures.indexOf(this);
-             if (bb >= 0 && this._scene.textures.splice(bb, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const bb = this._parentContainer.textures.indexOf(this);
-               bb > -1 && this._parentContainer.textures.splice(bb, 1), this._parentContainer = null
-             }
-           }
-           this.x_.notifyObservers(this), this.x_.clear(), this.metadata = null, super.dispose()
+         case 5:
+         case 8:
+         case 9:
+         case 10:
+         case 2: {
+           const PP = "number" !== typeof JP ? new Uint16Array(JP) : new Uint16Array(RP ? JP / 2 : JP);
+           return AP && PP.set(new Uint16Array(AP)), PP
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L366-L370` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L708-L710) · [Before (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L366-L370)

```diff
-         serialize() {
-           let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !bb) return null;
-           const Lb = wb.b.Serialize(this);
-           return wb.b.AppendSerializedAnimations(this, Lb), Lb
+         case 6: {
+           const PP = "number" !== typeof JP ? new Int32Array(JP) : new Int32Array(RP ? JP / 4 : JP);
+           return AP && PP.set(new Int32Array(AP)), PP
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L372-L384` → after: `L712-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L712-L719) · [Before (L372-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L372-L384)

```diff
-         static WhenAllReady(bb, Lb) {
-           let Qb = bb.length;
-           if (0 !== Qb)
-             for (let Yb = 0; Yb < bb.length; Yb++) {
-               const Vb = bb[Yb];
-               if (Vb.isReady()) 0 === --Qb && Lb();
-               else {
-                 const bb = Vb.onLoadObservable;
-                 bb ? bb.addOnce((() => {
-                   0 === --Qb && Lb()
-                 })) : 0 === --Qb && Lb()
-               }
-             } else Lb()
+         case 7:
+         case 11:
+         case 12:
+         case 13:
+         case 14:
+         case 15: {
+           const PP = "number" !== typeof JP ? new Uint32Array(JP) : new Uint32Array(RP ? JP / 4 : JP);
+           return AP && PP.set(new Uint32Array(AP)), PP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L386-L387` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L721-L723) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L386-L387)

```diff
-         static _IsScene(bb) {
-           return "Scene" === bb.getClassName()
+         case 1: {
+           const PP = "number" !== typeof JP ? new Float32Array(JP) : new Float32Array(RP ? JP / 4 : JP);
+           return AP && PP.set(new Float32Array(AP)), PP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L389-L694` → after: `L725-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L725-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L725-L728) · [Before (L389-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L389-L694)

```diff
-       }, (() => {
-         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Eb[Symbol.metadata] ?? null) : void 0;
-         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Fb = [(0, Vb.E)()], Xb = [(0, Vb.E)("hasAlpha")], Gb = [(0, Vb.E)("getAlphaFromRGB")], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)("coordinatesIndex")], ib = [(0, Vb.E)()], ab = [(0, Vb.E)("coordinatesMode")], lb = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "wrapU" in bb,
-             get: bb => bb.wrapU
-           },
-           metadata: Hb
-         }, null, Ob), (0, Yb.i)(bb, null, Nb, {
-           kind: "getter",
-           name: "wrapV",
-           static: !1,
- ... (290 more removed lines; see GitHub link above)
+       }
+       const fP = new Uint8Array(JP);
+       return AP && fP.set(new Uint8Array(AP)), fP
+     }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L696` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L730) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L696)

```diff
-   44671: (bb, Lb, Qb) => {
+   44430: (PP, JP, RP) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L698-L699` → after: `L732-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L732-L735) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L698-L699)

```diff
-       b: () => sb,
-       f: () => lb
+       d: () => wP,
+       h: () => IP,
+       j: () => lP,
+       m: () => fP
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L701-L711` → after: `L737-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L737-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L737-L744) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L701-L711)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40655),
-       Sb = Qb(40628),
-       rb = Qb(44180),
-       fb = Qb(40674),
-       mb = Qb(44066),
-       Ab = Qb(44076),
-       Fb = Qb(44297),
-       wb = Qb(41349),
-       Xb = Qb(44250);
+     const AP = {};
+ 
+     function fP(PP) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !AP[PP]) return AP[PP] = !0, `${PP} needs to be imported before as it contains a side-effect required by your code.`
+     }
+     const sP = {};
+     let SP = !1,
+       GP = 0;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L715-L722` → after: `L748-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L748-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L748-L751) · [Before (L715-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L715-L722)

```diff
-       const Yb = Lb.width,
-         Vb = Lb.height;
-       if (bb instanceof Float32Array) {
-         let Lb = bb.byteLength / bb.BYTES_PER_ELEMENT;
-         const Qb = new Uint8Array(Lb);
-         for (; --Lb >= 0;) {
-           let Yb = bb[Lb];
-           Yb < 0 ? Yb = 0 : Yb > 1 && (Yb = 1), Qb[Lb] = 255 * Yb
+       const AP = function() {
+         if ((RP || SP) && 0 === GP) {
+           const RP = `${PP}.${JP}`;
+           sP[RP] || (sP[RP] = !0, console.warn(`[Babylon.js] ${RP}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L724-L737` → after: `L753-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L753-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L753-L787) · [Before (L724-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L724-L737)

```diff
-         bb = Qb
-       }
-       const Hb = document.createElement("canvas");
-       Hb.width = Yb, Hb.height = Vb;
-       const Sb = Hb.getContext("2d");
-       if (!Sb) return null;
-       const rb = Sb.createImageData(Yb, Vb);
-       if (rb.data.set(bb), Sb.putImageData(rb, 0, 0), Qb) {
-         const bb = document.createElement("canvas");
-         bb.width = Yb, bb.height = Vb;
-         const Lb = bb.getContext("2d");
-         return Lb ? (Lb.translate(0, Vb), Lb.scale(1, -1), Lb.drawImage(Hb, 0, 0), bb.toDataURL("image/png")) : null
-       }
-       return Hb.toDataURL("image/png")
+       };
+       return AP.__isSideEffectStub = !0, AP
+     }
+ 
+     function wP(PP) {
+       return !!PP && !PP.__isSideEffectStub
+     }
+ 
+     function IP(PP, JP) {
+       return {
+         get() {},
+         set(PP) {
+           Object.defineProperty(this, JP, {
+             value: PP,
+             writable: !0,
+             configurable: !0,
+ ... (19 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L741-L746` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L791-L794) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L741-L746)

```diff
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Yb = bb.getInternalTexture();
-       if (!Yb) return null;
-       const Vb = bb._readPixelsSync(Lb, Qb);
-       return Vb ? Gb(Vb, bb.getSize(), Yb.invertY) : null
+       let JP = "",
+         RP = PP.firstChild;
+       for (; RP;) 3 === RP.nodeType && (JP += RP.textContent), RP = RP.nextSibling;
+       return JP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L748-L754` → after: `L796-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L796-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L796-L823) · [Before (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L748-L754)

```diff
-     async function kb(bb) {
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Yb = bb.getInternalTexture();
-       if (!Yb) return null;
-       const Vb = await bb.readPixels(Lb, Qb);
-       return Vb ? Gb(Vb, bb.getSize(), Yb.invertY) : null
+     RP.d(JP, {
+       d: () => SP,
+       f: () => sP,
+       h: () => fP,
+       i: () => AP
+     })
+   },
+   44602: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP,
+       h: () => fP,
+       l: () => sP
+     });
+     class AP extends Error {}
+     AP._setPrototypeOf = Object.setPrototypeOf || ((PP, JP) => (PP.__proto__ = JP, PP));
+     const fP = {
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L756-L789` → after: `L825-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L825-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L825-L873) · [Before (L756-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L756-L789)

```diff
-     var ib = Qb(44625),
-       ab = Qb(44202);
-     let lb = (() => {
-         var bb;
-         let Lb, Qb, Gb, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb = rb.e,
-           Mb = [],
-           ob = [],
-           jb = [],
-           Ib = [],
-           Eb = [],
-           Ob = [],
-           Bb = [],
-           hb = [],
-           tb = [],
-           Cb = [],
-           qb = [],
- ... (18 more removed lines; see GitHub link above)
+   },
+   44591: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => OP,
+       g: () => HP,
+       h: () => YP,
+       j: () => WP,
+       m: () => hP,
+       q: () => DP,
+       u: () => TP,
+       v: () => cP,
+       z: () => aP,
+       C: () => ZP
+     });
+     var AP = RP(44597),
+       fP = RP(44414),
+ ... (33 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L791-L792` → after: `L875-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L875-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L875-L888) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L791-L792)

```diff
-           get noMipmap() {
-             return this._noMipmap
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: PP => PP,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: PP => PP,
+         CleanUrl: PP => PP = PP.replace(/#/gm, "%23")
+       },
+       ZP = (PP, JP) => {
+         if ((!PP || 0 !== PP.indexOf("data:")) && HP.CorsBehavior)
+           if ("string" === typeof HP.CorsBehavior || HP.CorsBehavior instanceof String) JP.crossOrigin = HP.CorsBehavior;
+           else {
+             const RP = HP.CorsBehavior(PP);
+             RP && (JP.crossOrigin = RP)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L794-L795` → after: `L890-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L890-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L890-L906) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L794-L795)

```diff
-           get mimeType() {
-             return this._mimeType
+       },
+       nP = {
+         getRequiredSize: null
+       },
+       DP = function(PP, JP, RP, fP) {
+         let sP, GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
+           IP = arguments.length > 5 ? arguments[5] : void 0,
+           gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : wP.b.LastCreatedEngine;
+         if ("undefined" === typeof HTMLImageElement && !gP?._features.forceBitmapOverHTMLImageElement) return RP("LoadImage is only supported in web or BabylonNative environments."), null;
+         if (gP?._features.forceBitmapOverHTMLImageElement && "string" !== typeof PP && "undefined" !== typeof Blob) {
+           let AP;
+           if (PP instanceof Blob) AP = PP;
+           else {
+             const JP = PP instanceof ArrayBuffer ? PP : (0, yP.p)(PP);
+             AP = new Blob([JP], {
+               type: GP
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L797-L798` → after: `L908-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L908-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L908-L928) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L797-L798)

```diff
-           set isBlocking(bb) {
-             this._isBlocking = bb
+           return gP.createImageBitmap(AP, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...IP
+           }).then(JP).catch((JP => {
+             RP && RP("Error while trying to load image: " + PP, JP)
+           })), null
+         }
+         let jP = !1;
+         if (PP instanceof ArrayBuffer || ArrayBuffer.isView(PP))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let JP;
+             JP = PP instanceof ArrayBuffer ? PP : (0, yP.p)(PP), sP = URL.createObjectURL(new Blob([JP], {
+               type: GP
+             })), jP = !0
+           } else sP = `data:${GP};base64,` + (0, lP.i)(PP);
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L800-L801` → after: `L930-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L930-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L930-L961) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L800-L801)

```diff
-           get isBlocking() {
-             return this._isBlocking
+         };
+         if (gP?._features.forceBitmapOverHTMLImageElement) return hP(sP, (AP => {
+           gP.createImageBitmap(new Blob([AP], {
+             type: GP
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...IP
+           }).then((PP => {
+             JP(PP), jP && URL.revokeObjectURL(sP)
+           })).catch((JP => {
+             RP && RP("Error while trying to load image: " + PP, JP)
+           }))
+         }), void 0, fP || void 0, !0, ((PP, JP) => {
+           vP(JP)
+         })), null;
+ ... (16 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L803-L804` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L963-L967) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L803-L804)

```diff
-           get invertY() {
-             return this._invertY
+         }), pP.push({
+           target: zP,
+           name: "error",
+           handler: PP => {
+             xP(), vP(PP), jP && zP.src && URL.revokeObjectURL(zP.src)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L806-L845` → after: `L969-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L969-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L969-L1001) · [Before (L806-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L806-L845)

```diff
-           constructor(Lb, Qb, Vb, Sb) {
-             let rb, fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bb.TRILINEAR_SAMPLINGMODE,
-               mb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               Fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               wb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               Xb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-               Gb = arguments.length > 9 ? arguments[9] : void 0,
-               Tb = arguments.length > 10 ? arguments[10] : void 0,
-               kb = arguments.length > 11 ? arguments[11] : void 0,
-               ab = arguments.length > 12 ? arguments[12] : void 0,
-               lb = arguments.length > 13 ? arguments[13] : void 0;
-             super(Qb), this.url = ((0, Yb.l)(this, Mb), (0, Yb.l)(this, ob, null)), this.uOffset = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, 0)), this.vOffset = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, 0)), this.uScale = ((0, Yb.l)(this, Bb), (0, Yb.l)(this, hb, 1)), this.vScale … [truncated]
-             let Nb = !1,
-               sb = null,
-               xb = !0;
-             "object" === typeof Vb && null !== Vb ? (rb = Vb.noMipmap ?? !1, Sb = Vb.invertY ?? !ib.d, fb = Vb.samplingMode ?? bb.TRILINEAR_SAMPLINGMODE, mb = Vb.onLoad ?? null, Fb = Vb.onError ?? null, wb = Vb.buffer ?? null, Xb = Vb.deleteBuffer ?? !1, Gb = Vb.format, Tb = Vb.m … [truncated]
- ... (24 more removed lines; see GitHub link above)
+         }), pP.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: PP => {
+             if (PP.blockedURI !== zP.src || "xg" === PP.disposition) return;
+             xP();
+             const JP = new Error(`CSP violation of policy ${PP.effectiveDirective} ${PP.blockedURI}. Current policy is ${PP.originalPolicy}`);
+             wP.b.UseFallbackTexture = !1, vP(JP), jP && zP.src && URL.revokeObjectURL(zP.src), zP.src = ""
+           }
+         }), (() => {
+           for (const PP of pP) PP.target.addEventListener(PP.name, PP.handler)
+         })();
+         const LP = "blob:" === sP.substring(0, 5),
+           DP = "data:" === sP.substring(0, 5),
+           TP = () => {
+             LP || DP || !AP.e.IsCustomRequestAvailable ? zP.src = sP : hP(sP, ((PP, JP, RP) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L847` → after: `L1003-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1003-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1003-L1009) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L847)

```diff
-                 this._texture = Pb.createTexture(this.url, rb, this._invertY, zb, fb, gb, Jb, this._buffer, void 0, this._format, this._forcedExtension, Tb, kb, ab, Nb)
+                 let JP;
+                 try {
+                   JP = URL.createObjectURL(SP.FilesToLoad[PP])
+                 } catch (YP) {
+                   JP = URL.createObjectURL(SP.FilesToLoad[PP])
+                 }
+                 zP.src = JP, jP = !0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L849` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1011) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L849)

```diff
-                 throw Jb("error loading", eb), eb
+                 zP.src = ""
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L851` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1013) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L851)

```diff
-               Xb && (this._buffer = null)
+               return zP
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L854-L905` → after: `L1016-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1016-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1016-L1056) · [Before (L854-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L854-L905)

```diff
-           updateURL(bb) {
-             let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               Qb = arguments.length > 2 ? arguments[2] : void 0,
-               Yb = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.N_().markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = bb), this.url = bb, this._buffer = Lb, this._forcedExtension = Yb, this.delayLoadState = 4;
-             const Vb = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               Vb ? Vb() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Qb && Qb()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const bb = this.N_();
-             if (!bb) return;
-             let Lb = this.url;
-             !Lb && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Lb = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Lb, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
- ... (36 more removed lines; see GitHub link above)
+           TP()
+         }
+         return zP
+       },
+       TP = (PP, JP, RP, AP, fP) => {
+         const SP = new FileReader,
+           GP = {
+             onCompleteObservable: new sP.b,
+             abort: () => SP.abort()
+           };
+         return SP.onloadend = () => GP.onCompleteObservable.notifyObservers(GP), fP && (SP.onerror = () => {
+           fP(new LP(`Unable to read ${PP.name}`, PP))
+         }), SP.onload = PP => {
+           JP(PP.target.result)
+         }, RP && (SP.onprogress = RP), AP ? SP.readAsArrayBuffer(PP) : SP.readAsText(PP), GP
+       },
+ ... (25 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L907-L920` → after: `L1058-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1058-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1058-L1080) · [Before (L907-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L907-L920)

```diff
-           clone() {
-             const Lb = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
+           return vP.b.SetImmediate((() => {
+             PP.onCompleteObservable.notifyObservers(PP)
+           })), PP
+         }
+         return aP(IP, ((PP, RP) => {
+           JP(PP, RP?.responseURL, RP?.getResponseHeader("content-type"))
+         }), RP, AP, fP, lP ? PP => {
+           lP(PP.request, new pP(PP.message, PP.request))
+         } : void 0, wP)
+       },
+       aP = (PP, JP, RP, SP, GP, lP, IP) => {
+         null !== SP && (SP ?? (SP = wP.b.LastCreatedScene?.offlineProvider)), PP = HP.CleanUrl(PP), PP = HP.PreprocessUrl(PP);
+         const gP = HP.BaseUrl + PP;
+         let vP = !1;
+         const yP = {
+             onCompleteObservable: new sP.b,
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L922-L971` → after: `L1082-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1082-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1082-L1083) · [Before (L922-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L922-L971)

```diff
-             return ab.b.Clone((() => new bb(this._texture ? this._texture.url : null, this.N_(), Lb)), this)
-           }
-           serialize() {
-             const Lb = this.name;
-             bb.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
-             const Qb = super.serialize(bb._SerializeInternalTextureUniqueId);
-             if (!Qb) return null;
-             if (bb.SerializeBuffers || bb.ForceSerializeBuffers)
-               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Qb.base64String = this._buffer, Qb.name = Qb.name.replace("data:", "");
-               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
-               const bb = this.mimeType || "image/png";
-               Qb.base64String = `data:${bb};base64,${(0,Xb.i)(this._buffer)}`
-             } else(bb.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Qb.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Tb(this) : kb(this));
-             return Qb.invertY = this._invertY, Qb.samplingMode = this.samplingMode, Qb._creationFlags = this._creationFlags, Qb._useSRGBBuffer = this._useSRGBBuffer, bb._SerializeInternalTextureUniqueId && (Qb.internalTextureUniqueId = this._texture?.uniqueId), Qb.internalTexture … [truncated]
-           }
-           getClassName() {
- ... (34 more removed lines; see GitHub link above)
+             let zP = () => {
+               wP(), yP.onCompleteObservable.notifyObservers(yP), yP.onCompleteObservable.clear(), RP = void 0, PP = null, zP = null, lP = void 0, IP = void 0, JP = void 0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L973-L1004` → after: `L1085-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1085-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1085-L1115) · [Before (L973-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L973-L1004)

```diff
-             return ab.b.Parse((() => {
-               let Vb = !0;
-               if (Lb.noMipmap && (Vb = !1), Lb.mirrorPlane) {
-                 const Yb = bb._CreateMirror(Lb.name, Lb.renderTargetSize, Qb, Vb);
-                 return Yb._waitingRenderList = Lb.renderList, Yb.mirrorPlane = wb.e.FromArray(Lb.mirrorPlane), Sb(Yb), Yb
-               }
-               if (Lb.isRenderTarget && !Lb.base64String) {
-                 let Yb = null;
-                 if (Lb.isCube) {
-                   if (Qb.reflectionProbes)
-                     for (let bb = 0; bb < Qb.reflectionProbes.length; bb++) {
-                       const Yb = Qb.reflectionProbes[bb];
-                       if (Yb.name === Lb.name) return Yb.cubeTexture
-                     }
-                 } else Yb = bb._CreateRenderTargetTexture(Lb.name, Lb.renderTargetSize, Qb, Vb, Lb._creationFlags ?? 0), Yb._waitingRenderList = Lb.renderList;
-                 return Sb(Yb), Yb
- ... (16 more removed lines; see GitHub link above)
+             yP.abort = () => {
+               vP = !0, zP && zP(), sP && sP.readyState !== (XMLHttpRequest.DONE || 4) && sP.abort(), null !== SP && (clearTimeout(SP), SP = null), sP = null
+             };
+             const pP = PP => {
+                 const JP = PP.message || "Unknown error";
+                 lP && sP ? lP(new xP(JP, sP)) : jP.e.Error(JP)
+               },
+               LP = jP => {
+                 if (sP) {
+                   if (sP.open("GET", gP), IP) try {
+                     IP(sP)
+                   } catch (yP) {
+                     return void pP(yP)
+                   }
+                   GP && (sP.responseType = "arraybuffer"), RP && sP.addEventListener("progress", RP), zP && sP.addEventListener("loadend", zP), PP = () => {
+                     if (!vP && sP && sP.readyState === (XMLHttpRequest.DONE || 4)) {
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1006-L1024` → after: `L1117-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1117-L1120) · [Before (L1006-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1006-L1024)

```diff
-                     },
-                     Hb = Lb.base64String,
-                     fb = Hb.startsWith("data:") ? Hb.substring(5) : Hb;
-                   rb = bb.CreateFromBase64String("", fb, Qb, Yb), rb.name = Lb.name
-                 } else {
-                   let fb;
-                   fb = Lb.name && (Lb.name.indexOf("://") > 0 || Lb.name.startsWith("data:")) ? Lb.name : Yb + Lb.name, Lb.url && (Lb.url.startsWith("data:") || bb.UseSerializedUrlIfAny) && (fb = Lb.url);
-                   const mb = {
-                     noMipmap: !Vb,
-                     invertY: Lb.invertY,
-                     samplingMode: Lb.samplingMode,
-                     useSRGBBuffer: Lb._useSRGBBuffer ?? !1,
-                     creationFlags: Lb._creationFlags ?? 0,
-                     onLoad: () => {
-                       Sb(rb)
-                     },
- ... (3 more removed lines; see GitHub link above)
+                       const IP = new xP("Error status: " + sP.status + " " + sP.statusText + " - Unable to load " + gP, sP);
+                       lP && lP(IP)
+                     }
+                   }, sP.addEventListener("readystatechange", PP), sP.send()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1026-L1211` → after: `L1122-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1122-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1122-L1127) · [Before (L1026-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1026-L1211)

```diff
-                 return rb
-               }
-             }), Lb, Qb)
-           }
-           static CreateFromBase64String(Lb, Qb, Yb, Vb, Hb) {
-             let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb.TRILINEAR_SAMPLINGMODE;
-             return new bb("data:" + Qb, Yb, Vb, Hb, Sb, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Lb, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
-           }
-           static LoadFromDataString(Lb, Qb, Yb) {
-             let Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Hb = arguments.length > 4 ? arguments[4] : void 0,
-               Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-               rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bb.TRILINEAR_SAMPLINGMODE,
-               fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-               Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
- ... (170 more removed lines; see GitHub link above)
+               };
+             LP(0)
+           };
+         if (SP && SP.enableSceneOffline && !PP.startsWith("blob:")) {
+           const AP = PP => {
+               PP && PP.status > 400 ? lP && lP(PP) : zP()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L1213-L1228` → after: `L1129-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1129-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/324.js#L1129-L1247) · [Before (L1213-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/324.js#L1213-L1228)

```diff
-             metadata: Hb
-           }, LL, QL), Hb && Object.defineProperty(bb, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Hb
-           })
-         })(), bb.SerializeBuffers = !0, bb.ForceSerializeBuffers = !1, bb.OnTextureLoadErrorObservable = new Hb.c, bb._SerializeInternalTextureUniqueId = !1, bb._CubeTextureParser = (bb, Lb, Qb) => {
-           throw (0, mb.h)("CubeTexture")
-         }, bb._CreateMirror = (bb, Lb, Qb, Yb) => {
-           throw (0, mb.h)("MirrorTexture")
-         }, bb._CreateRenderTargetTexture = (bb, Lb, Qb, Yb, Vb) => {
-           throw (0, mb.h)("RenderTargetTexture")
-         }, bb.NEAREST_SAMPLINGMODE = 1, bb.NEAREST_NEAREST_MIPLINEAR = 8, bb.BILINEAR_SAMPLINGMODE = 2, bb.LINEAR_LINEAR_MIPNEAREST = 11, bb.TRILINEAR_SAMPLINGMODE = 3, bb.LINEAR_LINEAR_MIPLINEAR = 3, bb.NEAREST_NEAREST_MIPNEAREST = 4, bb.NEAREST_LINEAR_MIPNEAREST = 5, bb.NEAREST … [truncated]
-       })(),
-       Nb = !1;
+             fP = () => {
+               SP && SP.loadFile(HP.BaseUrl + PP, (PP => {
+                 !vP && JP && JP(PP), yP.onCompleteObservable.notifyObservers(yP)
+               }), RP ? PP => {
+                 !vP && RP && RP(PP)
+               } : void 0, AP, GP)
+             };
+           SP.open(fP, AP)
+         } else zP();
+         return yP
+       },
+       YP = PP => {
+         const {
+           match: JP,
+           type: RP
+         } = mP(PP);
+ ... (103 more added lines; see GitHub link above)
```
