# Changed — Bundle Modifications Report (Part 026 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `26 / 90` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (521 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 386. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8296-L8297` → after: `L5060-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5060-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5060-L5070) · [Before (L8296-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8296-L8297)

```diff
-       _clearReadynessChecksData() {
-         this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
+       setVerticesData(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = arguments.length > 3 ? arguments[3] : void 0;
+         if (this._geometry) this._geometry.setVerticesData(UU, uU, FU, tU);
+         else {
+           const tU = new cU.e;
+           tU.set(uU, UU);
+           const aU = this.vY();
+           new zU.b(zU.b.RandomId(), aU, tU, FU, this)
+         }
+         return this
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8299-L8306` → after: `L5072-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5072-L5073) · [Before (L8299-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8299-L8306)

```diff
-       _checkIsReady() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = DU.d.Now;
-         else if (this.onReadyTimeoutDuration > 0 && DU.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
-         if (this.isReady(UU)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
-         this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
-           this.incrementRenderId(), this._checkIsReady(UU)
-         }), 100)
+       removeVerticesData(UU) {
+         this._geometry && this._geometry.removeVerticesData(UU)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8308-L8309` → after: `L5075-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5075-L5078) · [Before (L8308-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8308-L8309)

```diff
-       get animatables() {
-         return this._activeAnimatables
+       markVerticesDataAsUpdatable(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const FU = this.getVertexBuffer(UU);
+         FU && FU.isUpdatable() !== uU && this.setVerticesData(UU, this.getVerticesData(UU), uU)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8311-L8312` → after: `L5080-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5080-L5083) · [Before (L8311-L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8311-L8312)

```diff
-       resetLastAnimationTimeFrame() {
-         this._animationTimeLast = DU.d.Now
+       setVerticesBuffer(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         return this._geometry || (this._geometry = zU.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(UU, FU, uU), this
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8314-L8315` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5085-L5086) · [Before (L8314-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8314-L8315)

```diff
-       getViewMatrix() {
-         return this._viewMatrix
+       updateVerticesData(UU, uU, FU, tU) {
+         return this._geometry ? (tU ? (this.makeGeometryUnique(), this.updateVerticesData(UU, uU, FU, !1)) : this._geometry.updateVerticesData(UU, uU, FU), this) : this
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8317-L8318` → after: `L5088-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5088-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5088-L5110) · [Before (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8317-L8318)

```diff
-       getProjectionMatrix() {
-         return this._projectionMatrix
+       updateMeshPositions(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const FU = this.getVerticesData(yU.n.PositionKind);
+         if (!FU) return this;
+         if (UU(FU), this.updateVerticesData(yU.n.PositionKind, FU, !1, !1), uU) {
+           const UU = this.WpU(),
+             uU = this.getVerticesData(yU.n.NormalKind);
+           if (!uU) return this;
+           cU.e.ComputeNormals(FU, UU, uU), this.updateVerticesData(yU.n.NormalKind, uU, !1, !1)
+         }
+         return this
+       }
+       makeGeometryUnique() {
+         if (!this._geometry) return this;
+         if (1 === this._geometry.meshes.length) return this;
+         const UU = this._geometry,
+ ... (7 more added lines; see GitHub link above)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8320-L8321` → after: `L5112-L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5112-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5112-L5123) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8320-L8321)

```diff
-       getInverseProjectionMatrix() {
-         return this._inverseProjectionMatrix
+       setIndices(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._geometry) this._geometry.setIndices(UU, uU, FU, tU);
+         else {
+           const tU = new cU.e;
+           tU.indices = UU;
+           const aU = this.vY();
+           new zU.b(zU.b.RandomId(), aU, tU, FU, this, uU)
+         }
+         return this
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8323-L8324` → after: `L5125-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5125-L5127) · [Before (L8323-L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8323-L8324)

```diff
-       getTransformMatrix() {
-         return this._transformMatrix
+       updateIndices(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         return this._geometry ? (this._geometry.updateIndices(UU, uU, FU), this) : this
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8326-L8327` → after: `L5129-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5129-L5130) · [Before (L8326-L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8326-L8327)

```diff
-       setTransformMatrix(UU, oU, yU, qU) {
-         this._multiviewSceneUboIsActive = !!(yU && qU && this._multiviewSceneUbo), this._viewUpdateFlag === UU.updateFlag && this._projectionUpdateFlag === oU.updateFlag || (this._viewUpdateFlag = UU.updateFlag, this._projectionUpdateFlag = oU.updateFlag, this._viewMatrix = UU, t … [truncated]
+       toLeftHanded() {
+         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8329-L8330` → after: `L5132-L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5132-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5132-L5151) · [Before (L8329-L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8329-L8330)

```diff
-       getSceneUniformBuffer() {
-         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
+       _bind(UU, uU, FU) {
+         let tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         if (!this._geometry) return this;
+         const aU = this.vY().uL();
+         let gU;
+         if (this._unIndexed)
+           if (this._getRenderingFillMode(FU) === ZU.c.WireFrameFillMode) gU = UU._getLinesIndexBuffer(this.WpU(), aU);
+           else gU = null;
+         else switch (this._getRenderingFillMode(FU)) {
+           case ZU.c.PointFillMode:
+             gU = null;
+             break;
+           case ZU.c.WireFrameFillMode:
+             gU = UU._getLinesIndexBuffer(this.WpU(), aU);
+             break;
+           default:
+ ... (4 more added lines; see GitHub link above)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8332-L8335` → after: `L5153-L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5153-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5153-L5171) · [Before (L8332-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8332-L8335)

```diff
-       createSceneUniformBuffer(UU, oU) {
-         const yU = "boolean" === typeof oU ? oU : oU?.trackUBOsInFrame,
-           qU = new hU.c(this._engine, void 0, !1, UU ?? "kC", void 0, yU);
-         return qU.addUniform("viewProjection", 16), qU.addUniform("view", 16), qU.addUniform("projection", 16), qU.addUniform("vEyePosition", 4), qU.addUniform("inverseProjection", 16), qU
+       _bindDirect(UU, uU) {
+         let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (!this._geometry) return this;
+         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(UU), FU && this._userInstancedBuffersStorage && !this.hasThinInstances) {
+           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
+             const UU = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
+             for (const uU in UU) this._userInstancedBuffersStorage.vertexBuffers[uU] = UU[uU]
+           }
+           this._geometry._bind(UU, uU, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
+         } else this._geometry._bind(UU, uU);
+         return this
+       }
+       _draw(UU, uU, FU) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
+         const tU = this.vY().uL(),
+ ... (3 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8337-L8338` → after: `L5173-L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5173-L5174) · [Before (L8337-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8337-L8338)

```diff
-       setSceneUniformBuffer(UU) {
-         this._sceneUbo = UU, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
+       registerBeforeRender(UU) {
+         return this.onBeforeRenderObservable.add(UU), this
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8340-L8341` → after: `L5176-L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5176-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5176-L5177) · [Before (L8340-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8340-L8341)

```diff
-       get floatingOriginMode() {
-         return void 0 !== this._floatingOriginScene
+       unregisterBeforeRender(UU) {
+         return this.onBeforeRenderObservable.removeCallback(UU), this
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8343-L8344` → after: `L5179-L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5179-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5179-L5180) · [Before (L8343-L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8343-L8344)

```diff
-       get floatingOriginOffset() {
-         return this.floatingOriginMode ? this._eyePosition : nU.q.ZeroReadOnly
+       registerAfterRender(UU) {
+         return this.onAfterRenderObservable.add(UU), this
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8346-L8347` → after: `L5182-L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5182-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5182-L5183) · [Before (L8346-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8346-L8347)

```diff
-       getUniqueId() {
-         return XU.UniqueId
+       unregisterAfterRender(UU) {
+         return this.onAfterRenderObservable.removeCallback(UU), this
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8349` → after: `L5185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5185) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8349)

```diff
-       vVU(UU) {
+       _getInstancesRenderList(UU) {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8351-L8355` → after: `L5187-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5187-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5187-L5240) · [Before (L8351-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8351-L8355)

```diff
-         if (!this._blockEntityCollection && (this.meshes.push(UU), UU._resyncLightSources(), UU.parent || UU._addToSceneRootNodes(), RU.b.SetImmediate((() => {
-             this.onNewMeshAddedObservable.notifyObservers(UU)
-           })), oU)) {
-           const oU = UU.getChildMeshes();
-           for (const UU of oU) this.vVU(UU)
+         const FU = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         if (this._instanceDataStorage.isFrozen) {
+           if (uU) return FU.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[UU] = !1, FU.batchCacheReplacementModeInFrozenMode.renderSelf[UU] = !0, FU.batchCacheReplacementModeInFrozenMode;
+           if (FU.previousBatch) return FU.previousBatch
+         }
+         const tU = this.vY(),
+           aU = tU._isInIntermediateRendering(),
+           gU = aU ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
+           pU = FU.batchCache;
+         if (pU.mustReturn = !1, pU.renderSelf[UU] = uU || !gU && this.isEnabled() && this.isVisible, pU.visibleInstances[UU] = null, FU.visibleInstances && !uU) {
+           const uU = FU.visibleInstances,
+             gU = tU.getRenderId(),
+             nU = aU ? uU.intermediateDefaultRenderId : uU.defaultRenderId;
+           pU.visibleInstances[UU] = uU[gU], !pU.visibleInstances[UU] && nU && (pU.visibleInstances[UU] = uU[nU])
+         }
+         return pU.hardwareInstancedRendering[UU] = !uU && this._instanceDataStorage.hardwareInstancedRendering && null !== pU.visibleInstances[UU] && void 0 !== pU.visibleInstances[UU], FU.previousBatch = pU, pU
+ ... (38 more added lines; see GitHub link above)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8357-L8363` → after: `L5242-L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5242-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5242-L5292) · [Before (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8357-L8363)

```diff
-       }
-       B3(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const yU = this.meshes.indexOf(UU);
-         if (-1 !== yU && (this.meshes.splice(yU, 1), UU.parent || UU._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(UU), this.onMeshRemovedObservable.notifyObservers(UU), oU) {
-           const oU = UU.getChildMeshes();
-           for (const UU of oU) this.B3(UU)
+         if (eU) {
+           let UU;
+           if (AU && AU.dispose(), oU && oU.dispose(), AU = new yU.d(tU, NU.instancesData, !0, 16, !1, !0), NU.instancesBuffer = AU, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+               data: {},
+               vertexBuffers: {},
+               strides: {},
+               sizes: {},
+               vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
+             }), this._instanceDataStorage.useMonoDataStorageRenderPass) UU = this._userInstancedBuffersStorage.vertexBuffers;
+           else {
+             this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
+             const uU = this._instanceDataStorage.engine.currentRenderPassId;
+             UU = this._userInstancedBuffersStorage.renderPasses[uU], UU || (this._userInstancedBuffersStorage.renderPasses[uU] = UU = {})
+           }
+           UU.world0 = AU.createVertexBuffer("world0", 0, 4), UU.world1 = AU.createVertexBuffer("world1", 4, 4), UU.world2 = AU.createVertexBuffer("world2", 8, 4), UU.world3 = AU.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (oU = new yU.d(tU, NU.i … [truncated]
+         } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (AU.updateDirectly(NU.instancesData, 0, KU), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate  … [truncated]
+ ... (35 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8365` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5294) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8365)

```diff
-         return yU
+         return this
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8367-L8368` → after: `L5296-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5296-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5296-L5298) · [Before (L8367-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8367-L8368)

```diff
-       addTransformNode(UU) {
-         this._blockEntityCollection || UU.iW() === this && -1 !== UU._indexInSceneTransformNodesArray || (UU._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(UU), UU.parent || UU._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       _disposeInstanceDataStorageRenderPass(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         UU?.instancesBuffer && (uU && UU.instancesBuffer.dispose(), UU.instancesBuffer = null), UU?.instancesPreviousBuffer && (uU && UU.instancesPreviousBuffer.dispose(), UU.instancesPreviousBuffer = null)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8370-L8375` → after: `L5300-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5300-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5300-L5309) · [Before (L8370-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8370-L8375)

```diff
-       removeTransformNode(UU) {
-         const oU = UU._indexInSceneTransformNodesArray;
-         if (-1 !== oU) {
-           if (oU !== this.transformNodes.length - 1) {
-             const UU = this.transformNodes[this.transformNodes.length - 1];
-             this.transformNodes[oU] = UU, UU._indexInSceneTransformNodesArray = oU
+       _rebuild() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const uU in this._instanceDataStorage.renderPasses) {
+           const FU = this._instanceDataStorage.renderPasses[uU];
+           this._disposeInstanceDataStorageRenderPass(FU, UU)
+         }
+         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, UU), this._userInstancedBuffersStorage) {
+           for (const uU in this._userInstancedBuffersStorage.vertexBuffers) {
+             const FU = this._userInstancedBuffersStorage.vertexBuffers[uU];
+             FU && (UU && FU.dispose(), this._userInstancedBuffersStorage.vertexBuffers[uU] = null)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8377` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5311) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8377)

```diff
-           UU._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), UU.parent || UU._removeFromSceneRootNodes()
+           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8379-L8383` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5313) · [Before (L8379-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8379-L8383)

```diff
-         return this.onTransformNodeRemovedObservable.notifyObservers(UU), oU
-       }
-       removeSkeleton(UU) {
-         const oU = this.skeletons.indexOf(UU);
-         return -1 !== oU && (this.skeletons.splice(oU, 1), this.onSkeletonRemovedObservable.notifyObservers(UU), this._executeActiveContainerCleanup(this._activeSkeletons)), oU
+         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(UU)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8385-L8393` → after: `L5315-L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5315-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5315-L5321) · [Before (L8385-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8385-L8393)

```diff
-       removeMorphTargetManager(UU) {
-         const oU = this.morphTargetManagers.indexOf(UU);
-         return -1 !== oU && this.morphTargetManagers.splice(oU, 1), oU
-       }
-       removeLight(UU) {
-         const oU = this.lights.indexOf(UU);
-         if (-1 !== oU) {
-           for (const oU of this.meshes) oU._removeLightSource(UU, !1);
-           this.lights.splice(oU, 1), this.sortLightsByPriority(), UU.parent || UU._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(UU)
+       _releaseRenderPassId(UU) {
+         const uU = this._instanceDataStorage.renderPasses[UU];
+         if (uU && (this._disposeInstanceDataStorageRenderPass(uU, !0), delete this._instanceDataStorage.renderPasses[UU]), this._userInstancedBuffersStorage?.renderPasses) {
+           const uU = this._userInstancedBuffersStorage.renderPasses[UU];
+           if (uU)
+             for (const UU in uU) uU[UU]?.dispose();
+           delete this._userInstancedBuffersStorage.renderPasses[UU]
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8395` → after: `L5323-L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5323-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5323-L5324) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8395)

```diff
-         return oU
+         const FU = this._userInstancedBuffersStorage?.interleavedBuffers;
+         FU?.[UU] && (FU[UU].buffer.dispose(), delete FU[UU])
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8397-L8400` → after: `L5326-L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5326-L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5326-L5329) · [Before (L8397-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8397-L8400)

```diff
-       removeCamera(UU) {
-         const oU = this.cameras.indexOf(UU);
-         if (-1 !== oU && (this.cameras.splice(oU, 1), UU.parent || UU._removeFromSceneRootNodes()), this.activeCameras) {
-           const oU = this.activeCameras.indexOf(UU); - 1 !== oU && this.activeCameras.splice(oU, 1)
+       _freeze() {
+         if (this.LJ) {
+           for (let UU = 0; UU < this.LJ.length; UU++) this._getInstancesRenderList(UU);
+           this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8408-L8415` → after: `L5332-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5332-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5332-L5337) · [Before (L8408-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8408-L8415)

```diff
-       removeAnimation(UU) {
-         const oU = this.animations.indexOf(UU);
-         return -1 !== oU && this.animations.splice(oU, 1), oU
-       }
-       stopAnimation(UU, oU, yU) {}
-       removeAnimationGroup(UU) {
-         const oU = this.animationGroups.indexOf(UU);
-         return -1 !== oU && this.animationGroups.splice(oU, 1), this.onAnimationGroupRemovedObservable.notifyObservers(UU), oU
+       _unFreeze() {
+         this._instanceDataStorage.isFrozen = !1;
+         for (const UU in this._instanceDataStorage.renderPasses) {
+           this._instanceDataStorage.renderPasses[UU].previousBatch = null
+         }
+         this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8417-L8419` → after: `L5339-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5339-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5339-L5421) · [Before (L8417-L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8417-L8419)

```diff
-       removeMultiMaterial(UU) {
-         const oU = this.multiMaterials.indexOf(UU);
-         return -1 !== oU && this.multiMaterials.splice(oU, 1), this.onMultiMaterialRemovedObservable.notifyObservers(UU), oU
+       renderWithRenderPassId(UU, uU, FU, tU) {
+         let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         const gU = this._scene.uL(),
+           pU = gU.currentRenderPassId;
+         if (void 0 !== UU && (gU.currentRenderPassId = UU), tU)(!aU || aU && tU.isInFrustum(this._scene._frustumPlanes)) && this.render(tU, !!uU, FU);
+         else
+           for (let nU = 0; nU < this.LJ.length; nU++) {
+             const UU = this.LJ[nU];
+             (!aU || aU && UU.isInFrustum(this._scene._frustumPlanes)) && this.render(UU, !!uU, FU)
+           }
+         return void 0 !== UU && (gU.currentRenderPassId = pU), this
+       }
+       directRender() {
+         if (!this.LJ) return this;
+         for (const UU of this.LJ) this.render(UU, !1);
+         return this
+ ... (67 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8421-L8426` → after: `L5423-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5423-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5423-L5475) · [Before (L8421-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8421-L8426)

```diff
-       removeMaterial(UU) {
-         const oU = UU._indexInSceneMaterialArray;
-         if (-1 !== oU && oU < this.materials.length) {
-           if (oU !== this.materials.length - 1) {
-             const UU = this.materials[this.materials.length - 1];
-             this.materials[oU] = UU, UU._indexInSceneMaterialArray = oU
+       _renderRunFollower(UU, uU) {
+         const FU = this._scene,
+           tU = FU._engine;
+         if (tU.isWebGPU || UU._mesh !== this || 0 !== this.instances.length || this.render !== YU.prototype.render) return !1;
+         const aU = UU.pL();
+         if (!aU || aU !== FU._cachedMaterial || void 0 === aU._canBindRunFollower) return !1;
+         const gU = UU._drawWrapper,
+           pU = gU?.effect;
+         if (!pU || pU !== FU._cachedEffect || this.visibility !== FU._cachedVisibility || gU._forceRebindOnNextCall) return !1;
+         const nU = this.hasThinInstances;
+         if (!nU && this._userInstancedBuffersStorage) return !1;
+         if (!gU._wasPreviouslyReady || gU._wasPreviouslyUsingInstances !== nU) return !1;
+         const NU = this._internalMeshDataInfo;
+         if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || FU._isInIntermediateRendering() || 0 !== FU._beforeRenderingMeshStage.length || 0 !== FU._afterRenderingMeshStage.length || NU._onBeforeRenderObservable?.hasObservers() || NU._on … [truncated]
+         const dU = this.occlusionType;
+         if (void 0 !== dU && dU !== JU.d.OCCLUSION_TYPE_NONE || !aU._canBindRunFollower(FU, tU, this, UU, pU)) return !1;
+ ... (37 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8430-L8434` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5478) · [Before (L8430-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8430-L8434)

```diff
-         return this.onMaterialRemovedObservable.notifyObservers(UU), oU
-       }
-       removeActionManager(UU) {
-         const oU = this.actionManagers.indexOf(UU);
-         return -1 !== oU && this.actionManagers.splice(oU, 1), oU
+         this.setVerticesData(yU.n.MatricesWeightsKind, UU)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8436-L8462` → after: `L5480-L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5480-L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5480-L5490) · [Before (L8436-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8436-L8462)

```diff
-       removeTexture(UU) {
-         const oU = this.textures.indexOf(UU);
-         return -1 !== oU && this.textures.splice(oU, 1), this.onTextureRemovedObservable.notifyObservers(UU), oU
-       }
-       removeFrameGraph(UU) {
-         const oU = this.frameGraphs.indexOf(UU);
-         return -1 !== oU && this.frameGraphs.splice(oU, 1), this.onFrameGraphRemovedObservable.notifyObservers(UU), oU
-       }
-       removeObjectRenderer(UU) {
-         const oU = this.objectRenderers.indexOf(UU);
-         return -1 !== oU && this.objectRenderers.splice(oU, 1), this.onObjectRendererRemovedObservable.notifyObservers(UU), oU
-       }
-       removePostProcess(UU) {
-         const oU = this.postProcesses.indexOf(UU);
-         return -1 !== oU && this.postProcesses.splice(oU, 1), this.onPostProcessRemovedObservable.notifyObservers(UU), oU
-       }
- ... (11 more removed lines; see GitHub link above)
+       _normalizeSkinWeightsAndExtra() {
+         const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
+           uU = this.getVerticesData(yU.n.MatricesWeightsKind),
+           FU = uU.length;
+         for (let tU = 0; tU < FU; tU += 4) {
+           let FU = uU[tU] + uU[tU + 1] + uU[tU + 2] + uU[tU + 3];
+           if (FU += UU[tU] + UU[tU + 1] + UU[tU + 2] + UU[tU + 3], 0 === FU) uU[tU] = 1;
+           else {
+             const aU = 1 / FU;
+             uU[tU] *= aU, uU[tU + 1] *= aU, uU[tU + 2] *= aU, uU[tU + 3] *= aU, UU[tU] *= aU, UU[tU + 1] *= aU, UU[tU + 2] *= aU, UU[tU + 3] *= aU
+           }
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8465-L8511` → after: `L5494-L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5494-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5494-L5539) · [Before (L8465-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8465-L8511)

```diff
-       sortLightsByPriority() {
-         this.requireLightSorting && this.lights.sort(WU.d.CompareLightsPriority)
-       }
-       addCamera(UU) {
-         this._blockEntityCollection || (this.cameras.push(UU), RU.b.SetImmediate((() => {
-           this.onNewCameraAddedObservable.notifyObservers(UU)
-         })), UU.parent || UU._addToSceneRootNodes())
-       }
-       addSkeleton(UU) {
-         this._blockEntityCollection || (this.skeletons.push(UU), RU.b.SetImmediate((() => {
-           this.onNewSkeletonAddedObservable.notifyObservers(UU)
-         })))
-       }
-       addParticleSystem(UU) {
-         this._blockEntityCollection || (this.TY.push(UU), RU.b.SetImmediate((() => {
-           this.onNewParticleSystemAddedObservable.notifyObservers(UU)
- ... (31 more removed lines; see GitHub link above)
+       validateSkinning() {
+         const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
+           uU = this.getVerticesData(yU.n.MatricesWeightsKind);
+         if (null === uU || null == this.skeleton) return {
+           skinned: !1,
+           valid: !0,
+           bo: "not skinned"
+         };
+         const FU = uU.length;
+         let tU = 0,
+           aU = 0,
+           gU = 0,
+           pU = 0;
+         const nU = null === UU ? 4 : 8,
+           NU = [];
+         for (let KU = 0; KU <= nU; KU++) NU[KU] = 0;
+ ... (30 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8513-L8516` → after: `L5541-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5541-L5543) · [Before (L8513-L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8513-L8516)

```diff
-       addFrameGraph(UU) {
-         this.frameGraphs.push(UU), RU.b.SetImmediate((() => {
-           this.onNewFrameGraphAddedObservable.notifyObservers(UU)
-         }))
+       _checkDelayState() {
+         const UU = this.vY();
+         return this._geometry ? this._geometry.load(UU) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(UU)), this
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8518-L8521` → after: `L5545-L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5545-L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5545-L5557) · [Before (L8518-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8518-L8521)

```diff
-       addObjectRenderer(UU) {
-         this.objectRenderers.push(UU), RU.b.SetImmediate((() => {
-           this.onNewObjectRendererAddedObservable.notifyObservers(UU)
-         }))
+       _queueLoad(UU) {
+         UU.addPendingData(this);
+         const uU = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
+         return (async () => {
+           try {
+             const FU = await UU._loadDelayedFileAsync(this.delayLoadingFile, uU, !0);
+             FU instanceof ArrayBuffer ? this._delayLoadingFunction(FU, this) : this._delayLoadingFunction(JSON.parse(FU), this);
+             for (const UU of this.instances) UU.refreshBoundingInfo(), UU._syncSubMeshes();
+             this.delayLoadState = 1, UU.removePendingData(this)
+           } catch (FU) {
+             UU.removePendingData(this), UU.uZ || kU.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${FU}`)
+           }
+         })(), this
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8523-L8526` → after: `L5559-L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5559-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5559-L5560) · [Before (L8523-L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8523-L8526)

```diff
-       addPostProcess(UU) {
-         this._blockEntityCollection || (this.postProcesses.push(UU), RU.b.SetImmediate((() => {
-           this.onNewPostProcessAddedObservable.notifyObservers(UU)
-         })))
+       isInFrustum(UU) {
+         return 2 !== this.delayLoadState && (!!super.isInFrustum(UU) && (this._checkDelayState(), !0))
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8528-L8531` → after: `L5562-L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5562-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5562-L5592) · [Before (L8528-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8528-L8531)

```diff
-       addEffectLayer(UU) {
-         this._blockEntityCollection || (this.effectLayers.push(UU), RU.b.SetImmediate((() => {
-           this.onNewEffectLayerAddedObservable.notifyObservers(UU)
-         })))
+       setMaterialById(UU) {
+         const uU = this.vY().materials;
+         let FU;
+         for (FU = uU.length - 1; FU > -1; FU--)
+           if (uU[FU].id === UU) return this.material = uU[FU], this;
+         const tU = this.vY().multiMaterials;
+         for (FU = tU.length - 1; FU > -1; FU--)
+           if (tU[FU].id === UU) return this.material = tU[FU], this;
+         return this
+       }
+       getAnimatables() {
+         const UU = [];
+         return this.material && UU.push(this.material), this.skeleton && UU.push(this.skeleton), UU
+       }
+       bakeTransformIntoVertices(UU) {
+         if (!this.isVerticesDataPresent(yU.n.PositionKind)) return this;
+ ... (15 more added lines; see GitHub link above)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8533-L8535` → after: `L5594-L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5594-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5594-L5596) · [Before (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8533-L8535)

```diff
-       switchActiveCamera(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = UU, oU && UU.attachControl())
+       bakeCurrentTransformIntoVertices() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(UU), this
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8537-L8539` → after: `L5598-L5599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5598-L5599) · [Before (L8537-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8537-L8539)

```diff
-       setActiveCameraById(UU) {
-         const oU = this.getCameraById(UU);
-         return oU ? (this.activeCamera = oU, oU) : null
+       get _positions() {
+         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8541-L8543` → after: `L5601-L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5601-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5601-L5602) · [Before (L8541-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8541-L8543)

```diff
-       setActiveCameraByName(UU) {
-         const oU = this.getCameraByName(UU);
-         return oU ? (this.activeCamera = oU, oU) : null
+       _resetPointsArrayCache() {
+         return this._geometry && this._geometry._resetPointsArrayCache(), this
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8545-L8548` → after: `L5604-L5605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5604-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5604-L5605) · [Before (L8545-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8545-L8548)

```diff
-       getAnimationGroupByName(UU) {
-         for (let oU = 0; oU < this.animationGroups.length; oU++)
-           if (this.animationGroups[oU].name === UU) return this.animationGroups[oU];
-         return null
+       _generatePointsArray() {
+         return !!this._geometry && this._geometry._generatePointsArray()
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8550-L8553` → after: `L5607-L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5607-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5607-L5614) · [Before (L8550-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8550-L8553)

```diff
-       _getMaterial(UU, oU) {
-         for (let yU = 0; yU < this.materials.length; yU++) {
-           const UU = this.materials[yU];
-           if (oU(UU)) return UU
+       clone() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FU = arguments.length > 2 ? arguments[2] : void 0,
+           tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         if (uU && void 0 === uU._addToSceneRootNodes) {
+           const FU = uU;
+           return wU.source = this, wU.doNotCloneChildren = FU.doNotCloneChildren, wU.clonePhysicsImpostor = FU.clonePhysicsImpostor, wU.cloneThinInstances = FU.cloneThinInstances, new YU(UU, this.vY(), wU)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8555-L8576` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5616) · [Before (L8555-L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8555-L8576)

```diff
-         if (UU)
-           for (let yU = 0; yU < this.multiMaterials.length; yU++) {
-             const UU = this.multiMaterials[yU];
-             if (oU(UU)) return UU
-           }
-         return null
-       }
-       getMaterialByUniqueID(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.getMaterialByUniqueId(UU, oU)
-       }
-       getMaterialByUniqueId(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this._getMaterial(oU, (oU => oU.uniqueId === UU))
-       }
-       getMaterialById(UU) {
- ... (6 more removed lines; see GitHub link above)
+         return new YU(UU, this.vY(), uU, this, FU, tU)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8578` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5618) · [Before (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8578)

```diff
-       getLastMaterialById(UU) {
+       dispose(UU) {
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8580-L8595` → after: `L5620-L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5620-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5620-L5686) · [Before (L8580-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8580-L8595)

```diff
-         for (let yU = this.materials.length - 1; yU >= 0; yU--)
-           if (this.materials[yU].id === UU) return this.materials[yU];
-         if (oU)
-           for (let yU = this.multiMaterials.length - 1; yU >= 0; yU--)
-             if (this.multiMaterials[yU].id === UU) return this.multiMaterials[yU];
-         return null
-       }
-       getTextureByUniqueId(UU) {
-         for (let oU = 0; oU < this.textures.length; oU++)
-           if (this.textures[oU].uniqueId === UU) return this.textures[oU];
-         return null
-       }
-       getTextureByName(UU) {
-         for (let oU = 0; oU < this.textures.length; oU++)
-           if (this.textures[oU].name === UU) return this.textures[oU];
-         return null
+         this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
+         const FU = this._internalMeshDataInfo;
+         if (FU._onBeforeDrawObservable && FU._onBeforeDrawObservable.clear(), FU._onBeforeBindObservable && FU._onBeforeBindObservable.clear(), FU._onBeforeRenderObservable && FU._onBeforeRenderObservable.clear(), FU._onAfterRenderObservable && FU._onAfterRenderObservable.clear() … [truncated]
+           if (FU.meshMap)
+             for (const UU in FU.meshMap) {
+               const uU = FU.meshMap[UU];
+               uU && (uU._internalMeshDataInfo._source = null, FU.meshMap[UU] = void 0)
+             }
+           FU._source && FU._source._internalMeshDataInfo.meshMap && (FU._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
+         } else {
+           const UU = this.vY().meshes;
+           for (const uU of UU) {
+             const UU = uU;
+             UU._internalMeshDataInfo && UU._internalMeshDataInfo._source && UU._internalMeshDataInfo._source === this && (UU._internalMeshDataInfo._source = null)
+           }
+         }
+ ... (51 more added lines; see GitHub link above)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8597-L8600` → after: `L5688-L5733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5688-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5688-L5733) · [Before (L8597-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8597-L8600)

```diff
-       getCameraById(UU) {
-         for (let oU = 0; oU < this.cameras.length; oU++)
-           if (this.cameras[oU].id === UU) return this.cameras[oU];
-         return null
+       _convertToUnIndexedMesh() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const uU = this.getVerticesDataKinds().filter((UU => !this.getVertexBuffer(UU)?.getIsInstanced())),
+           FU = this.WpU(!1, !0),
+           tU = {},
+           aU = (UU, uU) => {
+             const tU = new Float32Array(FU.length * uU);
+             let aU = 0;
+             for (let gU = 0; gU < FU.length; gU++)
+               for (let pU = 0; pU < uU; pU++) tU[aU++] = UU[FU[gU] * uU + pU];
+             return tU
+           },
+           gU = this.nD(),
+           pU = this.geometry ? this.LJ.slice(0) : [];
+         for (const nU of uU) tU[nU] = this.getVerticesData(nU);
+         for (const nU of uU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8602-L8605` → after: `L5735-L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5735-L5736) · [Before (L8602-L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8602-L8605)

```diff
-       getCameraByUniqueId(UU) {
-         for (let oU = 0; oU < this.cameras.length; oU++)
-           if (this.cameras[oU].uniqueId === UU) return this.cameras[oU];
-         return null
+       convertToFlatShadedMesh() {
+         return this._convertToUnIndexedMesh(!0)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8607-L8610` → after: `L5738-L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5738-L5739) · [Before (L8607-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8607-L8610)

```diff
-       getCameraByName(UU) {
-         for (let oU = 0; oU < this.cameras.length; oU++)
-           if (this.cameras[oU].name === UU) return this.cameras[oU];
-         return null
+       convertToUnIndexedMesh() {
+         return this._convertToUnIndexedMesh()
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8612-L8616` → after: `L5741-L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5741-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5741-L5747) · [Before (L8612-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8612-L8616)

```diff
-       getBoneById(UU) {
-         for (let oU = 0; oU < this.skeletons.length; oU++) {
-           const yU = this.skeletons[oU];
-           for (let oU = 0; oU < yU.bones.length; oU++)
-             if (yU.bones[oU].id === UU) return yU.bones[oU]
+       flipFaces() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const uU = cU.e.ExtractFromMesh(this);
+         let FU;
+         if (UU && this.isVerticesDataPresent(yU.n.NormalKind) && uU.normals) {
+           for (FU = 0; FU < uU.normals.length; FU++) uU.normals[FU] *= -1;
+           this.setVerticesData(yU.n.NormalKind, uU.normals, this.isVertexBufferUpdatable(yU.n.NormalKind))
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8618` → after: `L5749-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5749-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5749-L5754) · [Before (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8618)

```diff
-         return null
+         if (uU.indices) {
+           let UU;
+           for (FU = 0; FU < uU.indices.length; FU += 3) UU = uU.indices[FU + 1], uU.indices[FU + 1] = uU.indices[FU + 2], uU.indices[FU + 2] = UU;
+           this.setIndices(uU.indices, null, this.isVertexBufferUpdatable(yU.n.PositionKind), !0)
+         }
+         return this
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8620-L8624` → after: `L5756-L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5756-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5756-L5851) · [Before (L8620-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8620-L8624)

```diff
-       getBoneByName(UU) {
-         for (let oU = 0; oU < this.skeletons.length; oU++) {
-           const yU = this.skeletons[oU];
-           for (let oU = 0; oU < yU.bones.length; oU++)
-             if (yU.bones[oU].name === UU) return yU.bones[oU]
+       increaseVertices() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         const uU = cU.e.ExtractFromMesh(this),
+           FU = uU.indices && !Array.isArray(uU.indices) && Array.from ? Array.from(uU.indices) : uU.indices,
+           tU = uU.positions && !Array.isArray(uU.positions) && Array.from ? Array.from(uU.positions) : uU.positions,
+           aU = uU.uvs && !Array.isArray(uU.uvs) && Array.from ? Array.from(uU.uvs) : uU.uvs,
+           gU = uU.normals && !Array.isArray(uU.normals) && Array.from ? Array.from(uU.normals) : uU.normals;
+         if (FU && tU) {
+           uU.indices = FU, uU.positions = tU, aU && (uU.uvs = aU), gU && (uU.normals = gU);
+           const pU = UU + 1,
+             nU = [];
+           for (let UU = 0; UU < pU + 1; UU++) nU[UU] = [];
+           let NU, dU;
+           const AU = new PU.p(0, 0, 0),
+             oU = new PU.p(0, 0, 0),
+             WU = new PU.n(0, 0),
+ ... (80 more added lines; see GitHub link above)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8628-L8631` → after: `L5854-L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5854-L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5854-L5855) · [Before (L8628-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8628-L8631)

```diff
-       getLightByName(UU) {
-         for (let oU = 0; oU < this.lights.length; oU++)
-           if (this.lights[oU].name === UU) return this.lights[oU];
-         return null
+       static _instancedMeshFactory(UU, uU) {
+         throw (0, MU.i)("InstancedMesh")
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8633-L8636` → after: `L5857-L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5857-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5857-L5858) · [Before (L8633-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8633-L8636)

```diff
-       getLightById(UU) {
-         for (let oU = 0; oU < this.lights.length; oU++)
-           if (this.lights[oU].id === UU) return this.lights[oU];
-         return null
+       static _PhysicsImpostorParser(UU, uU, FU) {
+         throw (0, MU.i)("PhysicsImpostor")
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8638-L8641` → after: `L5860-L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5860-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5860-L5862) · [Before (L8638-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8638-L8641)

```diff
-       getLightByUniqueId(UU) {
-         for (let oU = 0; oU < this.lights.length; oU++)
-           if (this.lights[oU].uniqueId === UU) return this.lights[oU];
-         return null
+       createInstance(UU) {
+         const uU = YU._instancedMeshFactory(UU, this);
+         return uU.parent = this.parent, uU
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8643-L8646` → after: `L5864-L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5864-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5864-L5868) · [Before (L8643-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8643-L8646)

```diff
-       getParticleSystemById(UU) {
-         for (let oU = 0; oU < this.TY.length; oU++)
-           if (this.TY[oU].id === UU) return this.TY[oU];
-         return null
+       synchronizeInstances() {
+         for (let UU = 0; UU < this.instances.length; UU++) {
+           this.instances[UU]._syncSubMeshes()
+         }
+         return this
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8648-L8651` → after: `L5870-L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5870-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5870-L5891) · [Before (L8648-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8648-L8651)

```diff
-       getGeometryById(UU) {
-         for (let oU = 0; oU < this.geometries.length; oU++)
-           if (this.geometries[oU].id === UU) return this.geometries[oU];
-         return null
+       optimizeIndices(UU) {
+         const uU = this.WpU(),
+           FU = this.getVerticesData(yU.n.PositionKind);
+         if (!FU || !uU) return this;
+         const tU = [];
+         for (let gU = 0; gU < FU.length; gU += 3) tU.push(PU.p.FromArray(FU, gU));
+         const aU = [];
+         return qU.d.SyncAsyncForLoop(tU.length, 40, (UU => {
+           const uU = tU.length - 1 - UU,
+             FU = tU[uU];
+           for (let gU = 0; gU < uU; ++gU) {
+             const UU = tU[gU];
+             if (FU.equals(UU)) {
+               aU[uU] = gU;
+               break
+             }
+ ... (6 more added lines; see GitHub link above)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8653-L8660` → after: `L5893-L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5893-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5893-L5976) · [Before (L8653-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8653-L8660)

```diff
-       _getGeometryByUniqueId(UU) {
-         if (this._geometriesByUniqueId) {
-           const oU = this._geometriesByUniqueId[UU];
-           if (void 0 !== oU) return this.geometries[oU]
-         } else
-           for (let oU = 0; oU < this.geometries.length; oU++)
-             if (this.geometries[oU].uniqueId === UU) return this.geometries[oU];
-         return null
+       serialize() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         UU.name = this.name, UU.id = this.id, UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), iU.d && iU.d.HasTags(this) && (UU.tags = iU.d.GetTags(this)), UU.position = this.position.opU(), this.rotationQuaternion ? UU.rotationQuaternion = this.rotationQuaternion.opU … [truncated]
+         const uU = this._geometry;
+         if (uU && this.LJ) {
+           UU.geometryUniqueId = uU.uniqueId, UU.geometryId = uU.id, UU.LJ = [];
+           for (let uU = 0; uU < this.LJ.length; uU++) {
+             const FU = this.LJ[uU];
+             UU.LJ.push({
+               materialIndex: FU.materialIndex,
+               verticesStart: FU.verticesStart,
+               verticesCount: FU.verticesCount,
+               indexStart: FU.indexStart,
+               indexCount: FU.indexCount
+             })
+           }
+ ... (68 more added lines; see GitHub link above)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8662-L8665` → after: `L5978-L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5978-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L5978-L6012) · [Before (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8662-L8665)

```diff
-       getFrameGraphByName(UU) {
-         for (let oU = 0; oU < this.frameGraphs.length; oU++)
-           if (this.frameGraphs[oU].name === UU) return this.frameGraphs[oU];
-         return null
+       static Parse(UU, uU, FU) {
+         let tU, aU = !1;
+         if (UU.type && "LinesMesh" === UU.type ? tU = YU._LinesMeshParser(UU, uU) : UU.type && "GroundMesh" === UU.type ? tU = YU._GroundMeshParser(UU, uU) : UU.type && "GoldbergMesh" === UU.type ? tU = YU._GoldbergMeshParser(UU, uU) : UU.type && "GreasedLineMesh" === UU.type ? t … [truncated]
+           for (let uU = 0; uU < UU.animations.length; uU++) {
+             const FU = UU.animations[uU],
+               aU = (0, BU.c)("BABYLON.Animation");
+             aU && tU.animations.push(aU.Parse(FU))
+           }
+           EU.b.ParseAnimationRanges(tU, UU, uU)
+         }
+         if (UU.autoAnimate && uU.beginAnimation(tU, UU.autoAnimateFrom, UU.autoAnimateTo, UU.autoAnimateLoop, UU.autoAnimateSpeed || 1), UU.layerMask && !isNaN(UU.layerMask) ? tU.layerMask = Math.abs(parseInt(UU.layerMask)) : tU.layerMask = 268435455, UU.physicsImpostor && (tU.ph … [truncated]
+             ids: UU.lodMeshIds,
+             distances: UU.lodDistances ? UU.lodDistances : null,
+             coverages: UU.lodCoverages ? UU.lodCoverages : null
+           }), UU.instances)
+           for (let gU = 0; gU < UU.instances.length; gU++) {
+ ... (19 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8667-L8670` → after: `L6014-L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6014-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6014-L6071) · [Before (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8667-L8670)

```diff
-       pushGeometry(UU, oU) {
-         return !(!oU && this._getGeometryByUniqueId(UU.uniqueId)) && (this.addGeometry(UU), RU.b.SetImmediate((() => {
-           this.onNewGeometryAddedObservable.notifyObservers(UU)
-         })), !0)
+       setPositionsForCPUSkinning() {
+         const UU = this._internalMeshDataInfo;
+         if (!UU._sourcePositions) {
+           const uU = this.getVerticesData(yU.n.PositionKind);
+           if (!uU) return UU._sourcePositions;
+           UU._sourcePositions = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.PositionKind) || this.setVerticesData(yU.n.PositionKind, uU, !0)
+         }
+         return UU._sourcePositions
+       }
+       setNormalsForCPUSkinning() {
+         const UU = this._internalMeshDataInfo;
+         if (!UU._sourceNormals) {
+           const uU = this.getVerticesData(yU.n.NormalKind);
+           if (!uU) return UU._sourceNormals;
+           UU._sourceNormals = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.NormalKind) || this.setVerticesData(yU.n.NormalKind, uU, !0)
+         }
+ ... (42 more added lines; see GitHub link above)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8672-L8679` → after: `L6073-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6073-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6073-L6085) · [Before (L8672-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8672-L8679)

```diff
-       removeGeometry(UU) {
-         let oU;
-         if (this._geometriesByUniqueId) {
-           if (oU = this._geometriesByUniqueId[UU.uniqueId], void 0 === oU) return !1
-         } else if (oU = this.geometries.indexOf(UU), oU < 0) return !1;
-         if (oU !== this.geometries.length - 1) {
-           const UU = this.geometries[this.geometries.length - 1];
-           UU && (this.geometries[oU] = UU, this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = oU))
+       static MinMax(UU) {
+         let uU = null,
+           FU = null;
+         for (const tU of UU) {
+           const UU = tU.nD().boundingBox;
+           uU && FU ? (uU.minimizeInPlace(UU.minimumWorld), FU.maximizeInPlace(UU.maximumWorld)) : (uU = UU.minimumWorld.clone(), FU = UU.maximumWorld.clone())
+         }
+         return uU && FU ? {
+           min: uU,
+           max: FU
+         } : {
+           min: PU.p.Zero(),
+           max: PU.p.Zero()
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8683-L8684` → after: `L6088-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6088-L6090) · [Before (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8683-L8684)

```diff
-       getGeometries() {
-         return this.geometries
+       static Center(UU) {
+         const uU = UU instanceof Array ? YU.MinMax(UU) : UU;
+         return PU.p.Center(uU.min, uU.max)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8686-L8689` → after: `L6092-L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6092-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6092-L6098) · [Before (L8686-L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8686-L8689)

```diff
-       getMeshById(UU) {
-         for (let oU = 0; oU < this.meshes.length; oU++)
-           if (this.meshes[oU].id === UU) return this.meshes[oU];
-         return null
+       static MergeMeshes(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 ? arguments[2] : void 0,
+           tU = arguments.length > 3 ? arguments[3] : void 0,
+           aU = arguments.length > 4 ? arguments[4] : void 0,
+           gU = arguments.length > 5 ? arguments[5] : void 0;
+         return (0, sU.l)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !1))
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8691-L8694` → after: `L6100-L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6100-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6100-L6106) · [Before (L8691-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8691-L8694)

```diff
-       getMeshesById(UU) {
-         return this.meshes.filter((function(oU) {
-           return oU.id === UU
-         }))
+       static async MergeMeshesAsync(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FU = arguments.length > 2 ? arguments[2] : void 0,
+           tU = arguments.length > 3 ? arguments[3] : void 0,
+           aU = arguments.length > 4 ? arguments[4] : void 0,
+           gU = arguments.length > 5 ? arguments[5] : void 0;
+         return await (0, sU.i)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !0), (0, sU.c)())
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8696-L8699` → after: `L6108-L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6108-L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6108-L6204) · [Before (L8696-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8696-L8699)

```diff
-       getTransformNodeById(UU) {
-         for (let oU = 0; oU < this.transformNodes.length; oU++)
-           if (this.transformNodes[oU].id === UU) return this.transformNodes[oU];
-         return null
+       static * _MergeMeshesCoroutine(UU) {
+         let uU, FU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tU = arguments.length > 2 ? arguments[2] : void 0,
+           aU = arguments.length > 3 ? arguments[3] : void 0,
+           gU = arguments.length > 4 ? arguments[4] : void 0,
+           pU = arguments.length > 5 ? arguments[5] : void 0,
+           nU = arguments.length > 6 ? arguments[6] : void 0;
+         if (0 === (UU = UU.filter(Boolean)).length) return null;
+         if (!tU) {
+           let FU = 0;
+           for (uU = 0; uU < UU.length; uU++)
+             if (FU += UU[uU].getTotalVertices(), FU >= 65536) return kU.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+         }
+         const NU = UU[0];
+         pU && (gU = !1, UU.sort(((UU, uU) => (UU.material?.uniqueId ?? -1) - (uU.material?.uniqueId ?? -1))));
+         const dU = new Array,
+ ... (81 more added lines; see GitHub link above)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8701-L8704` → after: `L6206-L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6206-L6207) · [Before (L8701-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8701-L8704)

```diff
-       getTransformNodeByUniqueId(UU) {
-         for (let oU = 0; oU < this.transformNodes.length; oU++)
-           if (this.transformNodes[oU].uniqueId === UU) return this.transformNodes[oU];
-         return null
+       hFU(UU) {
+         UU._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(UU)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8706-L8709` → after: `L6209-L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6209-L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6209-L6217) · [Before (L8706-L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8706-L8709)

```diff
-       getTransformNodesById(UU) {
-         return this.transformNodes.filter((function(oU) {
-           return oU.id === UU
-         }))
+       yFU(UU) {
+         const uU = UU._indexInSourceMeshInstanceArray;
+         if (-1 != uU) {
+           if (uU !== this.instances.length - 1) {
+             const UU = this.instances[this.instances.length - 1];
+             this.instances[uU] = UU, UU._indexInSourceMeshInstanceArray = uU
+           }
+           UU._indexInSourceMeshInstanceArray = -1, this.instances.pop()
+         }
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8711-L8714` → after: `L6219-L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6219-L6220) · [Before (L8711-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8711-L8714)

```diff
-       getMeshByUniqueId(UU) {
-         for (let oU = 0; oU < this.meshes.length; oU++)
-           if (this.meshes[oU].uniqueId === UU) return this.meshes[oU];
-         return null
+       _shouldConvertRHS() {
+         return this._scene.useRightHandedSystem && this.sideOrientation === ZU.c.CounterClockWiseSideOrientation
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8716-L8719` → after: `L6222-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6222-L6224) · [Before (L8716-L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8716-L8719)

```diff
-       getLastMeshById(UU) {
-         for (let oU = this.meshes.length - 1; oU >= 0; oU--)
-           if (this.meshes[oU].id === UU) return this.meshes[oU];
-         return null
+       _getRenderingFillMode(UU) {
+         const uU = this.vY();
+         return uU.forcePointsCloud ? ZU.c.PointFillMode : uU.forceWireframe ? ZU.c.WireFrameFillMode : this.overrideRenderingFillMode ?? UU
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8721-L8724` → after: `L6226-L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6226-L6227) · [Before (L8721-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8721-L8724)

```diff
-       getLastTransformNodeById(UU) {
-         for (let oU = this.transformNodes.length - 1; oU >= 0; oU--)
-           if (this.transformNodes[oU].id === UU) return this.transformNodes[oU];
-         return null
+       setMaterialByID(UU) {
+         return this.setMaterialById(UU)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8726-L8741` → after: `L6229-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6229-L6230) · [Before (L8726-L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8726-L8741)

```diff
-       getLastEntryById(UU) {
-         let oU;
-         for (oU = this.meshes.length - 1; oU >= 0; oU--)
-           if (this.meshes[oU].id === UU) return this.meshes[oU];
-         for (oU = this.transformNodes.length - 1; oU >= 0; oU--)
-           if (this.transformNodes[oU].id === UU) return this.transformNodes[oU];
-         for (oU = this.cameras.length - 1; oU >= 0; oU--)
-           if (this.cameras[oU].id === UU) return this.cameras[oU];
-         for (oU = this.lights.length - 1; oU >= 0; oU--)
-           if (this.lights[oU].id === UU) return this.lights[oU];
-         for (oU = this.skeletons.length - 1; oU >= 0; oU--) {
-           const yU = this.skeletons[oU];
-           for (let oU = yU.bones.length - 1; oU >= 0; oU--)
-             if (yU.bones[oU].id === UU) return yU.bones[oU]
-         }
-         return null
+       static CreateRibbon(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8743-L8770` → after: `L6232-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6232-L6233) · [Before (L8743-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8743-L8770)

```diff
-       getNodeById(UU) {
-         const oU = this.getMeshById(UU);
-         if (oU) return oU;
-         const yU = this.getTransformNodeById(UU);
-         if (yU) return yU;
-         const qU = this.getLightById(UU);
-         if (qU) return qU;
-         const RU = this.getCameraById(UU);
-         if (RU) return RU;
-         const DU = this.getBoneById(UU);
-         return DU || null
-       }
-       getNodeByName(UU) {
-         const oU = this.getMeshByName(UU);
-         if (oU) return oU;
-         const yU = this.getTransformNodeByName(UU);
- ... (12 more removed lines; see GitHub link above)
+       static CreateDisc(UU, uU, FU, tU, aU, gU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8772-L8775` → after: `L6235-L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6235-L6236) · [Before (L8772-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8772-L8775)

```diff
-       getTransformNodeByName(UU) {
-         for (let oU = 0; oU < this.transformNodes.length; oU++)
-           if (this.transformNodes[oU].name === UU) return this.transformNodes[oU];
-         return null
+       static CreateBox(UU, uU, FU, tU, aU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8777-L8780` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6238-L6239) · [Before (L8777-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8777-L8780)

```diff
-       getLastSkeletonById(UU) {
-         for (let oU = this.skeletons.length - 1; oU >= 0; oU--)
-           if (this.skeletons[oU].id === UU) return this.skeletons[oU];
-         return null
+       static CreateSphere(UU, uU, FU, tU, aU, gU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8782-L8785` → after: `L6241-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6241-L6242) · [Before (L8782-L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8782-L8785)

```diff
-       getSkeletonByUniqueId(UU) {
-         for (let oU = 0; oU < this.skeletons.length; oU++)
-           if (this.skeletons[oU].uniqueId === UU) return this.skeletons[oU];
-         return null
+       static CreateHemisphere(UU, uU, FU, tU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8787-L8790` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6244-L6245) · [Before (L8787-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8787-L8790)

```diff
-       getSkeletonById(UU) {
-         for (let oU = 0; oU < this.skeletons.length; oU++)
-           if (this.skeletons[oU].id === UU) return this.skeletons[oU];
-         return null
+       static CreateCylinder(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8792-L8795` → after: `L6247-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6247-L6248) · [Before (L8792-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8792-L8795)

```diff
-       getSkeletonByName(UU) {
-         for (let oU = 0; oU < this.skeletons.length; oU++)
-           if (this.skeletons[oU].name === UU) return this.skeletons[oU];
-         return null
+       static CreateTorus(UU, uU, FU, tU, aU, gU, pU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8797-L8800` → after: `L6250-L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6250-L6251) · [Before (L8797-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8797-L8800)

```diff
-       getMorphTargetManagerById(UU) {
-         for (let oU = 0; oU < this.morphTargetManagers.length; oU++)
-           if (this.morphTargetManagers[oU].uniqueId === UU) return this.morphTargetManagers[oU];
-         return null
+       static CreateTorusKnot(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8802-L8810` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6253-L6254) · [Before (L8802-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8802-L8810)

```diff
-       getMorphTargetById(UU) {
-         for (let oU = 0; oU < this.morphTargetManagers.length; ++oU) {
-           const yU = this.morphTargetManagers[oU];
-           for (let oU = 0; oU < yU.numTargets; ++oU) {
-             const qU = yU.getTarget(oU);
-             if (qU.id === UU) return qU
-           }
-         }
-         return null
+       static CreateLines(UU, uU, FU, tU, aU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8812-L8820` → after: `L6256-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6256-L6257) · [Before (L8812-L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8812-L8820)

```diff
-       getMorphTargetByName(UU) {
-         for (let oU = 0; oU < this.morphTargetManagers.length; ++oU) {
-           const yU = this.morphTargetManagers[oU];
-           for (let oU = 0; oU < yU.numTargets; ++oU) {
-             const qU = yU.getTarget(oU);
-             if (qU.name === UU) return qU
-           }
-         }
-         return null
+       static CreateDashedLines(UU, uU, FU, tU, aU, gU, pU, nU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8822-L8827` → after: `L6259-L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6259-L6260) · [Before (L8822-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8822-L8827)

```diff
-       getPostProcessByName(UU) {
-         for (let oU = 0; oU < this.postProcesses.length; ++oU) {
-           const yU = this.postProcesses[oU];
-           if (yU.name === UU) return yU
-         }
-         return null
+       static CreatePolygon(UU, uU, FU, tU, aU, gU, pU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8829-L8830` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6262-L6263) · [Before (L8829-L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8829-L8830)

```diff
-       isActiveMesh(UU) {
-         return -1 !== this._activeMeshes.indexOf(UU)
+       static ExtrudePolygon(UU, uU, FU, tU, aU, gU, pU, nU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8832-L8833` → after: `L6265-L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6265-L6266) · [Before (L8832-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8832-L8833)

```diff
-       get uid() {
-         return this._uid || (this._uid = qU.m.RandomId()), this._uid
+       static ExtrudeShape(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8835-L8836` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6268-L6269) · [Before (L8835-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8835-L8836)

```diff
-       addExternalData(UU, oU) {
-         return this._externalData || (this._externalData = new MU), this._externalData.add(UU, oU)
+       static ExtrudeShapeCustom(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8838-L8839` → after: `L6271-L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6271-L6272) · [Before (L8838-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8838-L8839)

```diff
-       getExternalData(UU) {
-         return this._externalData ? this._externalData.get(UU) : null
+       static CreateLathe(UU, uU, FU, tU, aU, gU, pU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8841-L8842` → after: `L6274-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6274-L6275) · [Before (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8841-L8842)

```diff
-       getOrAddExternalDataWithFactory(UU, oU) {
-         return this._externalData || (this._externalData = new MU), this._externalData.getOrAddWithFactory(UU, oU)
+       static CreatePlane(UU, uU, FU, tU, aU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8844-L8845` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6277-L6278) · [Before (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8844-L8845)

```diff
-       removeExternalData(UU) {
-         return this._externalData.remove(UU)
+       static CreateGround(UU, uU, FU, tU, aU, gU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8847-L8854` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6280-L6281) · [Before (L8847-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8847-L8854)

```diff
-       _evaluateSubMesh(UU, oU, yU, qU) {
-         if (qU || UU.isInFrustum(this._frustumPlanes)) {
-           for (let qU = 0, RU = this._evaluateSubMeshStage; qU < RU.length; qU++) {
-             RU[qU].action(oU, UU)
-           }
-           const yU = UU.om();
-           null !== yU && void 0 !== yU && (yU.hasRenderTargetTextures && null != yU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(yU) && (this._processedMaterials.push(yU), this._materialsRenderTargets.concatWithNoDuplicate(yU.getRenderTargetTextures())), thi … [truncated]
-         }
+       static CreateTiledGround(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8856-L8857` → after: `L6283-L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6283-L6284) · [Before (L8856-L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8856-L8857)

```diff
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
+       static CreateGroundFromHeightMap(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8859-L8860` → after: `L6286-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6286-L6287) · [Before (L8859-L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8859-L8860)

```diff
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
+       static CreateTube(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8862-L8863` → after: `L6289-L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6289-L6290) · [Before (L8862-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8862-L8863)

```diff
-       set blockfreeActiveMeshesAndRenderingGroups(UU) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== UU && (UU && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = UU)
+       static CreatePolyhedron(UU, uU, FU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8865-L8870` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6292-L6293) · [Before (L8865-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8865-L8870)

```diff
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let UU = 0; UU < this.activeCameras.length; UU++) {
-             const oU = this.activeCameras[UU];
-             oU && oU._activeMeshes && oU._activeMeshes.dispose()
-           }
+       static CreateIcoSphere(UU, uU, FU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8872-L8877` → after: `L6295-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6295-L6296) · [Before (L8872-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8872-L8877)

```diff
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let UU = 0; UU < this.textures.length; UU++) {
-             const oU = this.textures[UU];
-             oU && oU.renderList && oU.freeRenderingGroups()
-           }
+       static CreateDecal(UU, uU, FU, tU, aU, gU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8879-L8880` → after: `L6298-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6298-L6299) · [Before (L8879-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8879-L8880)

```diff
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
+       static CreateCapsule(UU, uU, FU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8882-L8883` → after: `L6301-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6301-L6302) · [Before (L8882-L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8882-L8883)

```diff
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
+       static ExtendToGoldberg(UU) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8885-L8910` → after: `L6304-L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6304-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6304-L6465) · [Before (L8885-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8885-L8910)

```diff
-       freezeActiveMeshes() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           oU = arguments.length > 1 ? arguments[1] : void 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const VU = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const UU of VU) UU.objectRenderer._freezeActiveMeshes(qU);
-           return this._freezeActiveMeshesCancel = (0, RU.d)((() => {
-             let UU = !0,
-               oU = !0;
-             for (const yU of VU) UU && (UU = yU.objectRenderer._isFrozen), oU && (oU = null !== yU.objectRenderer._freezeActiveMeshesCancel);
-             if (UU) return !0;
-             if (!oU) throw new Error("Freezing active meshes was cancelled");
- ... (10 more removed lines; see GitHub link above)
+     }
+     YU.FRONTSIDE = cU.e.FRONTSIDE, YU.BACKSIDE = cU.e.BACKSIDE, YU.DOUBLESIDE = cU.e.DOUBLESIDE, YU.DEFAULTSIDE = cU.e.DEFAULTSIDE, YU.NO_CAP = 0, YU.CAP_START = 1, YU.CAP_END = 2, YU.CAP_ALL = 3, YU.NO_FLIP = 0, YU.FLIP_TILE = 1, YU.ROTATE_TILE = 2, YU.FLIP_ROW = 3, YU.ROTATE_RO … [truncated]
+       throw (0, MU.i)("GroundMesh")
+     }, YU._GoldbergMeshParser = (UU, uU) => {
+       throw (0, MU.i)("GoldbergMesh")
+     }, YU._LinesMeshParser = (UU, uU) => {
+       throw (0, MU.i)("LinesMesh")
+     }, YU._GreasedLineMeshParser = (UU, uU) => {
+       throw (0, MU.i)("GreasedLineMesh")
+     }, YU._GreasedLineRibbonMeshParser = (UU, uU) => {
+       throw (0, MU.i)("GreasedLineRibbonMesh")
+     }, YU._TrailMeshParser = (UU, uU) => {
+       throw (0, MU.i)("TrailMesh")
+     }, YU._GaussianSplattingMeshParser = (UU, uU) => {
+       throw (0, MU.i)("GaussianSplattingMesh")
+     }, YU._GaussianSplattingPartProxyMeshParser = (UU, uU) => {
+ ... (146 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8912` → after: `L6467-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6467-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6467-L6470) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8912)

```diff
-           })), this
+             const aU = new KU;
+             aU.indexStart = 0, aU.indexCount = tU.indices ? tU.indices.length : 0, aU.materialIndex = FU.materialIndex, aU.verticesStart = 0, aU.verticesCount = (tU.positions ? tU.positions.length : 0) / 3, tU.materialInfos = [aU], uU.push(tU)
+           }
+           return uU
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8914-L8943` → after: `L6472-L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6472-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6472-L6541) · [Before (L8914-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8914-L8943)

```diff
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = DU, this._skipEvaluateActiveMeshesCompletely = UU, qU)
-               for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
-             oU && oU()
-           } else yU && yU("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let UU = 0; UU < this.meshes.length; UU++) {
-           const oU = this.meshes[UU];
-           oU._internalAbstractMeshDataInfo && (oU._internalAbstractMeshDataInfo._isActive = !1)
-         }
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const UU = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const oU of UU) oU.objectRenderer._unfreezeActiveMeshes()
- ... (14 more removed lines; see GitHub link above)
+         merge(UU) {
+           let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+             tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           const gU = Array.isArray(UU) ? UU.map((UU => ({
+             vertexData: UU
+           }))) : [{
+             vertexData: UU
+           }];
+           return (0, AU.l)(this._mergeCoroutine(void 0, gU, uU, !1, FU, tU, aU))
+         }* _mergeCoroutine(uU, FU) {
+           let tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+             aU = arguments.length > 3 ? arguments[3] : void 0,
+             pU = arguments.length > 4 ? arguments[4] : void 0,
+             nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+ ... (54 more added lines; see GitHub link above)
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8946-L8948` → after: `L6554-L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6554-L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6554-L6577) · [Before (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8946-L8948)

```diff
-           if (this._activeParticleSystems) {
-             const UU = this._activeParticleSystems.length;
-             for (let oU = 0; oU < UU; oU++) this._activeParticleSystems.data[oU].animate()
+           return this.indices = WU, this.positions = UU._MergeElement(gU.n.PositionKind, AU.positions, uU, FU.map((UU => [UU.vertexData.positions, UU.transform]))), aU && (yield), AU.normals && (this.normals = UU._MergeElement(gU.n.NormalKind, AU.normals, uU, FU.map((UU => [UU.ve … [truncated]
+         }
+         static _MergeElement(uU, FU, tU, aU) {
+           const pU = aU.filter((UU => null !== UU[0] && void 0 !== UU[0]));
+           if (!FU && 0 == pU.length) return FU;
+           if (!FU) return this._MergeElement(uU, pU[0][0], pU[0][1], pU.slice(1));
+           const nU = pU.reduce(((UU, uU) => UU + uU[0].length), FU.length),
+             NU = uU === gU.n.PositionKind ? UU._TransformVector3Coordinates : uU === gU.n.NormalKind ? UU._TransformVector3Normals : uU === gU.n.TangentKind ? UU._TransformVector4Normals : () => {};
+           if (FU instanceof Float32Array) {
+             const UU = new Float32Array(nU);
+             UU.set(FU), tU && NU(UU, tU, 0, FU.length);
+             let uU = FU.length;
+             for (const [FU, tU] of pU) UU.set(FU, uU), tU && NU(UU, tU, uU, FU.length), uU += FU.length;
+             return UU
+           } {
+             const UU = new Array(nU);
+ ... (8 more added lines; see GitHub link above)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8952-L8955` → after: `L6580-L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6580-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6580-L6596) · [Before (L8952-L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8952-L8955)

```diff
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let RU = 0, DU = this._beforeEvaluateActiveMeshStage; RU < DU.length; RU++) {
-           DU[RU].action()
+         _validate() {
+           if (!this.positions) throw new oU.f("Positions are required", oU.e.MeshInvalidPositionsError);
+           const UU = (UU, uU) => {
+               const FU = (0, gU.j)(UU);
+               if (uU.length % FU !== 0) throw new Error("The " + UU + "s array count must be a multiple of " + FU);
+               return uU.length / FU
+             },
+             uU = UU(gU.n.PositionKind, this.positions),
+             FU = (FU, tU) => {
+               const aU = UU(FU, tU);
+               if (aU !== uU) throw new Error("The " + FU + "s element count (" + aU + ") does not match the positions count (" + uU + ")")
+             };
+           this.normals && FU(gU.n.NormalKind, this.normals), this.tangents && FU(gU.n.TangentKind, this.tangents), this.uvs && FU(gU.n.UVKind, this.uvs), this.uvs2 && FU(gU.n.UV2Kind, this.uvs2), this.uvs3 && FU(gU.n.UV3Kind, this.uvs3), this.uvs4 && FU(gU.n.UV4Kind, this.uvs4),  … [truncated]
+         }
+         clone() {
+           const uU = this.serialize();
+ ... (1 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8957-L8973` → after: `L6598-L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6598-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6598-L6610) · [Before (L8957-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8957-L8973)

```diff
-         const UU = this.getActiveMeshCandidates(),
-           oU = UU.length,
-           yU = SU.c.Enabled,
-           qU = this.customLODSelector;
-         for (let RU = 0; RU < oU; RU++) {
-           const oU = UU.data[RU],
-             DU = !qU && !oU.w6 && !oU._internalMeshDataInfo?._LODLevels.length;
-           let VU, kU;
-           if ((DU || (VU = oU._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), VU ? VU[1] = -1 : (VU = [oU, -1], oU._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, VU))), !oU.isBlocked) && (yU && this._totalVertices.addCount(oU.getTotalVertices() … [truncated]
-             if (oU.computeWorldMatrix(), oU.actionManager && oU.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(oU), DU) kU = oU;
-             else if (kU = qU ? qU(oU, this.activeCamera) : oU.getLOD(this.activeCamera), VU[0] = kU, VU[1] = this._frameId, void 0 === kU || null === kU) continue;
-             if (kU !== oU && 0 !== kU.billboardMode && kU.computeWorldMatrix(), oU._preActivate(), oU.isVisible && oU.visibility > 0 && 0 !== (oU.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || oU.Wp || oU.isInFrustum(this._frustumPlanes))) {
-               this._activeMeshes.push(oU), this.activeCamera._activeMeshes.push(oU), kU !== oU && kU._activate(this._renderId, !1);
-               for (let UU = 0, yU = this._preActiveMeshStage; UU < yU.length; UU++) {
-                 yU[UU].action(oU)
-               }
- ... (1 more removed lines; see GitHub link above)
+         serialize() {
+           const UU = {};
+           if (this.positions && (UU.positions = Array.from(this.positions)), this.normals && (UU.normals = Array.from(this.normals)), this.tangents && (UU.tangents = Array.from(this.tangents)), this.uvs && (UU.uvs = Array.from(this.uvs)), this.uvs2 && (UU.uvs2 = Array.from(this.u … [truncated]
+             UU.materialInfos = [];
+             for (const uU of this.materialInfos) {
+               const FU = {
+                 indexStart: uU.indexStart,
+                 indexCount: uU.indexCount,
+                 materialIndex: uU.materialIndex,
+                 verticesStart: uU.verticesStart,
+                 verticesCount: uU.verticesCount
+               };
+               UU.materialInfos.push(FU)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8977-L8985` → after: `L6615-L6616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6615-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6615-L6616) · [Before (L8977-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8977-L8985)

```diff
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let UU = 0; UU < this.TY.length; UU++) {
-             const oU = this.TY[UU];
-             if (!oU.isStarted() || !oU.emitter) continue;
-             const yU = oU.emitter;
-             yU.position && !yU.isEnabled() || (this._activeParticleSystems.push(oU), oU.animate(), this._renderingManager.dispatchParticles(oU))
-           }
-           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         static ExtractFromMesh(uU, FU, tU) {
+           return UU._ExtractFrom(uU, FU, tU)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8987-L9000` → after: `L6618-L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6618-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6618-L6634) · [Before (L8987-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8987-L9000)

```diff
-       }
-       _prepareSkeleton(UU) {
-         this._skeletonsEnabled && UU.skeleton && (this._activeSkeletons.pushNoDuplicate(UU.skeleton) && (UU.skeleton.prepare(), this._activeBones.addCount(UU.skeleton.bones.length, !1)), UU.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(UU) && this.frameG … [truncated]
-       }
-       _activeMesh(UU, oU) {
-         this._prepareSkeleton(oU);
-         let yU = UU.VnU || UU.w6 || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || oU.Wp;
-         if (oU && oU.ZY && oU.ZY.length > 0) {
-           const qU = this.getActiveSubMeshCandidates(oU),
-             RU = qU.length;
-           yU = yU || 1 === RU;
-           for (let DU = 0; DU < RU; DU++) {
-             const RU = qU.data[DU];
-             this._evaluateSubMesh(RU, oU, UU, yU)
+         static ExtractFromGeometry(uU, FU, tU) {
+           return UU._ExtractFrom(uU, FU, tU)
+         }
+         static _ExtractFrom(uU, FU, tU) {
+           const aU = new UU;
+           if (uU.isVerticesDataPresent(gU.n.PositionKind) && (aU.positions = uU.getVerticesData(gU.n.PositionKind, FU, tU)), uU.isVerticesDataPresent(gU.n.NormalKind) && (aU.normals = uU.getVerticesData(gU.n.NormalKind, FU, tU)), uU.isVerticesDataPresent(gU.n.TangentKind) && (aU. … [truncated]
+             const UU = uU.geometry || uU,
+               pU = UU.getVertexBuffer(gU.n.ColorKind),
+               nU = UU.getVerticesData(gU.n.ColorKind, FU, tU);
+             if (3 === pU.getSize()) {
+               const UU = new Float32Array(4 * nU.length / 3);
+               for (let uU = 0, FU = 0; uU < nU.length; uU += 3, FU += 4) UU[FU] = nU[uU], UU[FU + 1] = nU[uU + 1], UU[FU + 2] = nU[uU + 2], UU[FU + 3] = 1;
+               aU.colors = UU
+             } else {
+               if (4 !== pU.getSize()) throw new Error(`Unexpected number of color components: ${pU.getSize()}`);
+               aU.colors = nU
+ ... (1 more added lines; see GitHub link above)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9003-L9040` → after: `L6638-L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6638-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6638-L6639) · [Before (L9003-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9003-L9040)

```diff
-       }
-       updateTransformMatrix(UU) {
-         const oU = this.activeCamera;
-         if (oU)
-           if (oU._renderingMultiview) {
-             const yU = oU._rigCameras[0],
-               qU = oU._rigCameras[1];
-             this.setTransformMatrix(yU.getViewMatrix(), yU.getProjectionMatrix(UU), qU.getViewMatrix(), qU.getProjectionMatrix(UU))
-           } else this.setTransformMatrix(oU.getViewMatrix(), oU.getProjectionMatrix(UU))
-       }
-       _bindFrameBuffer(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (UU && UU._multiviewTexture ? UU._multiviewTexture._bindFrameBuffer() : UU && UU.outputRenderTarget ? UU.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(UU) {
-         if (UU && UU._multiviewTexture);
- ... (22 more removed lines; see GitHub link above)
+         static CreateRibbon(UU) {
+           throw (0, pU.i)("ribbonBuilder")
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9042-L9053` → after: `L6641-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6641-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6641-L6749) · [Before (L9042-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9042-L9053)

```diff
-         let DU = !1;
-         if (this.renderTargetsEnabled) {
-           let UU;
-           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
-             qU.m.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
-             const oU = this.getBoundingBoxRenderer?.();
-             for (let yU = 0; yU < this._renderTargets.length; yU++) {
-               const qU = this._renderTargets.data[yU];
-               if (qU._shouldRender()) {
-                 this._renderId++;
-                 const yU = qU.activeCamera && qU.activeCamera !== this.activeCamera;
-                 oU && !UU && (UU = oU.renderList.length > 0 ? oU.renderList.data.slice() : [], UU.length = oU.renderList.length), qU.render(yU, this.dumpNextRenderTargets), DU = !0
+         static CreateBox(UU) {
+           throw (0, pU.i)("boxBuilder")
+         }
+         static CreateTiledBox(UU) {
+           throw (0, pU.i)("tiledBoxBuilder")
+         }
+         static CreateTiledPlane(UU) {
+           throw (0, pU.i)("tiledPlaneBuilder")
+         }
+         static CreateSphere(UU) {
+           throw (0, pU.i)("sphereBuilder")
+         }
+         static CreateCylinder(UU) {
+           throw (0, pU.i)("cylinderBuilder")
+         }
+         static CreateTorus(UU) {
+ ... (93 more added lines; see GitHub link above)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9058-L9062` → after: `L6766-L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6766-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6766-L6800) · [Before (L9058-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9058-L9062)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const oU = this.getBoundingBoxRenderer?.();
-             oU && !UU && (UU = oU.renderList.length > 0 ? oU.renderList.data.slice() : [], UU.length = oU.renderList.length);
-             for (let UU = 0, yU = this._cameraDrawRenderTargetStage; UU < yU.length; UU++) {
-               DU = yU[UU].action(this.activeCamera) || DU
+         }
+         static Parse(uU) {
+           const FU = new UU,
+             tU = uU.positions;
+           tU && FU.set(tU, gU.n.PositionKind);
+           const aU = uU.normals;
+           aU && FU.set(aU, gU.n.NormalKind);
+           const pU = uU.tangents;
+           pU && FU.set(pU, gU.n.TangentKind);
+           const NU = uU.uvs;
+           NU && FU.set(NU, gU.n.UVKind);
+           const dU = uU.uvs2;
+           dU && FU.set(dU, gU.n.UV2Kind);
+           const AU = uU.uvs3;
+           AU && FU.set(AU, gU.n.UV3Kind);
+           const oU = uU.uvs4;
+ ... (19 more added lines; see GitHub link above)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9066` → after: `L6803-L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6803-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L6803-L7107) · [Before (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9066)

```diff
-           this._intermediateRendering = !1
+           return FU
+         }
+         static ImportVertexData(uU, FU) {
+           const tU = UU.Parse(uU);
+           FU.setAllVerticesData(tU, uU.updatable)
+         }
+       }, (() => {
+         const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         uU = [dU.i.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], FU = [dU.i.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], xU = [dU.i.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], LU = [dU.i.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+ ... (289 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9068-L9070` → after: `L7109-L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7109-L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7109-L7110) · [Before (L9068-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9068-L9070)

```diff
-         DU && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || UU._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let qU = 0, kU = this._beforeCameraDrawStage; qU < kU.length; qU++) {
-           kU[qU].action(this.activeCamera)
+         set billboardMode(uU) {
+           this._billboardMode !== uU && (this._billboardMode = uU, this._cache.useBillboardPosition = 0 !== (this._billboardMode & UU.BILLBOARDMODE_USE_POSITION))
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9072-L9076` → after: `L7112-L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7112-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7112-L7113) · [Before (L9072-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9072-L9076)

```diff
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const VU = RU.snapshotRendering && 1 === RU.snapshotRenderingMode;
-         VU && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !VU), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let qU = 0, kU = this._afterCameraDrawStage; qU < kU.length; qU++) {
-           kU[qU].action(this.activeCamera)
+         get infiniteDistance() {
+           return this._infiniteDistance
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9078-L9080` → after: `L7115-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7115-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7115-L7116) · [Before (L9078-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9078-L9080)

```diff
-         if (this.postProcessManager && !UU._multiviewTexture) {
-           const oU = UU.outputRenderTarget ? UU.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(UU.isIntermediate, oU)
+         set infiniteDistance(UU) {
+           this._infiniteDistance !== UU && (this._infiniteDistance = UU)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9082-L9083` → after: `L7118-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7118-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7118-L7120) · [Before (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9082-L9083)

```diff
-         for (let qU = 0, kU = this._afterCameraPostProcessStage; qU < kU.length; qU++) {
-           kU[qU].action(this.activeCamera)
+         constructor(uU) {
+           let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           super(uU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new oU.p(0, 0, 1), this._up = new oU.p(0, 1, 0), this._right = new oU.p(1, 0, 0), this._position = (0, nU.l)(this, bU, oU.p.Zero()), this._rotation = ((0, nU.l)(this, q … [truncated]
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9085-L9113` → after: `L7122-L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7122-L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7122-L7123) · [Before (L9085-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9085-L9113)

```diff
-         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
-       }
-       _processSubCameras(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (0 === UU.cameraRigMode || UU._renderingMultiview) return UU._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(UU, void 0, oU), void this.onAfterRenderCameraObservable.notifyObservers(UU);
-         if (UU._useMultiviewToSingleView) this._renderMultiviewToSingleView(UU);
-         else {
-           this.onBeforeCameraRenderObservable.notifyObservers(UU);
-           for (let oU = 0; oU < UU._rigCameras.length; oU++) this._renderForCamera(UU._rigCameras[oU], UU)
-         }
-         this._activeCamera = UU, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(UU)
-       }
-       _checkIntersections() {
-         for (let UU = 0; UU < this._meshesForIntersections.length; UU++) {
-           const oU = this._meshesForIntersections.data[UU];
-           if (oU.actionManager)
- ... (13 more removed lines; see GitHub link above)
+         getClassName() {
+           return "TransformNode"
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9115-L9130` → after: `L7125-L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7125-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7125-L7126) · [Before (L9115-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9115-L9130)

```diff
-       }
-       _advancePhysicsEngineStep(UU) {}
-       _animate(UU) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let UU = Math.max(ky.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ky.MaxDeltaTime)) + this._timeAccumulator;
-           const oU = this._engine.getTimeStep(),
-             yU = 1e3 / oU / 1e3;
-           let qU = 0;
-           const RU = this._engine.getLockstepMaxSteps();
-           let DU = Math.floor(UU / oU);
-           for (DU = Math.min(DU, RU); UU > 0 && qU < DU;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = oU * yU, this._animate(oU), this.onAfterAnimationsObservable.notifyObservers(this), this.N9 && this._advancePhysicsEngineStep(oU), this.onAfterStepO … [truncated]
-           this._timeAccumulator = UU < 0 ? 0 : UU
-         } else {
-           const UU = this.useConstantAnimationDeltaTime ? 16 : Math.max(ky.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ky.MaxDeltaTime));
-           this._animationRatio = .06 * UU, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.N9 && this._advancePhysicsEngineStep(UU)
+         get position() {
+           return this._position
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9132-L9158` → after: `L7128-L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7128-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7128-L7129) · [Before (L9132-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9132-L9158)

```diff
-       }
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
-       }
-       _checkCameraRenderTarget(UU) {
-         if (UU?.outputRenderTarget && !UU?.isRigCamera && (UU.outputRenderTarget._cleared = !1), UU?.rigCameras?.length)
-           for (let oU = 0; oU < UU.rigCameras.length; ++oU) {
-             const yU = UU.rigCameras[oU].outputRenderTarget;
-             yU && (yU._cleared = !1)
-           }
-       }
-       resetDrawCache(UU) {
-         if (this.meshes)
-           for (const oU of this.meshes) oU.resetDrawCache(UU)
-       }
-       _renderWithFrameGraph() {
- ... (11 more removed lines; see GitHub link above)
+         set position(UU) {
+           this._position = UU, this._markAsDirtyInternal()
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9160-L9171` → after: `L7131-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7131-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7131-L7199) · [Before (L9160-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9160-L9171)

```diff
-       }
-       _renderWithFrameGraphAfterBeforeRender(UU) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const oU = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), qU.m.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let UU = 0; UU < this._renderTargets.length; UU++) {
-             const yU = this._renderTargets.data[UU],
-               qU = yU.activeCamera || oU;
-             this._renderRenderTarget(yU, qU, !0, this.dumpNextRenderTargets)
-           }
-           qU.m.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         isUsingPivotMatrix() {
+           return this._usePivotMatrix
+         }
+         isUsingPostMultiplyPivotMatrix() {
+           return this._postMultiplyPivotMatrix
+         }
+         get rotation() {
+           return this._rotation
+         }
+         set rotation(UU) {
+           this._rotation = UU, this._rotationQuaternion = null, this._markAsDirtyInternal()
+         }
+         get Qo() {
+           return this._scaling
+         }
+         set Qo(UU) {
+ ... (53 more added lines; see GitHub link above)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9173-L9175` → after: `L7201-L7208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7201-L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7201-L7208) · [Before (L9173-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9173-L9175)

```diff
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let yU = 0, qU = this._beforeClearStage; yU < qU.length; yU++) {
-           qU[yU].action()
+         instantiateHierarchy() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+             uU = arguments.length > 1 ? arguments[1] : void 0,
+             FU = arguments.length > 2 ? arguments[2] : void 0;
+           const tU = this.clone("Clone of " + (this.name || this.id), UU || this.parent, !0);
+           tU && FU && FU(this, tU);
+           for (const aU of this.getChildTransformNodes(!0)) aU.instantiateHierarchy(tU, uU, FU);
+           return tU
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9177-L9189` → after: `L7210-L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7210-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7210-L7356) · [Before (L9177-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9177-L9189)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const oU = this.getActiveMeshCandidates(),
-             yU = oU.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let UU = 0; UU < yU; UU++) {
-                 const yU = oU.data[UU];
-                 yU._internalAbstractMeshDataInfo._wasActiveLastFrame && yU.computeWorldMatrix()
-               }
-             if (this.particlesEnabled) {
-               const UU = this._activeParticleSystems.length;
-               for (let oU = 0; oU < UU; oU++) this._activeParticleSystems.data[oU].animate()
+         fY() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return UU ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.xFU(0), this._rotationQuaternion = this._rotationQuaternion || oU.h.Identity(), UU.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(! … [truncated]
+         }
+         unfreezeWorldMatrix() {
+           return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
+         }
+         get OdU() {
+           return this._isWorldMatrixFrozen
+         }
+         getAbsolutePosition() {
+           return this.computeWorldMatrix(), this._absolutePosition
+         }
+         setAbsolutePosition(UU) {
+           if (!UU) return this;
+           let uU, FU, tU;
+ ... (131 more added lines; see GitHub link above)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9191-L9195` → after: `L7358-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7358-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7358-L7413) · [Before (L9191-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9191-L9195)

```diff
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let qU = 0; qU < yU; qU++) {
-               const yU = oU.data[qU];
-               yU._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, yU.isBlocked || (this._totalVertices.addCount(yU.getTotalVertices(), !1), yU.isReady() && yU.isEnabled() && !yU.AT.hasAZeroComponent && (yU.computeWorldMatrix(UU), yU.actionManager && yU.actionManager.hasSpe … [truncated]
+             aU = oU.h.RotationAxisToRef(uU, FU, UU._RotationAxisCache), aU.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
+           } else aU = oU.h.RotationAxisToRef(uU, FU, UU._RotationAxisCache), this.rotationQuaternion.multiplyToRef(aU, this.rotationQuaternion);
+           return this
+         }
+         rotateAround(UU, uU, FU) {
+           uU.normalize(), this.rotationQuaternion || (this.rotationQuaternion = oU.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.xFU(0));
+           const tU = oU.m.tL[0],
+             aU = oU.m.tL[1],
+             gU = oU.m.tL[2],
+             pU = oU.m.Quaternion[0],
+             nU = oU.m.Matrix[0],
+             NU = oU.m.Matrix[1],
+             dU = oU.m.Matrix[2],
+             AU = oU.m.Matrix[3];
+           return UU.subtractToRef(this.position, tU), oU.e.TranslationToRef(tU.x, tU.y, tU.z, nU), oU.e.TranslationToRef(-tU.x, -tU.y, -tU.z, NU), oU.e.RotationAxisToRef(uU, FU, dU), NU.multiplyToRef(dU, AU), AU.multiplyToRef(nU, AU), AU.decompose(aU, pU, gU), this.position.addIn … [truncated]
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9197-L9202` → after: `L7415-L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7415-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7415-L7477) · [Before (L9197-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9197-L9202)

```diff
-             if (this.particlesEnabled)
-               for (let UU = 0; UU < this.TY.length; UU++) {
-                 const oU = this.TY[UU];
-                 if (!oU.isStarted() || !oU.emitter) continue;
-                 const yU = oU.emitter;
-                 yU.position && !yU.isEnabled() || (this._activeParticleSystems.push(oU), oU.animate())
+           } else nU = UU._TmpRotation, oU.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, nU);
+           if (this._usePivotMatrix) {
+             const UU = oU.m.Matrix[1];
+             oU.e.ScalingToRef(pU.x, pU.y, pU.z, UU);
+             const uU = oU.m.Matrix[0];
+             nU.toRotationMatrix(uU), this._pivotMatrix.multiplyToRef(UU, oU.m.Matrix[4]), oU.m.Matrix[4].multiplyToRef(uU, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
+           } else oU.e.ComposeToRef(pU, nU, NU, this._localMatrix);
+           if (gU && gU.getWorldMatrix) {
+             if (uU && gU.computeWorldMatrix(uU), this.billboardMode) {
+               if (this._transformToBoneReferal) {
+                 const UU = this.parent;
+                 UU.getSkeleton().prepare(), UU.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), oU.m.Matrix[7])
+               } else oU.m.Matrix[7].XM(gU.getWorldMatrix());
+               const uU = oU.m.tL[5],
+                 FU = oU.m.tL[6],
+                 tU = oU.m.Quaternion[0];
+ ... (47 more added lines; see GitHub link above)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9206-L9213` → after: `L7483-L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7483-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7483-L7485) · [Before (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9206-L9213)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, UU._shouldRender()) {
-           if (this._renderId++, this.activeCamera = oU, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), UU.render(yU, qU)
+         _afterComputeWorldMatrix() {}
+         registerAfterWorldMatrixUpdate(UU) {
+           return this.onAfterWorldMatrixUpdateObservable.add(UU), this
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9215-L9225` → after: `L7487-L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7487-L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7487-L7488) · [Before (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9215-L9225)

```diff
-         this._intermediateRendering = !1
-       }
-       render() {
-         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.FQ) return;
-         const yU = this._renderingMeshEvaluationDepth;
-         try {
-           this._renderFrame(UU, oU)
-         } finally {
-           this._renderingMeshEvaluationDepth = yU
+         unregisterAfterWorldMatrixUpdate(UU) {
+           return this.onAfterWorldMatrixUpdateObservable.removeCallback(UU), this
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9227-L9233` → after: `L7490-L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7490-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7490-L7492) · [Before (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9227-L9233)

```diff
-       }
-       _renderFrame(UU, oU) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), CU.b.iW = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
-           for (const yU of this.activeCameras) this._checkCameraRenderTarget(yU);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let yU = 0, qU = this._beforeCameraUpdateStage; yU < qU.length; yU++) {
-           qU[yU].action()
+         getPositionInCameraSpace() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return UU || (UU = this.vY().activeCamera), oU.p.TransformCoordinates(this.getAbsolutePosition(), UU.getViewMatrix())
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9235-L9252` → after: `L7494-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7494-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7494-L7504) · [Before (L9235-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9235-L9252)

```diff
-         if (UU)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let yU = 0; yU < this.activeCameras.length; yU++) {
-               const UU = this.activeCameras[yU];
-               if (UU.update(), 0 !== UU.cameraRigMode)
-                 for (let oU = 0; oU < UU._rigCameras.length; oU++) UU._rigCameras[oU].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let yU = 0; yU < this.activeCamera._rigCameras.length; yU++) this.activeCamera._rigCameras[yU].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(UU, oU);
-         else {
-           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
-           const UU = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
-           if (this.renderTargetsEnabled) {
-             qU.m.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
-             for (let oU = 0; oU < this.customRenderTargets.length; oU++) {
-               const yU = this.customRenderTargets[oU],
- ... (2 more removed lines; see GitHub link above)
+         getDistanceToCamera() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return UU || (UU = this.vY().activeCamera), this.getAbsolutePosition().subtract(UU.globalPosition).length()
+         }
+         clone(uU, FU, tU) {
+           const aU = dU.b.Clone((() => new UU(uU, this.vY())), this);
+           if (aU.name = uU, aU.id = uU, FU && (aU.parent = FU), !tU) {
+             const UU = this.getDescendants(!0);
+             for (let FU = 0; FU < UU.length; FU++) {
+               const tU = UU[FU];
+               tU.clone && tU.clone(uU + "." + tU.name, aU)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9271-L9280` → after: `L7509-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7509-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7509-L7511) · [Before (L9271-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9271-L9280)

```diff
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let yU = 0, qU = this._afterRenderStage; yU < qU.length; yU++) {
-           qU[yU].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let UU = 0; UU < this._toBeDisposed.length; UU++) {
-             const oU = this._toBeDisposed[UU];
-             oU && oU.dispose()
-           }
-           this._toBeDisposed.length = 0
+         serialize(UU) {
+           const uU = dU.b.Serialize(this, UU);
+           return uU.type = this.getClassName(), uU.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(uU), uU.localMatrix = this.getPivotMatrix().opU(), uU.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (uU.fY = !0), dU.b.AppendSerializedAnimation … [truncated]
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9282-L9303` → after: `L7513-L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7513-L7515) · [Before (L9282-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9282-L9303)

```diff
-         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
-       }
-       freezeMaterials() {
-         for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].freeze()
-       }
-       unfreezeMaterials() {
-         for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].unfreeze()
-       }
-       dispose() {
-         if (this.FQ) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const UU of this._activeAnimatables) UU.onAnimationEndObservable.clear(), UU.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const UU = this._activeRequests.slice();
- ... (6 more removed lines; see GitHub link above)
+         getChildTransformNodes(uU, FU) {
+           const tU = [];
+           return this._getDescendants(tU, uU, (uU => (!FU || FU(uU)) && uU instanceof UU)), tU
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9305-L9322` → after: `L7517-L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7517-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7517-L7521) · [Before (L9305-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9305-L9322)

```diff
-         this.detachControl();
-         const oU = this._engine.getInputElement?.();
-         if (oU)
-           for (let DU = 0; DU < this.cameras.length; DU++) this.cameras[DU].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (UU => UU.dispose(!0))), this._disp … [truncated]
-         const yU = this.cameras;
-         this._disposeList(yU), this._disposeList(this.TY), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
-         let qU = this._engine.scenes.indexOf(this);
-         if (qU > -1 && this._engine.scenes.splice(qU, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, CU.e)(), eU.c._LastCreatedScene === this) {
-           eU.c._LastCreatedScene = null;
-           let UU = eU.c.Instances.length - 1;
-           for (; UU >= 0;) {
-             const oU = eU.c.Instances[UU];
-             if (oU.scenes.length > 0) {
-               eU.c._LastCreatedScene = oU.scenes[this._engine.scenes.length - 1];
-               break
- ... (2 more removed lines; see GitHub link above)
+         dispose(UU) {
+           let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this.vY().stopAnimation(this), this.vY().removeTransformNode(this), this._parentContainer) {
+             const UU = this._parentContainer.transformNodes.indexOf(this);
+             UU > -1 && this._parentContainer.transformNodes.splice(UU, 1), this._parentContainer = null
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9325-L9344` → after: `L7529-L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7529-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7529-L7541) · [Before (L9325-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9325-L9344)

```diff
-         qU = this._engine._virtualScenes.indexOf(this), qU > -1 && this._engine._virtualScenes.splice(qU, 1), this._engine.wipeCaches(!0), this.fW.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
-       }
-       _disposeList(UU, oU) {
-         const yU = UU.slice(0);
-         oU = oU ?? (UU => UU.dispose());
-         for (const qU of yU) oU(qU);
-         UU.length = 0
-       }
-       get FQ() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let UU = 0; UU < this.meshes.length; UU++) {
-           const oU = this.meshes[UU].geometry;
-           oU && oU.clearCachedData()
-         }
- ... (4 more removed lines; see GitHub link above)
+         normalizeToUnitCube() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             FU = arguments.length > 2 ? arguments[2] : void 0,
+             tU = null,
+             aU = null;
+           uU && (this.rotationQuaternion ? (aU = this.rotationQuaternion.clone(), this.rotationQuaternion.lFU(0, 0, 0, 1)) : this.rotation && (tU = this.rotation.clone(), this.rotation.lFU(0, 0, 0)));
+           const gU = this.getHierarchyBoundingVectors(UU, FU),
+             pU = gU.max.subtract(gU.min),
+             nU = Math.max(pU.x, pU.y, pU.z);
+           if (0 === nU) return this;
+           const NU = 1 / nU;
+           return this.Qo.scaleInPlace(NU), uU && (this.rotationQuaternion && aU ? this.rotationQuaternion.XM(aU) : this.rotation && tU && this.rotation.XM(tU)), this
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9346-L9364` → after: `L7543-L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7543-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7543-L7544) · [Before (L9346-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9346-L9364)

```diff
-       }
-       getWorldExtends(UU) {
-         const oU = new nU.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           yU = new nU.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         UU = UU || (() => !0);
-         const qU = this.meshes.filter(UU);
-         for (const RU of qU) {
-           if (RU.computeWorldMatrix(!0), !RU.ZY || 0 === RU.ZY.length || RU.infiniteDistance) continue;
-           const UU = RU.n_(),
-             qU = UU.boundingBox.minimumWorld,
-             DU = UU.boundingBox.maximumWorld;
-           nU.q.CheckExtends(qU, oU, yU), nU.q.CheckExtends(DU, oU, yU)
-         }
-         return oU.x === Number.MAX_VALUE ? {
-           min: nU.q.Zero(),
-           max: nU.q.Zero()
- ... (3 more removed lines; see GitHub link above)
+         _syncAbsoluteScalingAndRotation() {
+           this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9366-L9420` → after: `L7546-L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7546-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7546-L7680) · [Before (L9366-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9366-L9420)

```diff
-       }
-       createPickingRay(UU, oU, yU, qU) {
-         throw (0, lU.k)("Ray")
-       }
-       createPickingRayToRef(UU, oU, yU, qU, RU) {
-         throw (0, lU.k)("Ray")
-       }
-       createPickingRayInCameraSpace(UU, oU, yU) {
-         throw (0, lU.k)("Ray")
-       }
-       createPickingRayInCameraSpaceToRef(UU, oU, yU, qU) {
-         throw (0, lU.k)("Ray")
-       }
-       OP(UU, oU, yU, qU, RU, DU) {
-         const VU = (0, lU.k)("Ray", !0);
-         return VU && yy.d.Warn(VU), new PU.d
- ... (39 more removed lines; see GitHub link above)
+       }, (() => {
+         const dU = "function" === typeof Symbol && Symbol.metadata ? Object.create(eU[Symbol.metadata] ?? null) : void 0;
+         uU = [(0, NU.I)("position")], FU = [(0, NU.I)("rotation")], tU = [(0, NU.A)("rotationQuaternion")], aU = [(0, NU.I)("Qo")], gU = [(0, NU.K)("billboardMode")], pU = [(0, NU.K)()], KU = [(0, NU.K)("infiniteDistance")], xU = [(0, NU.K)()], LU = [(0, NU.K)()], (0, nU.j)(null, … [truncated]
+           kind: "field",
+           name: "_position",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "_position" in UU,
+             get: UU => UU._position,
+             set: (UU, uU) => {
+               UU._position = uU
+             }
+           },
+           metadata: dU
+         }, bU, qU), (0, nU.j)(null, null, FU, {
+ ... (119 more added lines; see GitHub link above)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9422-L9591` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7682) · [Before (L9422-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9422-L9591)

```diff
-         return qU
-       }
-       getMeshesByTags(UU, oU) {
-         return this._getByTags(this.meshes, UU, oU)
-       }
-       getCamerasByTags(UU, oU) {
-         return this._getByTags(this.cameras, UU, oU)
-       }
-       getLightsByTags(UU, oU) {
-         return this._getByTags(this.lights, UU, oU)
-       }
-       getMaterialByTags(UU, oU) {
-         return this._getByTags(this.materials, UU, oU).concat(this._getByTags(this.multiMaterials, UU, oU))
-       }
-       getTransformNodesByTags(UU, oU) {
-         return this._getByTags(this.transformNodes, UU, oU)
- ... (154 more removed lines; see GitHub link above)
+         WU.b.ParseAnimationRanges(tU, UU, uU)
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9598-L9599` → after: `L7689-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7689-L7690) · [Before (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9598-L9599)

```diff
-       My || (My = !0, (0, qy.e)("BABYLON.Scene", ky))
-     }(fU = ky.prototype).sortActiveAnimatables ?? (fU.sortActiveAnimatables = (0, lU.h)("Scene", "sortActiveAnimatables")), (Uo = ky.prototype).beginWeightedAnimation ?? (Uo.beginWeightedAnimation = (0, lU.h)("Scene", "beginWeightedAnimation")), (oo = ky.prototype).beginAnimation … [truncated]
+       bU || (bU = !0, LU.Parse = eU)
+     }(tU = LU.prototype).I6 ?? (tU.I6 = (0, xU.g)("TransformNode", "I6")), (aU = LU.prototype).applyImpulse ?? (aU.applyImpulse = (0, xU.g)("TransformNode", "applyImpulse")), (gU = LU.prototype).applyAngularImpulse ?? (gU.applyAngularImpulse = (0, xU.g)("TransformNode", "applyAng … [truncated]
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9601-L9627` → after: `L7692-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7692-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7692-L7700) · [Before (L9601-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9601-L9627)

```diff
-   43553: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => qU,
-       f: () => RU
-     });
-     class qU {}
-     qU.NAME_EFFECTLAYER = "EffectLayer", qU.NAME_LAYER = "Layer", qU.NAME_LENSFLARESYSTEM = "LensFlareSystem", qU.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", qU.NAME_PARTICLESYSTEM = "ParticleSystem", qU.NAME_GAMEPAD = "Gamepad", qU.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class RU extends Array {
-       constructor(UU) {
-         super(...UU)
-       }
-       static Create() {
-         return Object.create(RU.prototype)
-       }
-       registerStep(UU, oU, yU) {
-         let qU, RU = 0;
- ... (11 more removed lines; see GitHub link above)
+   44185: (UU, uU, FU) => {
+     function tU(UU, uU, FU) {
+       try {
+         const tU = UU.next();
+         tU.done ? uU(tU) : tU.value ? tU.value.then((() => {
+           tU.value = void 0, uU(tU)
+         }), FU) : uU(tU)
+       } catch (tU) {
+         FU(tU)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9640-L9643` → after: `L7704-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7704-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7704-L7710) · [Before (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9640-L9643)

```diff
-     function qU(UU, oU, yU, qU, RU, DU) {
-       function VU(UU) {
-         if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
-         return UU
+     function aU() {
+       let UU, uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
+       return (FU, aU, gU) => {
+         const pU = performance.now();
+         void 0 === UU || pU - UU > uU ? (UU = pU, setTimeout((() => {
+           tU(FU, aU, gU)
+         }), 0)) : tU(FU, aU, gU)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9666-L9668` → after: `L7714-L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7714-L7724) · [Before (L9666-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9666-L9668)

```diff
-     function RU(UU, oU, yU) {
-       for (var qU = arguments.length > 2, RU = 0; RU < oU.length; RU++) yU = qU ? oU[RU].call(UU, yU) : oU[RU].call(UU);
-       return qU ? yU : void 0
+     function gU(UU, uU, FU, tU, aU) {
+       const gU = () => {
+         let pU;
+         const nU = UU => {
+           UU.done ? FU(UU.value) : void 0 === pU ? pU = !0 : gU()
+         };
+         do {
+           pU = void 0, aU && aU.aborted ? tU(new Error("Aborted")) : uU(UU, nU, tU), void 0 === pU && (pU = !1)
+         } while (pU)
+       };
+       gU()
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9671-L9675` → after: `L7727-L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7727-L7731) · [Before (L9671-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9671-L9675)

```diff
-     function DU(UU, oU, yU) {
-       return "symbol" === typeof oU && (oU = oU.description ? "[".concat(oU.description, "]") : ""), Object.defineProperty(UU, "name", {
-         configurable: !0,
-         value: yU ? "".concat(yU, " ", oU) : oU
-       })
+     function pU(UU, uU) {
+       let FU;
+       return gU(UU, tU, (UU => FU = UU), (UU => {
+         throw UU
+       }), uU), FU
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9677-L9683` → after: `L7733-L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7733-L7736) · [Before (L9677-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9677-L9683)

```diff
-     Object.create;
-     Object.create;
- 
-     function VU(UU, oU, yU, qU) {
-       if ("a" === yU && !qU) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof oU ? UU !== oU || !qU : !oU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === yU ? qU : "a" === yU ? qU.call(UU) : qU ? qU.value : oU.get(UU)
+     async function nU(UU, uU, FU) {
+       return await new Promise(((tU, aU) => {
+         gU(UU, uU, tU, aU, FU)
+       }))
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9686-L9690` → after: `L7739-L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7739-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7739-L7742) · [Before (L9686-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9686-L9690)

```diff
-     function kU(UU, oU, yU, qU, RU) {
-       if ("m" === qU) throw new TypeError("Private method is not writable");
-       if ("a" === qU && !RU) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof oU ? UU !== oU || !RU : !oU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === qU ? RU.call(UU, yU) : RU ? RU.value = yU : oU.set(UU, yU), yU
+     function NU(UU, uU) {
+       return function() {
+         return pU(UU(...arguments), uU)
+       }
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9692` → after: `L7744-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7744-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/313.js#L7744-L7749) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/313.js#L9692)

```diff
-     "function" === typeof SuppressedError && SuppressedError
+     FU.d(uU, {
+       c: () => aU,
+       g: () => NU,
+       i: () => nU,
+       l: () => pU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L2)

```diff
- export const ids = [314, 703];
+ export const ids = [314];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L232) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   43243: (UU, oU, yU) => {
+   43903: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => nU,
+       g: () => LU,
+       j: () => dU,
+       n: () => NU
+     });
+     var tU = FU(43700),
+       aU = FU(42047),
+       gU = FU(43825),
+       pU = FU(43744);
+     class nU {
+       get uZ() {
+         return this._isDisposed
+       }
+       constructor(UU, uU, FU) {
+ ... (213 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L10` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L237-L238) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
+       get underlyingResource() {
+         return null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L12-L13` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L240-L241) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersStore : qU.ShadersStoreWGSL
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = tU._Counter++
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L15-L16` → after: `L243-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L243-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L243-L365) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.IncludesShadersStore : qU.IncludesShadersStoreWGSL
+     }
+     tU._Counter = 0
+   },
+   43899: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => gU
+     });
+     var tU = FU(40401),
+       aU = FU(43903);
+     class gU {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+       }
+       getNormal() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+ ... (107 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L23` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L369-L371) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L21-L23)

```diff
-   66775: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       postprocessVertexShader: () => VU
+   43673: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => qU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L25-L31` → after: `L373-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L373-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/314.js#L373-L9690) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/314.js#L25-L31)

```diff
-     var qU = yU(43243);
-     const RU = "postprocessVertexShader",
-       DU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
+     var tU = FU(40427),
+       aU = FU(43629),
+       gU = FU(40425),
+       pU = FU(42047),
+       nU = FU(40420),
+       NU = FU(43681);
+     class dU {
+       constructor() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, UU && this.reset()
+       }
+       get isDirty() {
+         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
+       }
+       get zOffset() {
+         return this._zOffset
+ ... (9302 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L2)

```diff
- export const ids = [315];
+ export const ids = [315, 706];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   43449: (UU, oU, yU) => {
+   43635: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L12)

```diff
-       b: () => hU,
-       e: () => TU,
-       f: () => MU,
-       i: () => PU,
-       k: () => ZU,
-       l: () => kU,
-       p: () => nU
+       b: () => tU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L278-L724` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L10) · [Before (L278-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L278-L724)

```diff
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(UU) {
-         this._lines.length = 0;
-         for (const oU of UU) {
-           if (!oU || "\r" === oU) continue;
-           if ("#" === oU[0]) {
-             this._lines.push(oU);
-             continue
- ... (431 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersRepository : tU.ShadersRepositoryWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L726-L773` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L13) · [Before (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L726-L773)

```diff
-       const RU = new Uint8Array(oU);
-       return qU && RU.set(new Uint8Array(qU)), RU
-     }
-   },
-   43262: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => ZU,
-       d: () => nU,
-       h: () => MU,
-       k: () => RU
-     });
-     const qU = {};
- 
-     function RU(UU) {
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !qU[UU]) return qU[UU] = !0, `${UU} needs to be imported before as it contains a side-effect required by your code.`
-     }
- ... (32 more removed lines; see GitHub link above)
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersStore : tU.ShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L775-L822` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L15-L16) · [Before (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L775-L822)

```diff
-     }
-   },
-   43250: (UU, oU, yU) => {
-     function qU() {
-       return "undefined" !== typeof window
-     }
- 
-     function RU() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function DU() {
-       return "undefined" !== typeof document
-     }
- 
-     function VU(UU) {
- ... (32 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.IncludesShadersStore : tU.IncludesShadersStoreWGSL
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L826-L837` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L21-L23) · [Before (L826-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L826-L837)

```diff
-   43432: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => AU,
-       f: () => FU,
-       h: () => JU,
-       k: () => YU,
-       m: () => aU,
-       q: () => sU,
-       u: () => rU,
-       x: () => zU,
-       z: () => OU,
-       D: () => eU
+   67296: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       postprocessVertexShader: () => pU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L839-L867` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L25-L28) · [Before (L839-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L839-L867)

```diff
-     var qU = yU(43440),
-       RU = yU(43250),
-       DU = yU(40003);
-     class VU {}
-     VU.FilesToLoad = {};
-     var kU = yU(43443),
-       MU = yU(43447),
-       ZU = yU(39996),
-       nU = yU(43259),
-       TU = yU(43265),
-       hU = yU(41680),
-       PU = yU(43272),
-       pU = yU(43449);
-     const mU = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
-     class CU extends kU.g {
-       constructor(UU, oU) {
- ... (13 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "postprocessVertexShader",
+       gU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L869-L1506` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/315.js#L30-L31) · [Before (L869-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/315.js#L869-L1506)

```diff
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (yU, qU, RU) => 0 !== qU.status || RU >= UU || -1 !== yU.indexOf("file:") ? -1 : Math.pow(2, RU) * oU
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: UU => UU,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: UU => UU,
-         CleanUrl: UU => UU = UU.replace(/#/gm, "%23")
-       },
-       eU = (UU, oU) => {
-         if ((!UU || 0 !== UU.indexOf("data:")) && FU.CorsBehavior)
- ... (622 more removed lines; see GitHub link above)
+       name: aU,
+       shader: gU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   43488: (UU, oU, yU) => {
+   43825: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L6)

```diff
-       e: () => DU
+       d: () => WU,
+       g: () => oU,
+       k: () => NU,
+       n: () => KU,
+       p: () => dU,
+       t: () => nU,
+       x: () => AU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8-L31` → after: `L14-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L14-L44) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L31)

```diff
-     var qU = yU(41680),
-       RU = yU(40021);
-     class DU {
-       static Instantiate(UU) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[UU]) return this.RegisteredExternalClasses[UU];
-         const oU = (0, RU.b)(UU);
-         if (oU) return oU;
-         qU.d.Warn(UU + " not found, you may have missed an import.");
-         const yU = UU.split(".");
-         let DU = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let qU = 0, RU = yU.length; qU < RU; qU++) DU = DU[yU[qU]];
-         return "function" !== typeof DU ? null : DU
-       }
-     }
-     DU.RegisteredExternalClasses = {}
-   },
- ... (8 more removed lines; see GitHub link above)
+     var tU = FU(42047),
+       aU = FU(43832);
+ 
+     function gU(UU, uU, FU, tU) {
+       switch (uU) {
+         case 5120: {
+           let uU = UU.getInt8(FU);
+           return tU && (uU = Math.max(uU / 127, -1)), uU
+         }
+         case 5121: {
+           let uU = UU.getUint8(FU);
+           return tU && (uU /= 255), uU
+         }
+         case 5122: {
+           let uU = UU.getInt16(FU, !0);
+           return tU && (uU = Math.max(uU / 32767, -1)), uU
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L34-L35` → after: `L47-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L47-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L47-L78) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L34-L35)

```diff
-   },
-   43315: (UU, oU, yU) => {
+ 
+     function pU(UU, uU, FU, tU, gU) {
+       switch (uU) {
+         case 5120:
+           tU && (gU = Math.round(127 * gU)), UU.setInt8(FU, gU);
+           break;
+         case 5121:
+           tU && (gU = Math.round(255 * gU)), UU.setUint8(FU, gU);
+           break;
+         case 5122:
+           tU && (gU = Math.round(32767 * gU)), UU.setInt16(FU, gU, !0);
+           break;
+         case 5123:
+           tU && (gU = Math.round(65535 * gU)), UU.setUint16(FU, gU, !0);
+           break;
+         case 5131:
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L37-L41` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L80-L94) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L37-L41)

```diff
-       let oU = 1;
-       do {
-         oU *= 2
-       } while (oU < UU);
-       return oU === UU
+       switch (UU) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${UU}'`)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L44-L45` → after: `L97-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L97-L118) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L44-L45)

```diff
-     function RU(UU, oU, yU) {
-       return UU * (1 - yU) + oU * yU
+     function NU(UU, uU, FU, tU, aU, NU, dU, AU) {
+       const oU = new Array(tU),
+         WU = new Array(tU);
+       if (UU instanceof Array) {
+         let aU = uU / 4;
+         const gU = FU / 4;
+         for (let uU = 0; uU < NU; uU += tU) {
+           for (let uU = 0; uU < tU; uU++) oU[uU] = WU[uU] = UU[aU + uU];
+           AU(WU, uU);
+           for (let uU = 0; uU < tU; uU++) oU[uU] !== WU[uU] && (UU[aU + uU] = WU[uU]);
+           aU += gU
+         }
+       } else {
+         const KU = ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
+           xU = nU(aU);
+         for (let UU = 0; UU < NU; UU += tU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L48-L51` → after: `L121-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L121-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L121-L141) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L48-L51)

```diff
-     function DU(UU) {
-       const oU = VU(UU),
-         yU = kU(UU);
-       return oU - UU > UU - yU ? yU : oU
+     function dU(UU, uU, FU, aU, gU, pU, dU, AU) {
+       const oU = uU * nU(FU),
+         WU = dU * uU;
+       if (5126 !== FU || gU !== oU) {
+         const tU = new Float32Array(WU);
+         return NU(UU, aU, gU, uU, FU, WU, pU, ((UU, FU) => {
+           for (let aU = 0; aU < uU; aU++) tU[FU + aU] = UU[aU]
+         })), tU
+       }
+       if (!(UU instanceof Array || UU instanceof Float32Array) || 0 !== aU || UU.length !== WU) {
+         if (UU instanceof Array) {
+           const uU = aU / 4;
+           return UU.slice(uU, uU + WU)
+         }
+         if (ArrayBuffer.isView(UU)) {
+           const uU = UU.byteOffset + aU;
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L54-L55` → after: `L144-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L144-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L144-L195) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L54-L55)

```diff
-     function VU(UU) {
-       return UU--, UU |= UU >> 1, UU |= UU >> 2, UU |= UU >> 4, UU |= UU >> 8, UU |= UU >> 16, ++UU
+     function AU(UU, uU, FU, aU, gU, pU, dU) {
+       const AU = nU(FU),
+         oU = function(UU) {
+           switch (UU) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L58-L59` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L198-L216) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L58-L59)

```diff
-     function kU(UU) {
-       return UU |= UU >> 1, UU |= UU >> 2, UU |= UU >> 4, UU |= UU >> 8, (UU |= UU >> 16) - (UU >> 1)
+     function oU(UU, uU, FU, aU, gU, pU, dU, AU) {
+       const oU = uU * nU(FU),
+         WU = dU * uU;
+       if (AU.length !== WU) throw new Error("Output length is not valid");
+       if (5126 === FU && gU === oU)
+         if (UU instanceof Array) {
+           const uU = aU / 4;
+           AU.set(UU, uU)
+         } else if (ArrayBuffer.isView(UU)) {
+         const uU = UU.byteOffset + aU;
+         if (0 !== (3 & uU)) return tU.c.Warn("Float array must be aligned to 4-bytes border"), void AU.set(new Float32Array(UU.buffer.slice(uU, uU + WU * Float32Array.BYTES_PER_ELEMENT)));
+         const FU = new Float32Array(UU.buffer, uU, WU);
+         AU.set(FU)
+       } else {
+         const uU = new Float32Array(UU, aU, WU);
+         AU.set(uU)
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L63-L74` → after: `L220-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L220-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L220-L234) · [Before (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L63-L74)

```diff
-       let yU;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           yU = kU(UU);
-           break;
-         case 2:
-           yU = DU(UU);
-           break;
-         default:
-           yU = VU(UU)
-       }
-       return Math.min(yU, oU)
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (Array.isArray(UU)) {
+         for (let aU = 0; aU < uU; aU++)
+           if (UU[FU + aU] - tU > 65535) return !0;
+         return !1
+       }
+       return 4 === UU.BYTES_PER_ELEMENT
+     }
+ 
+     function KU(UU) {
+       const uU = UU.buffer;
+       if (uU instanceof ArrayBuffer) return UU;
+       const FU = new ArrayBuffer(UU.byteLength);
+       return new Uint8Array(FU).set(new Uint8Array(uU, UU.byteOffset, UU.byteLength)), FU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L84` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L237) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L84)

```diff
-   43483: (UU, oU, yU) => {
+   43662: (UU, uU, FU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L86-L87` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L239-L240) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L86-L87)

```diff
-       e: () => FU,
-       i: () => lU,
+       d: () => PU,
+       h: () => sU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L105-L127` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L246-L247) · [Before (L105-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L105-L127)

```diff
-       static get BaseUrl() {
-         return hU.f.BaseUrl
-       }
-       static set BaseUrl(UU) {
-         hU.f.BaseUrl = UU
-       }
-       static get CleanUrl() {
-         return hU.f.CleanUrl
-       }
-       static set CleanUrl(UU) {
-         hU.f.CleanUrl = UU
-       }
-       static IsAbsoluteUrl(UU) {
-         return 0 === UU.indexOf("//") || -1 !== UU.indexOf("://") && (-1 !== UU.indexOf(".") && (-1 !== UU.indexOf("/") && (!(UU.indexOf(":") > UU.indexOf("/")) && (UU.indexOf("://") < UU.indexOf(".") || (0 === UU.indexOf("data:") || 0 === UU.indexOf("blob:"))))))
-       }
-       static set ScriptBaseUrl(UU) {
- ... (7 more removed lines; see GitHub link above)
+       constructor() {
+         this.children = []
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L129-L148` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L249-L250) · [Before (L129-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L129-L148)

```diff
-       static set ScriptPreprocessUrl(UU) {
-         hU.f.ScriptPreprocessUrl = UU
-       }
-       static get ScriptPreprocessUrl() {
-         return hU.f.ScriptPreprocessUrl
-       }
-       static get DefaultRetryStrategy() {
-         return hU.f.DefaultRetryStrategy
-       }
-       static set DefaultRetryStrategy(UU) {
-         hU.f.DefaultRetryStrategy = UU
-       }
-       static get CorsBehavior() {
-         return hU.f.CorsBehavior
-       }
-       static set CorsBehavior(UU) {
- ... (4 more removed lines; see GitHub link above)
+       isValid(UU) {
+         return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L150-L151` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L252-L274) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L150-L151)

```diff
-       static set UseFallbackTexture(UU) {
-         TU.c.UseFallbackTexture = UU
+       process(UU, uU, FU) {
+         let tU = "";
+         if (this.line) {
+           let FU = this.line;
+           const aU = uU.processor;
+           if (aU) {
+             aU.lineProcessor && (FU = aU.lineProcessor(FU, uU.isFragment, uU.processingContext));
+             const tU = uU.processor?.attributeKeywordName ?? "attribute",
+               gU = uU.isFragment && uU.processor?.varyingFragmentKeywordName ? uU.processor?.varyingFragmentKeywordName : !uU.isFragment && uU.processor?.varyingVertexKeywordName ? uU.processor?.varyingVertexKeywordName : "varying";
+             if (!uU.isFragment && aU.attributeProcessor && this.line.startsWith(tU)) FU = aU.attributeProcessor(this.line, UU, uU.processingContext);
+             else if (aU.varyingProcessor && (aU.varyingCheck?.(this.line, uU.isFragment) || !aU.varyingCheck && this.line.startsWith(gU))) FU = aU.varyingProcessor(this.line, uU.isFragment, UU, uU.processingContext);
+             else if (aU.uniformProcessor && aU.uniformRegexp && aU.uniformRegexp.test(this.line)) uU.lookForClosingBracketForUniformBuffer || (FU = aU.uniformProcessor(this.line, uU.isFragment, UU, uU.processingContext));
+             else if (aU.uniformBufferProcessor && aU.uniformBufferRegexp && aU.uniformBufferRegexp.test(this.line)) uU.lookForClosingBracketForUniformBuffer || (FU = aU.uniformBufferProcessor(this.line, uU.isFragment, uU.processingContext), uU.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (aU.textureProcessor && aU.textureRegexp && aU.textureRegexp.test(this.line)) FU = aU.textureProcessor(this.line, uU.isFragment, UU, uU.processingContext);
+             else if ((aU.uniformProcessor || aU.uniformBufferProcessor) && this.line.startsWith("uniform") && !uU.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? aU.uniformProcessor && (FU = aU.uniformProcessor(this.line, uU.isFragment, UU, uU.processingContext)) : aU.uniformBufferProcessor && (FU = aU.uniformBufferProcessor(this.line, uU.isFragment,  … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L153-L154` → after: `L276-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L276-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L276-L311) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return pU.e.RegisteredExternalClasses
+     }
+     class aU {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(UU) {
+         this._lines.length = 0;
+         for (const uU of UU) {
+           if (!uU || "\r" === uU) continue;
+           if ("#" === uU[0]) {
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L156-L157` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L313-L320) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(UU) {
-         pU.e.RegisteredExternalClasses = UU
+     }
+     class gU extends tU {
+       process(UU, uU, FU) {
+         for (let tU = 0; tU < this.children.length; tU++) {
+           const aU = this.children[tU];
+           if (aU.isValid(UU)) return aU.process(UU, uU, FU)
+         }
+         return ""
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L159-L160` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L322-L325) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return TU.c.FallbackTexture
+     }
+     class pU extends tU {
+       isValid(UU) {
+         return this.testExpression.isTrue(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L162-L163` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L327-L330) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L162-L163)

```diff
-       static set fallbackTexture(UU) {
-         TU.c.FallbackTexture = UU
+     }
+     class nU {
+       isTrue(UU) {
+         return !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L165-L167` → after: `L332-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L332-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L332-L375) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L165-L167)

```diff
-       static FetchToRef(UU, oU, yU, qU, RU, DU) {
-         const VU = 4 * ((Math.abs(UU) * yU % yU | 0) + (Math.abs(oU) * qU % qU | 0) * yU);
-         DU.r = RU[VU] / 255, DU.g = RU[VU + 1] / 255, DU.b = RU[VU + 2] / 255, DU.a = RU[VU + 3] / 255
+       static postfixToInfix(UU) {
+         const uU = [];
+         for (const FU of UU)
+           if (void 0 === nU._OperatorPriority[FU]) uU.push(FU);
+           else {
+             const UU = uU[uU.length - 1],
+               tU = uU[uU.length - 2];
+             uU.length -= 2, uU.push(`(${tU}${FU}${UU})`)
+           } return uU[uU.length - 1]
+       }
+       static infixToPostfix(UU) {
+         const uU = nU._InfixToPostfixCache.get(UU);
+         if (uU) return uU.accessTime = Date.now(), uU.result;
+         if (!UU.includes("&&") && !UU.includes("||") && !UU.includes(")") && !UU.includes("(")) return [UU];
+         const FU = [];
+         let tU = -1;
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L169-L170` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L377-L379) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L169-L170)

```diff
-       static Mix(UU, oU, yU) {
-         return 0
+       static ClearCache() {
+         const UU = Array.from(nU._InfixToPostfixCache.entries()).sort(((UU, uU) => UU[1].accessTime - uU[1].accessTime));
+         for (let uU = 0; uU < nU.InfixToPostfixCacheCleanupSize; uU++) nU._InfixToPostfixCache.delete(UU[uU][0])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L172-L173` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L381-L391) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L172-L173)

```diff
-       static Instantiate(UU) {
-         return pU.e.Instantiate(UU)
+     }
+     nU.InfixToPostfixCacheLimitSize = 5e4, nU.InfixToPostfixCacheCleanupSize = 25e3, nU._InfixToPostfixCache = new Map, nU._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, nU._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class NU extends nU {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = UU, this.not = uU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L175-L176` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L393-L395) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L175-L176)

```diff
-       static SetImmediate(UU) {
-         PU.b.SetImmediate(UU)
+       isTrue(UU) {
+         let uU = void 0 !== UU[this.define];
+         return this.not && (uU = !uU), uU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L178-L179` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L397-L400) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L178-L179)

```diff
-       static IsExponentOfTwo(UU) {
-         return !0
+     }
+     class dU extends nU {
+       isTrue(UU) {
+         return this.leftOperand.isTrue(UU) || this.rightOperand.isTrue(UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L181-L182` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L402-L405) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L181-L182)

```diff
-       static FloatRound(UU) {
-         return Math.fround(UU)
+     }
+     class AU extends nU {
+       isTrue(UU) {
+         return this.leftOperand.isTrue(UU) && this.rightOperand.isTrue(UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L184-L186` → after: `L407-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L407-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L407-L439) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L184-L186)

```diff
-       static GetFilename(UU) {
-         const oU = UU.lastIndexOf("/");
-         return oU < 0 ? UU : UU.substring(oU + 1)
+     }
+     class oU extends nU {
+       constructor(UU, uU, FU) {
+         super(), this.define = UU, this.operand = uU, this.testValue = FU
+       }
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
+       }
+       isTrue(UU) {
+         let uU = !1;
+         const FU = parseInt(void 0 != UU[this.define] ? UU[this.define] : this.define),
+           tU = parseInt(void 0 != UU[this.testValue] ? UU[this.testValue] : this.testValue);
+         if (isNaN(FU) || isNaN(tU)) return !1;
+         switch (this.operand) {
+           case ">":
+             uU = FU > tU;
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L188-L191` → after: `L441-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L441-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L441-L485) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L188-L191)

```diff
-       static GetFolderPath(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const yU = UU.lastIndexOf("/");
-         return yU < 0 ? oU ? UU : "" : UU.substring(0, yU + 1)
+     }
+     var WU = FU(43658),
+       KU = FU(43654);
+     const xU = /defined\s*?\((.+?)\)/g,
+       LU = /defined\s*?\[(.+?)\]/g,
+       eU = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       bU = /__decl__/,
+       qU = /light\{X\}.(\w*)/g,
+       CU = /\{X\}/g,
+       vU = [],
+       iU = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function sU(UU) {
+       UU.processor && UU.processor.initializeShaders && UU.processor.initializeShaders(UU.processingContext)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L193-L194` → after: `L487-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L487-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L487-L537) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L193-L194)

```diff
-       static ToDegrees(UU) {
-         return 180 * UU / Math.PI
+     }
+ 
+     function hU(UU) {
+       const uU = /defined\((.+)\)/.exec(UU);
+       if (uU && uU.length) return new NU(uU[1].trim(), "!" === UU[0]);
+       const FU = ["==", "!=", ">=", "<=", "<", ">"];
+       let tU = "",
+         aU = 0;
+       for (tU of FU)
+         if (aU = UU.indexOf(tU), aU > -1) break;
+       if (-1 === aU) return new NU(UU);
+       const gU = UU.substring(0, aU).trim(),
+         pU = UU.substring(aU + tU.length).trim();
+       return new oU(gU, tU, pU)
+     }
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L196-L197` → after: `L539-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L539-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L539-L582) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L196-L197)

```diff
-       static ToRadians(UU) {
-         return UU * Math.PI / 180
+     }
+ 
+     function cU(UU, uU, FU) {
+       for (; UU.canRead;) {
+         UU.lineIndex++;
+         const aU = UU.currentLine;
+         if (aU.indexOf("#") >= 0) {
+           const tU = iU.exec(aU);
+           if (tU && tU.length) {
+             switch (tU[0]) {
+               case "#ifdef": {
+                 const tU = new gU;
+                 uU.children.push(tU);
+                 const pU = EU(aU, 6);
+                 tU.children.push(pU), yU(UU, tU, pU, FU);
+                 break
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L199-L203` → after: `L584-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L584-L598) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L199-L203)

```diff
-       static SmoothAngleChange(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const qU = this.ToRadians(UU),
-           RU = this.ToRadians(oU);
-         return this.ToDegrees(Math.atan2((1 - yU) * Math.sin(RU) + yU * Math.sin(qU), (1 - yU) * Math.cos(RU) + yU * Math.cos(qU)))
+       return !1
+     }
+ 
+     function zU(UU, uU, FU, gU) {
+       const pU = new tU,
+         nU = new aU;
+       return nU.lineIndex = -1, nU.lines = UU.split("\n"), cU(nU, pU, gU), pU.process(uU, FU, gU)
+     }
+ 
+     function JU(UU, uU) {
+       const FU = UU.defines,
+         tU = {};
+       for (const aU of FU) {
+         const UU = aU.replace("#define", "").replace(";", "").trim().split(" ");
+         tU[UU[0]] = UU.length > 1 ? UU[1] : ""
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L205-L206` → after: `L600-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L600-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L600-L643) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L205-L206)

```diff
-       static MakeArray(UU, oU) {
-         return !0 === oU || void 0 !== UU && null != UU ? Array.isArray(UU) ? UU : [UU] : null
+       return 0 === UU.processor?.shaderLanguage && (tU.GL_ES = "true"), tU.__VERSION__ = UU.version, tU[UU.platformName] = "true", (0, KU.k)(tU, uU?.isNDCHalfZRange, uU?.NpU, uU?.useExactSrgbConversions), tU
+     }
+ 
+     function SU(UU, uU, FU) {
+       let tU;
+       for (vU.length = 0; null !== (tU = eU.exec(UU));) vU.push(tU);
+       let aU = [UU],
+         gU = !1;
+       for (const nU of vU) {
+         let UU = nU[1];
+         if (-1 !== UU.indexOf("__decl__") && (UU = UU.replace(bU, ""), uU.supportsUniformBuffers && (UU = UU.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), UU += "Declaration"), !uU.includesShadersStore[UU]) {
+           const tU = uU.shadersRepository + "ShadersInclude/" + UU + ".fx";
+           return void ZU.loadFile(tU, (tU => {
+             uU.includesShadersStore[UU] = tU, SU(aU.join(""), uU, FU)
+           }))
+         } {
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L208-L209` → after: `L645-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L645-L651) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L208-L209)

```diff
-       static GetPointerPrefix(UU) {
-         return (0, DU.h)() && !window.PointerEvent ? "mouse" : "pointer"
+       vU.length = 0;
+       const pU = aU.join("");
+       gU ? SU(pU.toString(), uU, FU) : FU(pU)
+     }
+     const ZU = {
+       loadFile: (UU, uU, FU, tU, aU, gU) => {
+         throw (0, WU.i)("FileTools")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L211-L212` → after: `L653-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L653-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L653-L680) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L211-L212)

```diff
-       static SetCorsBehavior(UU, oU) {
-         (0, hU.D)(UU, oU)
+     }
+   },
+   43654: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => aU,
+       g: () => gU,
+       k: () => nU,
+       m: () => pU,
+       n: () => NU
+     });
+     var tU = FU(43658);
+     const aU = {};
+ 
+     function gU(UU, uU) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (uU ? uU + "\n" : "") + UU
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L214-L215` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L682-L724) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(UU, oU) {
-         oU.referrerPolicy = UU
+     }
+ 
+     function NU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         tU = arguments.length > 3 ? arguments[3] : void 0;
+       switch (UU) {
+         case 3: {
+           const UU = new Int8Array(uU);
+           return tU && UU.set(new Int8Array(tU)), UU
+         }
+         case 0: {
+           const UU = new Uint8Array(uU);
+           return tU && UU.set(new Uint8Array(tU)), UU
+         }
+         case 4: {
+           const UU = "number" !== typeof uU ? new Int16Array(uU) : new Int16Array(FU ? uU / 2 : uU);
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L217-L218` → after: `L726-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L726-L773) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return hU.f.PreprocessUrl
+       const aU = new Uint8Array(uU);
+       return tU && aU.set(new Uint8Array(tU)), aU
+     }
+   },
+   43658: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => dU,
+       c: () => AU,
+       g: () => NU,
+       i: () => aU
+     });
+     const tU = {};
+ 
+     function aU(UU) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !tU[UU]) return tU[UU] = !0, `${UU} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L220-L221` → after: `L775-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L775-L822) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L220-L221)

```diff
-       static set PreprocessUrl(UU) {
-         hU.f.PreprocessUrl = UU
+     }
+   },
+   43644: (UU, uU, FU) => {
+     function tU() {
+       return "undefined" !== typeof window
+     }
+ 
+     function aU() {
+       return "undefined" !== typeof navigator
+     }
+ 
+     function gU() {
+       return "undefined" !== typeof document
+     }
+ 
+     function pU(UU) {
+ ... (32 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L223-L224` → after: `L824-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L824-L855) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L223-L224)

```diff
-       static LoadImage(UU, oU, yU, qU, RU, DU) {
-         return (0, hU.q)(UU, oU, yU, qU, RU, DU)
+     }
+   },
+   43811: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => JU,
+       c: () => CU,
+       g: () => EU,
+       h: () => cU,
+       k: () => PU,
+       o: () => sU,
+       q: () => GU,
+       t: () => rU,
+       x: () => hU,
+       A: () => vU
+     });
+     var tU = FU(43813),
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L226-L227` → after: `L857-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L857-L860) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L227)

```diff
-       static LoadFile(UU, oU, yU, qU, RU, DU) {
-         return (0, hU.m)(UU, oU, yU, qU, RU, DU)
+     }
+     class bU extends nU.f {
+       constructor(UU, uU) {
+         super(UU, nU.e.RequestFileError), this.request = uU, this.name = "RequestFileError", nU.b._setPrototypeOf(this, bU.prototype)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L229-L237` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L862-L865) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L229-L237)

```diff
-       static async LoadFileAsync(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((yU, qU) => {
-           (0, hU.m)(UU, (UU => {
-             yU(UU)
-           }), void 0, void 0, oU, ((UU, oU) => {
-             qU(oU)
-           }))
-         }))
+     }
+     class qU extends nU.f {
+       constructor(UU, uU) {
+         super(UU, nU.e.ReadFileError), this.file = uU, this.name = "ReadFileError", nU.b._setPrototypeOf(this, qU.prototype)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L239-L243` → after: `L867-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L867-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L867-L914) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L239-L243)

```diff
-       static GetAssetUrl(UU) {
-         if (!UU) return "";
-         if (qU.AssetBaseUrl && UU.startsWith(qU._DefaultAssetsUrl)) {
-           const oU = qU.AssetBaseUrl.endsWith("/") ? qU.AssetBaseUrl.slice(0, -1) : qU.AssetBaseUrl;
-           return UU.replace(qU._DefaultAssetsUrl, oU)
+     }
+     const CU = {
+         DefaultRetryStrategy: class {
+           static ExponentialBackoff() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
+               uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
+             return (FU, tU, aU) => 0 !== tU.status || aU >= UU || -1 !== FU.indexOf("file:") ? -1 : Math.pow(2, aU) * uU
+           }
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: UU => UU,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: UU => UU,
+         CleanUrl: UU => UU = UU.replace(/#/gm, "%23")
+       },
+ ... (32 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L245-L269` → after: `L916-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L916-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L916-L928) · [Before (L245-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L245-L269)

```diff
-         return UU
-       }
-       static GetBabylonScriptURL(UU, oU) {
-         if (!UU) return "";
-         if (UU.startsWith(qU._DefaultCdnUrl))
-           if (qU.ScriptBaseUrl) {
-             const oU = qU.ScriptBaseUrl.endsWith("/") ? qU.ScriptBaseUrl.slice(0, -1) : qU.ScriptBaseUrl;
-             UU = UU.replace(qU._DefaultCdnUrl, oU)
-           } else if (qU._CdnVersion) {
-           const oU = `${qU._DefaultCdnUrl}/v${qU._CdnVersion}`;
-           UU.startsWith(oU) || (UU = UU.replace(qU._DefaultCdnUrl, oU))
-         }
-         return UU = qU.ScriptPreprocessUrl(UU), oU && !qU.IsAbsoluteUrl(UU) && (UU = qU.GetAbsoluteUrl(UU)), UU
-       }
-       static LoadBabylonScript(UU, oU, yU, RU) {
-         UU = qU.GetBabylonScriptURL(UU), qU.LoadScript(UU, oU, yU)
- ... (9 more removed lines; see GitHub link above)
+         let WU = !1;
+         if (UU instanceof ArrayBuffer || ArrayBuffer.isView(UU))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let uU;
+             uU = UU instanceof ArrayBuffer ? UU : (0, xU.n)(UU), gU = URL.createObjectURL(new Blob([uU], {
+               type: nU
+             })), WU = !0
+           } else gU = `data:${nU};base64,` + (0, NU.m)(UU);
+         else UU instanceof Blob ? (gU = URL.createObjectURL(UU), WU = !0) : (gU = CU.CleanUrl(UU), gU = CU.PreprocessUrl(gU));
+         const KU = uU => {
+           if (FU) {
+             const tU = gU || UU.toString();
+             FU(`Error while trying to load image: ${0===tU.indexOf("http")||tU.length<=128?tU:tU.slice(0,128)+"..."}`, uU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L271-L278` → after: `L930-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L930-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L930-L941) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L271-L278)

```diff
-           qU.LoadFile(UU, (UU => {
-             try {
-               Function(UU).apply(null), oU && oU()
-             } catch (qU) {
-               yU && yU("LoadScript Error", qU)
-             }
-           }), void 0, void 0, !1, ((UU, oU) => {
-             yU && yU("LoadScript Error", oU)
+         };
+         if (oU?._features.forceBitmapOverHTMLImageElement) return PU(gU, (tU => {
+           oU.createImageBitmap(new Blob([tU], {
+             type: nU
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...AU
+           }).then((UU => {
+             uU(UU), WU && URL.revokeObjectURL(gU)
+           })).catch((uU => {
+             FU && FU("Error while trying to load image: " + UU, uU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L281-L288` → after: `L951-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L951-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L951-L961) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L281-L288)

```diff
-       }
-       static _LoadScriptWeb(UU, oU, yU, qU) {
-         let RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
-           try {
-             importScripts(UU), oU && oU()
-           } catch (MU) {
-             yU?.(`Unable to load script '${UU}' in worker`, MU)
+         vU(gU, LU);
+         const eU = [],
+           bU = () => {
+             for (const UU of eU) UU.target.removeEventListener(UU.name, UU.handler);
+             eU.length = 0
+           };
+         eU.push({
+           target: LU,
+           name: "load",
+           handler: () => {
+             bU(), uU(LU), WU && LU.src && URL.revokeObjectURL(LU.src)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L290-L310` → after: `L963-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L963-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L963-L1020) · [Before (L290-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L290-L310)

```diff
-           return
-         }
-         if (!(0, DU.h)()) return void yU?.(`Cannot load script '${UU}' outside of a window or a worker`);
-         const VU = document.getElementsByTagName("head")[0],
-           kU = document.createElement("script");
-         RU ? (kU.setAttribute("type", "module"), kU.innerText = UU) : (kU.setAttribute("type", "text/javascript"), kU.setAttribute("src", UU)), qU && (kU.id = qU), kU.onload = () => {
-           oU && oU()
-         }, kU.onerror = oU => {
-           yU && yU(`Unable to load script '${UU}'`, oU)
-         }, VU.appendChild(kU)
-       }
-       static async LoadScriptAsync(UU, oU) {
-         return await new Promise(((yU, qU) => {
-           this.LoadScript(UU, (() => {
-             yU()
-           }), ((UU, oU) => {
- ... (5 more removed lines; see GitHub link above)
+         }), eU.push({
+           target: LU,
+           name: "error",
+           handler: UU => {
+             bU(), KU(UU), WU && LU.src && URL.revokeObjectURL(LU.src)
+           }
+         }), eU.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: UU => {
+             if (UU.blockedURI !== LU.src || "bo" === UU.disposition) return;
+             bU();
+             const uU = new Error(`CSP violation of policy ${UU.effectiveDirective} ${UU.blockedURI}. Current policy is ${UU.originalPolicy}`);
+             dU.e.UseFallbackTexture = !1, KU(uU), WU && LU.src && URL.revokeObjectURL(LU.src), LU.src = ""
+           }
+         }), (() => {
+ ... (42 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L313` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1023) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L313)

```diff
-             onCompleteObservable: new RU.e,
+             onCompleteObservable: new gU.c,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L316-L318` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1026-L1028) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L316-L318)

```diff
-         return qU.onloadend = () => {
-           DU.onCompleteObservable.notifyObservers(DU)
-         }, qU.onload = UU => {
+         return pU.onloadend = () => nU.onCompleteObservable.notifyObservers(nU), aU && (pU.onerror = () => {
+           aU(new qU(`Unable to read ${UU.name}`, UU))
+         }), pU.onload = UU => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L320-L347` → after: `L1030-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1030-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1030-L1041) · [Before (L320-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L320-L347)

```diff
-         }, qU.onprogress = yU, qU.readAsDataURL(UU), DU
-       }
-       static ReadFile(UU, oU, yU, qU, RU) {
-         return (0, hU.u)(UU, oU, yU, qU, RU)
-       }
-       static FileAsURL(UU) {
-         const oU = new Blob([UU]);
-         return window.URL.createObjectURL(oU)
-       }
-       static Format(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         return UU.toFixed(oU)
-       }
-       static DeepCopy(UU, oU, yU, qU) {
-         kU.e.DeepCopy(UU, oU, yU, qU)
-       }
- ... (12 more removed lines; see GitHub link above)
+         }, FU && (pU.onprogress = FU), tU ? pU.readAsArrayBuffer(UU) : pU.readAsText(UU), nU
+       },
+       PU = (UU, uU, FU, tU, aU, NU, dU) => {
+         if (UU.name) return GU(UU, uU, FU, aU, NU ? UU => {
+           NU(void 0, UU)
+         } : void 0);
+         const AU = UU;
+         if (-1 !== AU.indexOf("file:")) {
+           let UU = decodeURIComponent(AU.substring(5).toLowerCase());
+           0 === UU.indexOf("./") && (UU = UU.substring(2));
+           const tU = pU.FilesToLoad[UU];
+           if (tU) return GU(tU, uU, FU, aU, NU ? UU => NU(void 0, new eU(UU.message, UU.file)) : void 0)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L349-L353` → after: `L1043-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1043-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1043-L1051) · [Before (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L349-L353)

```diff
-       }
-       static UnregisterTopRootEvents(UU, oU) {
-         for (let qU = 0; qU < oU.length; qU++) {
-           const RU = oU[qU];
-           UU.removeEventListener(RU.name, RU.handler);
+         const {
+           match: oU,
+           type: xU
+         } = zU(AU);
+         if (oU) {
+           const UU = {
+             onCompleteObservable: new gU.c,
+             abort: () => () => {}
+           };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L355-L356` → after: `L1053-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1053-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1053-L1060) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L355-L356)

```diff
-             UU.parent && UU.parent.removeEventListener(RU.name, RU.handler)
-           } catch (yU) {}
+             const UU = aU ? JU(AU) : SU(AU);
+             uU(UU, void 0, xU)
+           } catch (nU) {
+             NU ? NU(void 0, nU) : WU.c.Error(nU.message || "Failed to parse the Data URL")
+           }
+           return KU.b.SetImmediate((() => {
+             UU.onCompleteObservable.notifyObservers(UU)
+           })), UU
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L359-L387` → after: `L1339-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1339-L1345) · [Before (L359-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L359-L387)

```diff
-       static async DumpFramebuffer(UU, oU, yU, qU) {
-         throw (0, ZU.k)("DumpTools")
-       }
-       static DumpData(UU, oU, yU, qU) {
-         throw (0, ZU.k)("DumpTools")
-       }
-       static async DumpDataAsync(UU, oU, yU) {
-         throw (0, ZU.k)("DumpTools")
-       }
-       static _IsOffScreenCanvas(UU) {
-         return void 0 !== UU.convertToBlob
-       }
-       static ToBlob(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           RU = arguments.length > 3 ? arguments[3] : void 0;
-         qU._IsOffScreenCanvas(UU) || UU.toBlob || (UU.toBlob = function(UU, oU, yU) {
- ... (13 more removed lines; see GitHub link above)
+     }
+ 
+     function gU(UU, uU, FU) {
+       try {
+         if (UU()) return uU(), !0
+       } catch (tU) {
+         return FU?.(tU), !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L389-L423` → after: `L1347-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1347-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1347-L1391) · [Before (L389-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L389-L423)

```diff
-       static DownloadBlob(UU, oU) {
-         if ("download" in document.createElement("a")) {
-           if (!oU) {
-             const UU = new Date;
-             oU = "screenshot_" + ((UU.getFullYear() + "-" + (UU.getMonth() + 1)).slice(2) + "-" + UU.getDate() + "_" + UU.getHours() + "-" + ("0" + UU.getMinutes()).slice(-2)) + ".png"
-           }
-           qU.Download(UU, oU)
-         } else if (UU && "undefined" !== typeof URL) {
-           const oU = URL.createObjectURL(UU),
-             yU = window.open("");
-           if (!yU) return;
-           const qU = yU.document.createElement("img");
-           qU.onload = function() {
-             URL.revokeObjectURL(oU)
-           }, qU.src = oU, yU.document.body.appendChild(qU)
-         }
- ... (19 more removed lines; see GitHub link above)
+       return !1
+     }
+     const pU = function(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         pU = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && gU(UU, uU, FU)) return null;
+       const nU = setInterval((() => {
+         gU(UU, uU, FU) ? clearInterval(nU) : (aU -= tU, aU < 0 && (clearInterval(nU), FU?.(new Error("Operation timed out after maximum retries. " + (pU || "")), !0)))
+       }), tU);
+       return () => clearInterval(nU)
+     }
+   },
+   43813: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+ ... (29 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L425-L459` → after: `L1393-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1393-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1393-L1402) · [Before (L425-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L425-L459)

```diff
-         } else this.ToBlob(UU, (function(UU) {
-           UU && qU.DownloadBlob(UU, RU), oU && oU("")
-         }), yU, DU)
-       }
-       static Download(UU, oU) {
-         if ("undefined" === typeof URL) return;
-         const yU = window.URL.createObjectURL(UU),
-           qU = document.createElement("a");
-         document.body.appendChild(qU), qU.style.display = "none", qU.href = yU, qU.download = oU, qU.addEventListener("click", (() => {
-           qU.parentElement && qU.parentElement.removeChild(qU)
-         })), qU.click(), window.URL.revokeObjectURL(yU)
-       }
-       static BackCompatCameraNoPreventDefault(UU) {
-         return "boolean" === typeof UU[0] ? UU[0] : "boolean" === typeof UU[1] && UU[1]
-       }
-       static CreateScreenshot(UU, oU, yU, qU) {
- ... (19 more removed lines; see GitHub link above)
+         };
+         for (const aU of tU.CustomRequestModifiers) {
+           if (tU._ShouldSkipRequestModifications(UU)) break;
+           const uU = aU(FU, UU);
+           "string" === typeof uU && (UU = uU)
+         }
+         return {
+           url: UU,
+           headers: uU
+         }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L461-L462` → after: `L1404-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1404-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1404-L1440) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L461-L462)

```diff
-       static get errorsCount() {
-         return VU.d.errorsCount
+       static async FetchAsync(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const FU = uU.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: aU,
+             headers: gU
+           } = tU._CollectCustomizations(tU._CleanUrl(UU), uU.headers ?? {});
+           return await fetch(aU, {
+             method: FU,
+             headers: gU,
+             body: uU.body ?? void 0
+           })
+         }
+         return await new Promise(((aU, gU) => {
+           const pU = new tU;
+ ... (21 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L464-L465` → after: `L1442-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1442-L1443) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L464-L465)

```diff
-       static Log(UU) {
-         VU.d.Log(UU)
+       get requestURL() {
+         return this._requestURL
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L467-L468` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1445-L1446) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L467-L468)

```diff
-       static Warn(UU) {
-         VU.d.Warn(UU)
+       get onprogress() {
+         return this._xhr.onprogress
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L470-L471` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1448-L1449) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L470-L471)

```diff
-       static Error(UU) {
-         VU.d.Error(UU)
+       set onprogress(UU) {
+         this._xhr.onprogress = UU
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L473-L474` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1451-L1452) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L473-L474)

```diff
-       static get LogCache() {
-         return VU.d.LogCache
+       get readyState() {
+         return this._xhr.readyState
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L476-L477` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1454-L1455) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L476-L477)

```diff
-       static ClearLogCache() {
-         VU.d.ClearLogCache()
+       get status() {
+         return this._xhr.status
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L479-L480` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1457-L1458) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L479-L480)

```diff
-       static set LogLevels(UU) {
-         VU.d.LogLevels = UU
+       get statusText() {
+         return this._xhr.statusText
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L482-L483` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1460-L1461) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L482-L483)

```diff
-       static set PerformanceLogLevel(UU) {
-         (UU & qU.PerformanceUserMarkLogLevel) !== qU.PerformanceUserMarkLogLevel ? (UU & qU.PerformanceConsoleLogLevel) !== qU.PerformanceConsoleLogLevel ? (qU.StartPerformanceCounter = qU._StartPerformanceCounterDisabled, qU.EndPerformanceCounter = qU._EndPerformanceCounterDisab … [truncated]
+       get response() {
+         return this._xhr.response
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L485-L493` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1463-L1464) · [Before (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L485-L493)

```diff
-       static _StartPerformanceCounterDisabled(UU, oU) {}
-       static _EndPerformanceCounterDisabled(UU, oU) {}
-       static _StartUserMark(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!qU._Performance) {
-           if (!(0, DU.h)()) return;
-           qU._Performance = window.performance
-         }
-         oU && qU._Performance.mark && qU._Performance.mark(UU + "-Begin")
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L495-L496` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1466-L1467) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L495-L496)

```diff
-       static _EndUserMark(UU) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && qU._Performance.mark && (qU._Performance.mark(UU + "-End"), qU._Performance.measure(UU, UU + "-Begin", UU + "-End"))
+       get responseText() {
+         return this._xhr.responseText
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L498-L500` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1469-L1470) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L498-L500)

```diff
-       static _StartPerformanceConsole(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         oU && (qU._StartUserMark(UU, oU), console.time && console.time(UU))
+       get responseType() {
+         return this._xhr.responseType
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L502-L504` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1472-L1473) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L502-L504)

```diff
-       static _EndPerformanceConsole(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         oU && (qU._EndUserMark(UU, oU), console.timeEnd(UU))
+       set responseType(UU) {
+         this._xhr.responseType = UU
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L506-L512` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1475-L1476) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L506-L512)

```diff
-       static _StartMarkNative(UU) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (qU._NativePerformanceCounterHandles.has(UU)) qU.Warn(`Performance counter with name ${UU} is already started.`);
-           else {
-             const oU = _native.startPerformanceCounter(UU);
-             qU._NativePerformanceCounterHandles.set(UU, oU)
-           }
+       get timeout() {
+         return this._xhr.timeout
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L514-L518` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1478-L1479) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L514-L518)

```diff
-       static _EndMarkNative(UU) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const oU = qU._NativePerformanceCounterHandles.get(UU);
-           oU ? (_native.endPerformanceCounter(oU), qU._NativePerformanceCounterHandles.delete(UU)) : qU.Warn(`Performance counter with name ${UU} was not started.`)
-         }
+       set timeout(UU) {
+         this._xhr.timeout = UU
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L520-L521` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1481-L1482) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L520-L521)

```diff
-       static get Now() {
-         return MU.d.Now
+       addEventListener(UU, uU, FU) {
+         this._xhr.addEventListener(UU, uU, FU)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L523-L533` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1484-L1485) · [Before (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L523-L533)

```diff
-       static GetClassName(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = null;
-         if (!oU && UU.getClassName) yU = UU.getClassName();
-         else {
-           if (UU instanceof Object) {
-             yU = (oU ? UU : Object.getPrototypeOf(UU)).constructor.__bjsclassName__
-           }
-           yU || (yU = typeof UU)
-         }
-         return yU
+       removeEventListener(UU, uU, FU) {
+         this._xhr.removeEventListener(UU, uU, FU)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L535-L552` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1487-L1488) · [Before (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L535-L552)

```diff
-       static First(UU, oU) {
-         for (const yU of UU)
-           if (oU(yU)) return yU;
-         return null
-       }
-       static getFullClassName(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = null,
-           qU = null;
-         if (!oU && UU.getClassName) yU = UU.getClassName();
-         else {
-           if (UU instanceof Object) {
-             const RU = oU ? UU : Object.getPrototypeOf(UU);
-             yU = RU.constructor.__bjsclassName__, qU = RU.constructor.__bjsmoduleName__
-           }
-           yU || (yU = typeof UU)
- ... (2 more removed lines; see GitHub link above)
+       abort() {
+         this._xhr.abort()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L554-L559` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1490-L1491) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L554-L559)

```diff
-       static async DelayAsync(UU) {
-         await new Promise((oU => {
-           setTimeout((() => {
-             oU()
-           }), UU)
-         }))
+       send(UU) {
+         this._xhr.send(UU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L561-L562` → after: `L1493-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1493-L1499) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, DU.e)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       open(UU, uU, FU) {
+         const {
+           url: aU,
+           headers: gU
+         } = tU._CollectCustomizations(uU, FU);
+         this._requestURL = tU._CleanUrl(aU), this._xhr.open(UU, this._requestURL, !0);
+         for (const tU in gU) this._xhr.setRequestHeader(tU, gU[tU])
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L564-L568` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1501-L1502) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L564-L568)

```diff
-     }
- 
-     function KU(UU, oU) {
-       return yU => {
-         yU.__bjsclassName__ = UU, yU.__bjsmoduleName__ = null != oU ? oU : null
+       setRequestHeader(UU, uU) {
+         this._xhr.setRequestHeader(UU, uU)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L570-L606` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1504-L1505) · [Before (L570-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L570-L606)

```diff
-     }
-     qU = wU, wU.AssetBaseUrl = "", wU.UseCustomRequestHeaders = !1, wU.CustomRequestHeaders = nU.e.CustomRequestHeaders, wU.GetDOMTextContent = DU.b, wU._DefaultCdnUrl = "https://cdn.babylonjs.com", wU._CdnVersion = "9.28.0", wU._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const oU = document.createElement("a");
-       return oU.href = UU, oU.href
-     } : "function" === typeof URL && "object" === typeof location ? UU => new URL(UU, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, wU.NoneLogLevel = VU.d.NoneLogLevel, wU.MessageLogLevel = VU.d.MessageLogLevel, wU.WarningLogLevel = VU.d.WarningLogLevel, wU.ErrorLogLevel = VU.d.ErrorLogLevel, wU.AllLogLevel = VU.d.AllLogLevel, wU.IsWindowObjectExist = DU.h, wU.PerformanceNoneLogLevel = 0, wU.Performanc … [truncated]
-     class FU {
-       constructor(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = UU, this.index = qU - 1, this._done = !1, this._fn = oU, this._successCallback = yU
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
- ... (21 more removed lines; see GitHub link above)
+       getResponseHeader(UU) {
+         return this._xhr.getResponseHeader(UU)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L609-L613` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/316.js#L1508) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/316.js#L609-L613)

```diff
-     let eU = !1;
- 
-     function lU() {
-       eU || (eU = !0, wU.Mix = CU.l, wU.IsExponentOfTwo = CU.i, TU.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
-     }
+     tU.CustomRequestHeaders = {}, tU.CustomRequestModifiers = new Array, tU.SkipRequestModificationForBabylonCDN = !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   43807: (UU, oU, yU) => {
+   43863: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L6)

```diff
-       d: () => qU
+       b: () => gU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L8` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L22) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L8)

```diff
-     let qU = !1
+     var tU = FU(42047),
+       aU = FU(40440);
+     class gU {
+       static Instantiate(UU) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[UU]) return this.RegisteredExternalClasses[UU];
+         const uU = (0, aU.c)(UU);
+         if (uU) return uU;
+         tU.c.Warn(UU + " not found, you may have missed an import.");
+         const FU = UU.split(".");
+         let gU = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let tU = 0, aU = FU.length; tU < aU; tU++) gU = gU[FU[tU]];
+         return "function" !== typeof gU ? null : gU
+       }
+     }
+     gU.RegisteredExternalClasses = {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L24) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L10)

```diff
-   43375: (UU, oU, yU) => {
+   43681: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L12` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L26) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L12)

```diff
-       c: () => pU
+       b: () => aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L20` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L28) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L20)

```diff
-     var qU = yU(43384),
-       RU = yU(43388),
-       DU = yU(40003),
-       VU = yU(39975),
-       kU = yU(39996),
-       MU = yU(40832),
-       ZU = yU(43402);
+     var tU = FU(43644);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L22-L23` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L30-L31) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L22-L23)

```diff
-       get wrapU() {
-         return this._wrapU
+       static get Now() {
+         return (0, tU.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L25-L26` → after: `L33-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L33-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L33-L106) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L25-L26)

```diff
-       set wrapU(UU) {
-         this._wrapU = UU
+     }
+   },
+   43705: (UU, uU, FU) => {
+     function tU(UU) {
+       let uU = 1;
+       do {
+         uU *= 2
+       } while (uU < UU);
+       return uU === UU
+     }
+ 
+     function aU(UU, uU, FU) {
+       return UU * (1 - FU) + uU * FU
+     }
+ 
+     function gU(UU) {
+ ... (58 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L28-L29` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L108-L109) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L28-L29)

```diff
-       get wrapV() {
-         return this._wrapV
+       static set BaseUrl(UU) {
+         WU.c.BaseUrl = UU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L31-L32` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L111-L112) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L31-L32)

```diff
-       set wrapV(UU) {
-         this._wrapV = UU
+       static get CleanUrl() {
+         return WU.c.CleanUrl
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L34-L35` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L114-L115) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L34-L35)

```diff
-       get coordinatesMode() {
-         return 0
+       static set CleanUrl(UU) {
+         WU.c.CleanUrl = UU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L37-L38` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L117-L118) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+       static IsAbsoluteUrl(UU) {
+         return 0 === UU.indexOf("//") || -1 !== UU.indexOf("://") && (-1 !== UU.indexOf(".") && (-1 !== UU.indexOf("/") && (!(UU.indexOf(":") > UU.indexOf("/")) && (UU.indexOf("://") < UU.indexOf(".") || (0 === UU.indexOf("data:") || 0 === UU.indexOf("blob:"))))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L40-L41` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L120-L121) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L40-L41)

```diff
-       set isCube(UU) {
-         this._texture && (this._texture.isCube = UU)
+       static set ScriptBaseUrl(UU) {
+         WU.c.ScriptBaseUrl = UU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L43-L44` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L123-L124) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+       static get ScriptBaseUrl() {
+         return WU.c.ScriptBaseUrl
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L46-L47` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L126-L127) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L46-L47)

```diff
-       set is3D(UU) {
-         this._texture && (this._texture.is3D = UU)
+       static set CDNBaseUrl(UU) {
+         tU.ScriptBaseUrl = UU, tU.AssetBaseUrl = UU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L49-L50` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L129-L130) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+       static set ScriptPreprocessUrl(UU) {
+         WU.c.ScriptPreprocessUrl = UU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L52-L53` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L132-L133) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L52-L53)

```diff
-       set is2DArray(UU) {
-         this._texture && (this._texture.is2DArray = UU)
+       static get ScriptPreprocessUrl() {
+         return WU.c.ScriptPreprocessUrl
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L55-L56` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L135-L136) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+       static get DefaultRetryStrategy() {
+         return WU.c.DefaultRetryStrategy
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L58-L59` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L138-L139) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(UU) {
-         return void 0 !== UU?.shareDepth
+       static set DefaultRetryStrategy(UU) {
+         WU.c.DefaultRetryStrategy = UU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L61-L62` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L141-L142) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L61-L62)

```diff
-       constructor(UU) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = ZU.d.Zero(), this._cachedBaseSize = ZU.d.Zero(), this._initialSamplingMode = 2, this._texture = nU. … [truncated]
+       static get CorsBehavior() {
+         return WU.c.CorsBehavior
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L64-L65` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L144-L145) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       static set CorsBehavior(UU) {
+         WU.c.CorsBehavior = UU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L67-L69` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L147-L148) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       static get UseFallbackTexture() {
+         return oU.e.UseFallbackTexture
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L71-L76` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L150-L151) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L71-L76)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
-         }
-         return this._cachedSize
+       static set UseFallbackTexture(UU) {
+         oU.e.UseFallbackTexture = UU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L78-L79` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L153-L154) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       static get RegisteredExternalClasses() {
+         return xU.b.RegisteredExternalClasses
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L81-L82` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L156-L157) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       static set RegisteredExternalClasses(UU) {
+         xU.b.RegisteredExternalClasses = UU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L84-L86` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L159-L160) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L84-L86)

```diff
-       updateSamplingMode(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(UU, this._texture, this._texture.generateMipMaps && oU)
+       static get fallbackTexture() {
+         return oU.e.FallbackTexture
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L88-L89` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L162-L163) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       static set fallbackTexture(UU) {
+         oU.e.FallbackTexture = UU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L91-L92` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L165-L167) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+       static FetchToRef(UU, uU, FU, tU, aU, gU) {
+         const pU = 4 * ((Math.abs(UU) * FU % FU | 0) + (Math.abs(uU) * tU % tU | 0) * FU);
+         gU.r = aU[pU] / 255, gU.g = aU[pU + 1] / 255, gU.b = aU[pU + 2] / 255, gU.a = aU[pU + 3] / 255
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L94-L286` → after: `L169-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L169-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L169-L269) · [Before (L94-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L94-L286)

```diff
-     }
-     var TU, hU = yU(43411),
-       PU = yU(43262);
-     let pU = (() => {
-       var UU;
-       let oU, yU, ZU, TU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU, bU, xU, NU = nU,
-         zU = [],
-         vU = [],
-         tU = [],
-         gU = [],
-         LU = [],
-         IU = [],
-         BU = [],
-         jU = [],
-         SU = [],
-         dU = [],
- ... (177 more removed lines; see GitHub link above)
+       static Mix(UU, uU, FU) {
+         return 0
+       }
+       static Instantiate(UU) {
+         return xU.b.Instantiate(UU)
+       }
+       static SetImmediate(UU) {
+         KU.b.SetImmediate(UU)
+       }
+       static IsExponentOfTwo(UU) {
+         return !0
+       }
+       static FloatRound(UU) {
+         return Math.fround(UU)
+       }
+       static GetFilename(UU) {
+ ... (85 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L288-L302` → after: `L271-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L271-L279) · [Before (L288-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L288-L302)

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
-           const UU = this.iW();
-           UU && UU.markAllMaterialsAsDirty(1)
+           tU.LoadFile(UU, (UU => {
+             try {
+               Function(UU).apply(null), uU && uU()
+             } catch (tU) {
+               FU && FU("LoadScript Error", tU)
+             }
+           }), void 0, void 0, !1, ((UU, uU) => {
+             FU && FU("LoadScript Error", uU)
+           }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L304-L320` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L281-L284) · [Before (L304-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L304-L320)

```diff
-         readPixels() {
-           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-             DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-             VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-             kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
-             MU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
-           if (!this._texture) return null;
-           const ZU = this._getEngine();
-           if (!ZU) return null;
-           const nU = this.getSize();
-           let TU = nU.width,
-             hU = nU.height;
- ... (1 more removed lines; see GitHub link above)
+       }
+       static _LoadScriptWeb(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L322` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L286) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L322)

```diff
-             return this._texture.isCube || this._texture.is2DArray ? ZU._readTexturePixels(this._texture, kU, MU, UU, oU, yU, qU, RU, DU, VU) : ZU._readTexturePixels(this._texture, kU, MU, -1, oU, yU, qU, RU, DU, VU)
+             importScripts(UU), uU && uU()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L324` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L288) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L324)

```diff
-             return null
+             FU?.(`Unable to load script '${UU}' in worker`, NU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L326-L339` → after: `L290-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L290-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L290-L344) · [Before (L326-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L326-L339)

```diff
-         }
-         _readPixelsSync() {
-           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const DU = this.getSize();
-           let VU = DU.width,
-             kU = DU.height;
-           const MU = this._getEngine();
-           if (!MU) return null;
-           0 != oU && (VU /= Math.pow(2, oU), kU /= Math.pow(2, oU), VU = Math.round(VU), kU = Math.round(kU));
+           return
+         }
+         if (!(0, gU.l)()) return void FU?.(`Cannot load script '${UU}' outside of a window or a worker`);
+         const pU = document.getElementsByTagName("head")[0],
+           nU = document.createElement("script");
+         aU ? (nU.setAttribute("type", "module"), nU.innerText = UU) : (nU.setAttribute("type", "text/javascript"), nU.setAttribute("src", UU)), tU && (nU.id = tU), nU.onload = () => {
+           uU && uU()
+         }, nU.onerror = uU => {
+           FU && FU(`Unable to load script '${UU}'`, uU)
+         }, pU.appendChild(nU)
+       }
+       static async LoadScriptAsync(UU, uU) {
+         return await new Promise(((FU, tU) => {
+           this.LoadScript(UU, (() => {
+             FU()
+           }), ((UU, uU) => {
+ ... (39 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L341-L364` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L346-L347) · [Before (L341-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L341-L364)

```diff
-             return this._texture.isCube ? MU._readTexturePixelsSync(this._texture, VU, kU, UU, oU, yU, qU, RU) : MU._readTexturePixelsSync(this._texture, VU, kU, -1, oU, yU, qU, RU)
-           } catch (ZU) {
-             return null
-           }
-         }
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
-         }
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
-         }
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
-         }
-         dispose() {
-           if (this._scene) {
- ... (8 more removed lines; see GitHub link above)
+             window.parent && window.parent.addEventListener(aU.name, aU.handler, !1)
+           } catch (FU) {}
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L366-L941` → after: `L349-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L349-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L349-L393) · [Before (L366-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L366-L941)

```diff
-         serialize() {
-           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !UU) return null;
-           const oU = hU.c.Serialize(this);
-           return hU.c.AppendSerializedAnimations(this, oU), oU
-         }
-         static WhenAllReady(UU, oU) {
-           let yU = UU.length;
-           if (0 !== yU)
-             for (let qU = 0; qU < UU.length; qU++) {
-               const RU = UU[qU];
-               if (RU.isReady()) 0 === --yU && oU();
-               else {
-                 const UU = RU.onLoadObservable;
-                 UU ? UU.addOnce((() => {
-                   0 === --yU && oU()
- ... (560 more removed lines; see GitHub link above)
+       }
+       static UnregisterTopRootEvents(UU, uU) {
+         for (let tU = 0; tU < uU.length; tU++) {
+           const aU = uU[tU];
+           UU.removeEventListener(aU.name, aU.handler);
+           try {
+             UU.parent && UU.parent.removeEventListener(aU.name, aU.handler)
+           } catch (FU) {}
+         }
+       }
+       static async DumpFramebuffer(UU, uU, FU, tU) {
+         throw (0, dU.i)("DumpTools")
+       }
+       static DumpData(UU, uU, FU, tU) {
+         throw (0, dU.i)("DumpTools")
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L943-L1026` → after: `L395-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L395-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L395-L419) · [Before (L943-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L943-L1026)

```diff
-           static Parse(oU, yU, qU) {
-             if (oU.customType) {
-               const UU = TU.e.Instantiate(oU.customType).Parse(oU, yU, qU);
-               return oU.samplingMode && UU.updateSamplingMode && UU._samplingMode && UU._samplingMode !== oU.samplingMode && UU.updateSamplingMode(oU.samplingMode), UU
-             }
-             if (oU.isCube && !oU.isRenderTarget) return UU._CubeTextureParser(oU, yU, qU);
-             const RU = void 0 !== oU.internalTextureUniqueId;
-             if (!oU.name && !oU.isRenderTarget && !RU) return null;
-             let DU;
-             if (RU) {
-               const UU = yU.Ep().getLoadedTexturesCache();
-               for (const yU of UU)
-                 if (yU.uniqueId === oU.internalTextureUniqueId) {
-                   DU = yU;
-                   break
-                 }
- ... (68 more removed lines; see GitHub link above)
+           tU.Download(UU, uU)
+         } else if (UU && "undefined" !== typeof URL) {
+           const uU = URL.createObjectURL(UU),
+             FU = window.open("");
+           if (!FU) return;
+           const tU = FU.document.createElement("img");
+           tU.onload = function() {
+             URL.revokeObjectURL(uU)
+           }, tU.src = uU, FU.document.body.appendChild(tU)
+         }
+       }
+       static EncodeScreenshotCanvasData(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           aU = arguments.length > 3 ? arguments[3] : void 0,
+           gU = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof aU && uU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1028` → after: `L421-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L421-L423) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1028)

```diff
-             }), oU, yU)
+             }));
+             const aU = UU.toDataURL(FU, gU);
+             uU(aU)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1030-L1240` → after: `L425-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L425-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L425-L447) · [Before (L1030-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1030-L1240)

```diff
-           static CreateFromBase64String(oU, yU, qU, RU, DU) {
-             let VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
-             return new UU("data:" + yU, qU, RU, DU, VU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, oU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
-           }
-           static LoadFromDataString(oU, yU, qU) {
-             let RU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               DU = arguments.length > 4 ? arguments[4] : void 0,
-               VU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-               kU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
-               MU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               ZU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-               nU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
-               TU = arguments.length > 10 ? arguments[10] : void 0,
-               hU = arguments.length > 11 ? arguments[11] : void 0;
-             return "data:" !== oU.substring(0, 5) && (oU = "data:" + oU), new UU(oU, qU, DU, VU, kU, MU, ZU, yU, RU, nU, void 0, void 0, TU, hU)
-           }
- ... (195 more removed lines; see GitHub link above)
+         } else this.ToBlob(UU, (function(UU) {
+           UU && tU.DownloadBlob(UU, aU), uU && uU("")
+         }), FU, gU)
+       }
+       static Download(UU, uU) {
+         if ("undefined" === typeof URL) return;
+         const FU = window.URL.createObjectURL(UU),
+           tU = document.createElement("a");
+         document.body.appendChild(tU), tU.style.display = "none", tU.href = FU, tU.download = uU, tU.addEventListener("click", (() => {
+           tU.parentElement && tU.parentElement.removeChild(tU)
+         })), tU.click(), window.URL.revokeObjectURL(FU)
+       }
+       static BackCompatCameraNoPreventDefault(UU) {
+         return "boolean" === typeof UU[0] ? UU[0] : "boolean" === typeof UU[1] && UU[1]
+       }
+       static CreateScreenshot(UU, uU, FU, tU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1242-L1243` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L449-L450) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+       static async CreateScreenshotUsingRenderTargetAsync(UU, uU, FU) {
+         throw (0, dU.i)("ScreenshotTools")
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1245-L1246` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L452-L453) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       static RandomId() {
+         return (0, LU.d)()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1248-L1250` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L455-L456) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1248-L1250)

```diff
-       getHashCode() {
-         let UU = 0 | this.width;
-         return UU = 397 * UU ^ this.height, UU
+       static IsBase64(UU) {
+         return (0, WU.h)(UU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1252-L1253` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L458-L459) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1252-L1253)

```diff
-       Av(UU) {
-         this.width = UU.width, this.height = UU.height
+       static DecodeBase64(UU) {
+         return (0, WU.b)(UU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1255-L1256` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L461-L462) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1255-L1256)

```diff
-       KqU(UU, oU) {
-         return this.width = UU, this.height = oU, this
+       static get errorsCount() {
+         return pU.c.errorsCount
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1258-L1259` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L464-L465) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1258-L1259)

```diff
-       set(UU, oU) {
-         return this.KqU(UU, oU)
+       static Log(UU) {
+         pU.c.Log(UU)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1261-L1262` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L467-L468) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1261-L1262)

```diff
-       multiplyByFloats(UU, oU) {
-         return new qU(this.width * UU, this.height * oU)
+       static Warn(UU) {
+         pU.c.Warn(UU)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1264-L1265` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L470-L471) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1264-L1265)

```diff
-       clone() {
-         return new qU(this.width, this.height)
+       static Error(UU) {
+         pU.c.Error(UU)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1267-L1268` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L473-L474) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1267-L1268)

```diff
-       equals(UU) {
-         return !!UU && (this.width === UU.width && this.height === UU.height)
+       static get LogCache() {
+         return pU.c.LogCache
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1270-L1271` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L476-L477) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       static ClearLogCache() {
+         pU.c.ClearLogCache()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1273-L1274` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L479-L480) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1273-L1274)

```diff
-       static Zero() {
-         return new qU(0, 0)
+       static set LogLevels(UU) {
+         pU.c.LogLevels = UU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1276-L1277` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L482-L483) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1276-L1277)

```diff
-       add(UU) {
-         return new qU(this.width + UU.width, this.height + UU.height)
+       static set PerformanceLogLevel(UU) {
+         (UU & tU.PerformanceUserMarkLogLevel) !== tU.PerformanceUserMarkLogLevel ? (UU & tU.PerformanceConsoleLogLevel) !== tU.PerformanceConsoleLogLevel ? (tU.StartPerformanceCounter = tU._StartPerformanceCounterDisabled, tU.EndPerformanceCounter = tU._EndPerformanceCounterDisab … [truncated]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1279-L1280` → after: `L485-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L485-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L485-L552) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1279-L1280)

```diff
-       subtract(UU) {
-         return new qU(this.width - UU.width, this.height - UU.height)
+       static _StartPerformanceCounterDisabled(UU, uU) {}
+       static _EndPerformanceCounterDisabled(UU, uU) {}
+       static _StartUserMark(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!tU._Performance) {
+           if (!(0, gU.l)()) return;
+           tU._Performance = window.performance
+         }
+         uU && tU._Performance.mark && tU._Performance.mark(UU + "-Begin")
+       }
+       static _EndUserMark(UU) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && tU._Performance.mark && (tU._Performance.mark(UU + "-End"), tU._Performance.measure(UU, UU + "-Begin", UU + "-End"))
+       }
+       static _StartPerformanceConsole(UU) {
+         let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         uU && (tU._StartUserMark(UU, uU), console.time && console.time(UU))
+ ... (52 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1282-L1283` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L554-L559) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1282-L1283)

```diff
-       scale(UU) {
-         return new qU(this.width * UU, this.height * UU)
+       static async DelayAsync(UU) {
+         await new Promise((uU => {
+           setTimeout((() => {
+             uU()
+           }), UU)
+         }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1285-L1288` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/317.js#L561-L562) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/317.js#L1285-L1288)

```diff
-       static Lerp(UU, oU, yU) {
-         const RU = UU.width + (oU.width - UU.width) * yU,
-           DU = UU.height + (oU.height - UU.height) * yU;
-         return new qU(RU, DU)
+       static IsSafari() {
+         return !!(0, gU.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   43621: (UU, oU, yU) => {
+   44207: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L12` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L20) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L9-L12)

```diff
-     var qU = yU(41680),
-       RU = yU(43411),
-       DU = yU(43587),
-       VU = {};
+     let tU = !1
+   },
+   43761: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => xU
+     });
+     var tU = FU(43768),
+       aU = FU(43775),
+       gU = FU(40427),
+       pU = FU(40401),
+       nU = FU(40425),
+       NU = FU(41232),
+       dU = FU(43787);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L14-L15` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L22-L23) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L14-L15)

```diff
-       constructor(UU) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
+       get wrapU() {
+         return this._wrapU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L17-L19` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L25-L26) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L17-L19)

```diff
-       add(UU) {
-         const oU = UU.getSimpleName();
-         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+       set wrapU(UU) {
+         this._wrapU = UU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L21-L25` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L28-L29) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L21-L25)

```diff
-       remove(UU) {
-         for (const oU in this.attached) {
-           const yU = this.attached[oU];
-           if (yU === UU) return yU.detachControl(), yU.camera = null, delete this.attached[oU], void this.rebuildInputCheck()
-         }
+       get wrapV() {
+         return this._wrapV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L27-L31` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L31-L32) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L27-L31)

```diff
-       removeByType(UU) {
-         for (const oU in this.attached) {
-           const yU = this.attached[oU];
-           yU.getClassName() === UU && (yU.detachControl(), yU.camera = null, delete this.attached[oU], this.rebuildInputCheck())
-         }
+       set wrapV(UU) {
+         this._wrapV = UU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L33-L37` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L34-L35) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L33-L37)

```diff
-       _addCheckInputs(UU) {
-         const oU = this.checkInputs;
-         return () => {
-           oU(), UU()
-         }
+       get coordinatesMode() {
+         return 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L39-L40` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L37-L38) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L39-L40)

```diff
-       attachInput(UU) {
-         this.attachedToElement && UU.attachControl(this.noPreventDefault)
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L42-L47` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L40-L41) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L42-L47)

```diff
-       attachElement() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           UU = !DU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
-           for (const oU in this.attached) this.attached[oU].attachControl(UU)
-         }
+       set isCube(UU) {
+         this._texture && (this._texture.isCube = UU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L49-L52` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L43-L44) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L49-L52)

```diff
-       detachElement() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const oU in this.attached) this.attached[oU].detachControl(), UU && (this.attached[oU].camera = null);
-         this.attachedToElement = !1
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L54-L59` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L46-L50) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L54-L59)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const UU in this.attached) {
-           const oU = this.attached[UU];
-           oU.checkInputs && (this.checkInputs = this._addCheckInputs(oU.checkInputs.bind(oU)))
-         }
+       set is3D(UU) {
+         this._texture && (this._texture.is3D = UU)
+       }
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L61-L62` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L52-L53) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       set is2DArray(UU) {
+         this._texture && (this._texture.is2DArray = UU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L64-L69` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L55-L74) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L64-L69)

```diff
-       serialize(UU) {
-         const oU = {};
-         for (const yU in this.attached) {
-           const UU = this.attached[yU],
-             qU = RU.c.Serialize(UU);
-           oU[UU.getClassName()] = qU
+       getClassName() {
+         return "ThinTexture"
+       }
+       static _IsRenderTargetWrapper(UU) {
+         return void 0 !== UU?.shareDepth
+       }
+       constructor(UU) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = dU.c.Zero(), this._cachedBaseSize = dU.c.Zero(), this._initialSamplingMode = 2, this._texture = AU. … [truncated]
+       }
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       }
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L71` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L76-L79) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L71)

```diff
-         UU.inputsmgr = oU
+         return this._cachedSize
+       }
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L73-L77` → after: `L81-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L81-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L81-L284) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L73-L77)

```diff
-       parse(UU) {
-         const oU = UU.inputsmgr;
-         if (oU) {
-           this.clear();
-           for (const UU in oU) {
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       }
+       updateSamplingMode(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(UU, this._texture, this._texture.generateMipMaps && uU)
+       }
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
+       }
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
+       }
+     }
+     var oU, WU = FU(43795),
+       KU = FU(43658);
+ ... (188 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L79-L83` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/318.js#L286) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/318.js#L79-L83)

```diff
-             if (yU) {
-               const qU = oU[UU],
-                 DU = RU.c.Parse((() => new yU), qU, null);
-               this.add(DU)
-             }
+             if ((void 0 === aU || nU === pU._useSRGBBuffer) && (void 0 === tU || tU === pU.invertY) && pU.url === UU && pU.generateMipMaps === !uU && (!FU || FU === pU.samplingMode) && (void 0 === gU || gU === pU.isCube)) return pU.incrementReferences(), pU
```
