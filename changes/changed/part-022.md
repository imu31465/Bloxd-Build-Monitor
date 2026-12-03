# Changed — Bundle Modifications Report (Part 022 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `22 / 87` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (370 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 318. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3649-L3655` → after: `L15938-L15985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15938-L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15938-L15985) · [Before (L3649-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3649-L3655)

```diff
-       _calculateEmitRate() {
-         let UU = this.emitRate;
-         if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
-           const oU = this._actualFrame / this.targetStopDuration;
-           qU.i.GetCurrentGradient(oU, this._emitRateGradients, ((oU, yU, qU) => {
-             oU !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = yU.getFactor(), this._currentEmitRateGradient = oU), UU = (0, PU.Lerp)(this._currentEmitRate1, this._currentEmitRate2, qU)
-           }))
+       dispose() {
+         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Me, this.iA = 0, this.ld = null, this.expr … [truncated]
+       }
+       readAfloat(UU, uU, FU) {
+         if (null === FU || 0 === uU || !nU() || !Ie(this.resolve(UU, uU).rootName)) return !1;
+         const tU = `${FU[0]},${FU[1]},${FU[2]},${uU}`,
+           aU = performance.now();
+         return tU === this.afloatKey && aU - this.afloatAt < Oe ? this.afloat : (this.afloatKey = tU, this.afloatAt = aU, function(UU, uU) {
+           for (const [FU, tU, aU] of re) {
+             const gU = uU(UU[0] + FU, UU[1] + tU, UU[2] + aU);
+             if (void 0 === gU || null !== gU && !Ie(gU)) return !1
+           }
+           return !0
+         }(FU, ((uU, FU, tU) => function(UU, uU, FU, tU) {
+           if (!UU.isBlockInLoadedChunk(uU, FU, tU)) return;
+           const aU = UU.getBlockId(uU, FU, tU);
+ ... (32 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3659-L3702` → after: `L15989-L16028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15989-L16028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15989-L16028) · [Before (L3659-L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3659-L3702)

```diff
-       _appendParticleVertices(UU, oU) {
-         this._appendParticleVertex(UU++, oU, 0, 0), this._useInstancing || (this._appendParticleVertex(UU++, oU, 1, 0), this._appendParticleVertex(UU++, oU, 1, 1), this._appendParticleVertex(UU, oU, 0, 1))
-       }
-       rebuild() {
-         this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
-       }
-       async _initShaderSourceAsync() {
-         this._engine.isWebGPU && !bo.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([yU.e(696).then((() => yU(66815))), yU.e(690).then((() => yU(66818)))])) : await Promise.all([yU.e(679).then((() => yU(66825))), Promise.all([yU.e(672), yU.e(705)]).then((() => yU(66830) … [truncated]
-       }
-       isReady() {
-         if (!this._shadersLoaded) return !1;
-         if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
-         if (this.blendMode !== sU.BLENDMODE_MULTIPLYADD) {
-           if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
-         } else {
-           if (!this._getWrapper(sU.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
- ... (28 more removed lines; see GitHub link above)
+       hanging(UU) {
+         let {
+           info: uU,
+           rootName: FU
+         } = UU;
+         if (null === uU) return null;
+         let tU = this.afloatByRoot.get(FU);
+         return void 0 === tU && (tU = {
+           ...uU,
+           detail: `${Xe}lookOreAfloat`,
+           detailItem: null
+         }, this.afloatByRoot.set(FU, tU)), tU
+       }
+       rowsOf(UU, uU) {
+         if (null === uU) return Be;
+         const FU = `${UU}|${uU}`;
+ ... (24 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3704-L3710` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16030) · [Before (L3704-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3704-L3710)

```diff
-         return MU ? this._particles.length : 0
-       }
-       render() {
-         if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
-         const UU = this._engine;
-         let oU;
-         return UU.setState && (UU.setState(!1), this.forceDepthWrite && UU.setDepthWrite(!0)), oU = this.blendMode === sU.BLENDMODE_MULTIPLYADD ? this._render(sU.BLENDMODE_MULTIPLY) + this._render(sU.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttrib … [truncated]
+         return tU
```

#### 321. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3712-L3719` → after: `L16032-L16049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16032-L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16032-L16049) · [Before (L3712-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3712-L3719)

```diff
-       _onDispose() {}
-       dispose() {
-         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), … [truncated]
-           const UU = this._scene.TY.indexOf(this);
-           UU > -1 && this._scene.TY.splice(UU, 1), this._scene._activeParticleSystems.dispose()
+       resolve(UU, uU) {
+         const {
+           rootId: FU,
+           rootName: tU
+         } = UU.getMetaInfo(uU), aU = (0, aF.j)(tU) ? uU : FU;
+         let gU = this.byRootId.get(aU);
+         const pU = nU();
+         if (void 0 === gU || gU.nuclear !== pU) {
+           var NU;
+           const FU = function(UU) {
+             return Pt(Se, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU)
+           }(tU, UU.blockIdToBlockName(uU));
+           gU = {
+             info: FU,
+             rootName: tU,
+             live: null !== FU && !0 === (null === (NU = this.live) || void 0 === NU ? void 0 : NU.handles(tU)),
+ ... (2 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3721` → after: `L16051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16051) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3721)

```diff
-         this.fW.notifyObservers(this), this.fW.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         return gU
```

#### 323. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3724-L3728` → after: `L16054-L16175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16054-L16175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16054-L16175) · [Before (L3724-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3724-L3728)

```diff
-     bo.ForceGLSL = !1;
-     var xo, No = yU(40021);
-     ! function(UU) {
-       UU[UU.ATTACHED = 0] = "ATTACHED", UU[UU.END = 1] = "END"
-     }(xo || (xo = {}));
+     const Oe = 500;
+     const Te = (0, tU.memo)((function(UU) {
+         var uU, FU;
+         let {
+           store: aU
+         } = UU;
+         const {
+           t: gU
+         } = (0, Wa.C)(), [pU, nU] = (0, tU.useState)((() => aU.get()));
+         (0, tU.useEffect)((() => (nU(aU.get()), aU.subscribe((() => {
+           nU(aU.get())
+         })))), [aU]);
+         const {
+           openInGameMenuName: NU,
+           openEverythingMenuName: dU,
+           isTouchScreen: AU
+ ... (106 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3730-L3741` → after: `L16177-L16186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16177-L16186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16177-L16186) · [Before (L3730-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3730-L3741)

```diff
-       constructor(UU) {
-         if (this.particleSystem = UU, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !UU.emitter || !UU.emitter.dispose) {
-           const oU = (0, No.b)("BABYLON.AbstractMesh");
-           UU.emitter = new oU("SubemitterSystemEmitter", UU.iW()), UU._disposeEmitterOnDispose = !0
-         }
-       }
-       clone() {
-         let UU = this.particleSystem.emitter;
-         if (UU) {
-           if (UU instanceof DU.q) UU = UU.clone();
-           else if (-1 !== UU.getClassName().indexOf("Mesh")) {
-             UU = new((0, No.b)("BABYLON.Mesh"))("", UU.iW()), UU.isVisible = !1
+       constructor() {
+         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
+       }
+       index(UU) {
+         this.indexed = !0;
+         for (const uU of bu)
+           for (const FU of we(uU)) {
+             const uU = UU.blockNameToBlockId(FU, !0),
+               tU = De(FU);
+             null !== uU && tU.length > 0 && (this.offsetsList.push(tU), this.offsetsIndexById[uU] = this.offsetsList.length)
```

#### 325. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3752-L3758` → after: `L16189-L16305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16189-L16305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16189-L16305) · [Before (L3752-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3752-L3758)

```diff
-       static _ParseParticleSystem(UU, oU, yU) {
-         throw (0, zU.k)("ParseParticle")
-       }
-       static Parse(UU, oU, yU) {
-         const qU = UU.particleSystem,
-           RU = new zo(zo._ParseParticleSystem(qU, oU, yU, !0));
-         return RU.type = UU.type, RU.inheritDirection = UU.inheritDirection, RU.inheritedVelocityAmount = UU.inheritedVelocityAmount, RU.particleSystem._isSubEmitter = !0, RU
+       onAfterRender(UU, uU) {
+         this.indexed || this.index(UU);
+         const FU = performance.now();
+         if (FU - this.lastCheckMs < 100) return;
+         this.lastCheckMs = FU, this.checks++;
+         const tU = TK.e.Eo,
+           [aU, gU, pU] = Ye(uU, tU);
+         let nU = !1;
+         const NU = [];
+         let dU = 0;
+         for (let AU = aU - 2; AU <= aU + 2; AU++)
+           for (let uU = gU - 1; uU <= gU + 1; uU++)
+             for (let aU = pU - 2; aU <= pU + 2; aU++) {
+               const gU = dU++,
+                 pU = Ve(AU, uU, aU),
+                 oU = UU.getChunkVersion(AU, uU, aU);
+ ... (101 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3760-L3761` → after: `L16307-L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16307-L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16307-L16322) · [Before (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3760-L3761)

```diff
-       dispose() {
-         this.particleSystem.dispose()
+       build(UU, uU, FU) {
+         const tU = uU[0],
+           aU = [],
+           gU = [];
+         for (const [pU, nU, NU] of uU)(0, HK.e)(aU, gU, [pU - tU[0] + .5, nU - tU[1] + .5, NU - tU[2] + .5], Ub, FU);
+         return UU.createGameMesh({
+           positions: aU,
+           indices: gU
+         }, {
+           rgb: FU ? Fb : ub,
+           alpha: .4
+         }, tU)
+       }
+       clearMeshes(UU) {
+         for (const uU of this.meshes) UU.disposeGameMesh(uU);
+         this.meshes = []
```

#### 327. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3764-L3766` → after: `L16325-L16345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16325-L16345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16325-L16345) · [Before (L3764-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3764-L3766)

```diff
-     var vo = yU(43281),
-       to = yU(43411);
-     const go = () => {};
+     const ab = 1 / .6,
+       gb = 200,
+       pb = {
+         colours: [
+           [127, 233, 255],
+           [180, 140, 255]
+         ],
+         life: [.12, .22],
+         size: [.12, .2],
+         perBlock: 3
+       },
+       nb = {
+         colours: [
+           [120, 255, 150],
+           [200, 255, 120]
+         ],
+ ... (5 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3769-L3779` → after: `L16348-L16349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16348-L16349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16348-L16349) · [Before (L3769-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3769-L3779)

```diff
-         this.particlePositionGenerator = go, this.particleDestinationGenerator = go, this.particleDirectionGenerator = go
-       }
-       startDirectionFunction(UU, oU, yU, qU) {
-         const RU = DU.l.cp[0];
-         if (this.particleDirectionGenerator && this.particleDirectionGenerator !== go) this.particleDirectionGenerator(-1, yU, RU);
-         else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== go) {
-           this.particleDestinationGenerator(-1, yU, RU);
-           const UU = DU.l.cp[1];
-           RU.subtractToRef(yU.position, UU), UU.scaleToRef(1 / yU.lifeTime, RU)
-         } else RU.set(0, 0, 0);
-         qU ? oU.Av(RU) : DU.q.TransformNormalToRef(RU, UU, oU)
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pb;
+         this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = gb, this.lastMs = 0
```

#### 329. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3781-L3783` → after: `L16351-L16352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16351-L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16351-L16352) · [Before (L3781-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3781-L3783)

```diff
-       startPositionFunction(UU, oU, yU, qU) {
-         const RU = DU.l.cp[0];
-         this.particlePositionGenerator && this.particlePositionGenerator !== go ? this.particlePositionGenerator(-1, yU, RU) : RU.set(0, 0, 0), qU ? oU.Av(RU) : DU.q.TransformCoordinatesToRef(RU, UU, oU)
+       static blade() {
+         return new db(nb)
```

#### 330. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3785-L3787` → after: `L16354-L16356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16354-L16356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16354-L16356) · [Before (L3785-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3785-L3787)

```diff
-       clone() {
-         const UU = new Lo;
-         return hU.e.DeepCopy(this, UU), UU
+       ub(UU, uU) {
+         const FU = Math.min(uU.arcStruck, uU.arcPoints.length);
+         this.draw(UU, [uU.arcFrom, ...uU.arcPoints], uU.arcPoints.slice(0, FU))
```

#### 331. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3789-L3795` → after: `L16358-L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16358-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16358-L16364) · [Before (L3789-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3789-L3795)

```diff
-       applyToShader(UU) {}
-       buildUniformLayout(UU) {}
-       getEffectDefines() {
-         return "#define CUSTOMEMITTER"
-       }
-       getClassName() {
-         return "CustomParticleEmitter"
+       onBlade(UU, uU) {
+         const [FU, tU, aU] = uU.bladeCentre, [gU, pU] = uU.bladeFacing, nU = FU - 1.5 * gU, NU = aU - 1.5 * pU, dU = Math.atan2(pU, gU), AU = [];
+         for (let oU = 0; oU <= 8; oU++) {
+           const UU = dU - Nb / 2 + Nb * oU / 8;
+           AU.push([nU + 2.5 * Math.cos(UU), tU, NU + 2.5 * Math.sin(UU)])
+         }
+         this.draw(UU, AU, uU.bladeStruck)
```

#### 332. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3797-L3799` → after: `L16366-L16368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16366-L16368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16366-L16368) · [Before (L3797-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3797-L3799)

```diff
-       serialize() {
-         const UU = {};
-         return UU.type = this.getClassName(), UU.particlePositionGenerator = this.particlePositionGenerator, UU.particleDestinationGenerator = this.particleDestinationGenerator, UU
+       dispose() {
+         var UU;
+         null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
```

#### 333. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3801-L3802` → after: `L16370-L16433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16370-L16433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16370-L16433) · [Before (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3801-L3802)

```diff
-       parse(UU) {
-         UU.particlePositionGenerator && (this.particlePositionGenerator = UU.particlePositionGenerator), UU.particleDestinationGenerator && (this.particleDestinationGenerator = UU.particleDestinationGenerator)
+       draw(UU, uU, FU) {
+         if (!UU.particlesEnabled() || uU.length < 2) return;
+         const tU = performance.now();
+         this.budget = Math.min(gb, this.budget + (tU - this.lastMs) / 1e3 * gb), this.lastMs = tU;
+         const aU = [];
+         let gU = 0,
+           pU = uU[0];
+         for (const bU of uU.slice(1)) {
+           const UU = Math.min(48, Math.round(Math.hypot(bU[0] - pU[0], bU[1] - pU[1], bU[2] - pU[2]) * this.style.perBlock));
+           aU.push([pU, bU, UU]), gU += UU, pU = bU
+         }
+         const nU = FU.length;
+         gU += 10 * nU;
+         const NU = gU > this.budget ? this.budget / gU : 1;
+         if (0 === gU || NU * gU < 1) return;
+         const dU = uU[0],
+ ... (48 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3805-L3807` → after: `L16436-L16444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16436-L16444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16436-L16444) · [Before (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3805-L3807)

```diff
-     const Io = DU.q.Zero(),
-       Bo = DU.q.Zero(),
-       jo = DU.q.Zero();
+     const Ab = new Set(["Sky Spring"]);
+ 
+     function ob(UU, uU, FU) {
+       const tU = UU.split("|")[0];
+       return "Air" !== uU || FU || ! function(UU) {
+         const uU = UU.split("|")[0];
+         return void 0 !== wu[uU] || Ab.has(uU)
+       }(tU) ? null : UU
+     }
```

#### 335. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3810` → after: `L16447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16447) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3810)

```diff
-         this.strength = 0, this.position = DU.q.Zero()
+         this.lastTapAt = -1 / 0
```

#### 336. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3812-L3821` → after: `L16449-L16451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16449-L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16449-L16451) · [Before (L3812-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3812-L3821)

```diff
-       _processParticle(UU, oU) {
-         this.position.subtractToRef(UU.position, Io);
-         const yU = Io.lengthSquared() + 1;
-         Io.normalize().scaleToRef(this.strength / yU, Bo), Bo.scaleToRef(oU._tempScaledUpdateSpeed, jo), UU.direction.addInPlace(jo)
-       }
-       serialize() {
-         return {
-           position: this.position.LVU(),
-           strength: this.strength
-         }
+       isNewPress(UU) {
+         const uU = UU - this.lastTapAt >= 300;
+         return this.lastTapAt = UU, uU
```

#### 337. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3824-L3825` → after: `L16454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16454) · [Before (L3824-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3824-L3825)

```diff
-     const uo = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
-     class Xo extends bo {
+     class Kb {
```

#### 338. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3827-L3863` → after: `L16456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16456) · [Before (L3827-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3827-L3863)

```diff
-         super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metad … [truncated]
-           if (!this._subEmitters || 0 === this._subEmitters.length) return;
-           const oU = Math.floor(Math.random() * this._subEmitters.length);
-           for (const yU of this._subEmitters[oU])
-             if (1 === yU.type) {
-               const oU = yU.clone();
-               UU._inheritParticleInfoToSubEmitter(oU), oU.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(oU.particleSystem), oU.particleSystem.start()
-             }
-         }
-       }
-       get source() {
-         return this._source
-       }
-       get isNodeGenerated() {
-         return null !== this._source
-       }
- ... (21 more removed lines; see GitHub link above)
+         this.presses = new Wb, this.predicted = null
```

#### 339. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3865-L3866` → after: `L16458-L16463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16458-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16458-L16463) · [Before (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3865-L3866)

```diff
-       removeAttractor(UU) {
-         super.removeAttractor(UU), 0 === this._attractors.length && this._attractorUpdate && Ao(this._attractorUpdate)
+       tap(UU, uU) {
+         const FU = this.presses.isNewPress(uU);
+         return FU && (this.predicted = {
+           station: UU,
+           at: uU
+         }), FU
```

#### 340. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3868-L3870` → after: `L16465-L16467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16465-L16467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16465-L16467) · [Before (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3868-L3870)

```diff
-       start() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
-         this.canStart() && super.start(UU)
+       consumeServerOpen(UU, uU) {
+         const FU = this.predicted;
+         return !(null === FU || FU.station !== UU || uU - FU.at > 2e3) && (this.predicted = null, !0)
```

#### 341. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3872-L3901` → after: `L16469-L16472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16469-L16472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16469-L16472) · [Before (L3872-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3872-L3901)

```diff
-       _prepareSubEmitterInternalArray() {
-         if (this._subEmitters = new Array, this.subEmitters)
-           for (const UU of this.subEmitters) UU instanceof Xo ? this._subEmitters.push([new zo(UU)]) : UU instanceof zo ? this._subEmitters.push([UU]) : UU instanceof Array && this._subEmitters.push(UU)
-       }
-       _stopSubEmitters() {
-         if (this.activeSubSystems) {
-           for (const UU of this.activeSubSystems) UU.stop(!0);
-           this.activeSubSystems = []
-         }
-       }
-       _removeFromRoot() {
-         if (!this._rootParticleSystem) return;
-         const UU = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== UU && this._rootParticleSystem.activeSubSystems.splice(UU, 1), this._rootParticleSystem = null
-       }
-       _preStart() {
-         this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
- ... (14 more removed lines; see GitHub link above)
+     }
+     class xb {
+       constructor() {
+         this.thrustAt = -1 / 0
```

#### 342. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3903-L4055` → after: `L16474-L16475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16474-L16475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16474-L16475) · [Before (L3903-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3903-L4055)

```diff
-       _onDispose() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), UU && this.particles)
-           for (const yU of this.particles)
-             if (yU._properties.attachedSubEmitters)
-               for (let UU = yU._properties.attachedSubEmitters.length - 1; UU >= 0; UU -= 1) yU._properties.attachedSubEmitters[UU].dispose();
-         if (oU && this.activeSubSystems)
-           for (let yU = this.activeSubSystems.length - 1; yU >= 0; yU -= 1) this.activeSubSystems[yU].dispose();
-         if (this._subEmitters && this._subEmitters.length) {
-           for (let UU = 0; UU < this._subEmitters.length; UU++)
-             for (const oU of this._subEmitters[UU]) oU.dispose();
-           this._subEmitters = [], this.subEmitters = []
-         }
-         this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
-       }
- ... (137 more removed lines; see GitHub link above)
+       lit(UU, uU) {
+         return UU && (this.thrustAt = uU), uU - this.thrustAt < 200
```

#### 343. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4057-L4139` → after: `L16477-L16539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16477-L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16477-L16539) · [Before (L4057-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4057-L4139)

```diff
-       static _Serialize(UU, oU, yU) {
-         if (UU.name = oU.name, UU.id = oU.id, UU.capacity = oU.getCapacity(), UU.disposeOnStop = oU.disposeOnStop, UU.manualEmitCount = oU.manualEmitCount, oU.emitter.position) {
-           const yU = oU.emitter;
-           UU.emitterId = yU.id
-         } else {
-           const yU = oU.emitter;
-           UU.emitter = yU.LVU()
-         }
-         if (oU.particleEmitterType && (UU.particleEmitterType = oU.particleEmitterType.serialize()), oU.particleTexture)
-           if (yU) UU.texture = oU.particleTexture.serialize();
-           else {
-             const yU = oU.particleTexture;
-             UU.textureName = oU.particleTexture.name, UU.invertY = !!yU._invertY;
-             const qU = {};
-             for (const UU of uo) qU[UU] = yU[UU];
-             qU.samplingMode = yU.samplingMode, UU.textureSettings = qU
- ... (67 more removed lines; see GitHub link above)
+     }
+     const Lb = [.1, .05, .1],
+       eb = {
+         texture: "effect_5",
+         capacity: Math.ceil(48),
+         minLifeTime: .35,
+         maxLifeTime: .8,
+         minEmitPower: 1,
+         maxEmitPower: 2,
+         minSize: .2,
+         maxSize: .45,
+         emitRate: 0,
+         gravity: [0, -2, 0],
+         dir1: [-.15, -1, -.15],
+         dir2: [.15, -1, .15],
+         colorGradients: [{
+ ... (47 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4141-L4149` → after: `L16541-L16601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16541-L16601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16541-L16601) · [Before (L4141-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4141-L4149)

```diff
-         const ZU = oU.getVelocityGradients();
-         if (ZU) {
-           UU.velocityGradients = [];
-           for (const oU of ZU) {
-             const yU = {
-               gradient: oU.gradient,
-               factor1: oU.factor1
-             };
-             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.velocityGradients.push(yU)
+         const nU = null !== (tU = this.flames.get(FU)) && void 0 !== tU ? tU : this.create(UU, FU, gU),
+           NU = null !== (aU = UU.getDrawnHeading(FU)) && void 0 !== aU ? aU : 0,
+           dU = this.at;
+         dU[0] = gU[0] - .35 * Math.sin(NU), dU[1] = gU[1] + 1.05, dU[2] = gU[2] - .35 * Math.cos(NU), nU.particles.moveTo(dU), this.setEmitting(nU, !0)
+       }
+       setEmitting(UU, uU) {
+         UU.emitting !== uU && (UU.emitting = uU, uU || (UU.offAt = performance.now()), UU.particles.setEmitRate(uU ? 60 : 0))
+       }
+       create(UU, uU, FU) {
+         const tU = {
+           particles: UU.createParticles(eb, {
+             pos: FU,
+             half: Lb
+           }),
+           emitting: !1,
+           offAt: performance.now()
+ ... (45 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4152-L4161` → after: `L16658-L16674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16658-L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16658-L16674) · [Before (L4152-L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4152-L4161)

```diff
-         const nU = oU.getDragGradients();
-         if (nU) {
-           UU.dragGradients = [];
-           for (const oU of nU) {
-             const yU = {
-               gradient: oU.gradient,
-               factor1: oU.factor1
-             };
-             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.dragGradients.push(yU)
-           }
+       }
+       trackerBox() {
+         var UU, uU;
+         const FU = null !== (UU = this.tracker) && void 0 !== UU && UU.isConnected ? this.tracker : null !== (uU = this.trackers[0]) && void 0 !== uU ? uU : null;
+         if (FU !== this.tracker && this.watch(FU), this.boxStale && FU) {
+           var tU, aU, gU;
+           this.boxStale = !1;
+           const UU = FU.closest(".NoRoom") ? null : FU.getBoundingClientRect(),
+             uU = UU && UU.width > 0 ? null === (tU = this.hud) || void 0 === tU ? void 0 : tU.getBoundingClientRect() : void 0,
+             pU = UU && uU ? Math.max(UU.top, uU.top) : null !== (aU = null === UU || void 0 === UU ? void 0 : UU.top) && void 0 !== aU ? aU : 0,
+             nU = UU && uU ? Math.min(UU.bottom, uU.bottom) : null !== (gU = null === UU || void 0 === UU ? void 0 : UU.bottom) && void 0 !== gU ? gU : 0;
+           this.box = UU && UU.width > 0 && nU > pU ? {
+             left: UU.left,
+             top: pU,
+             right: UU.right,
+             bottom: nU
+ ... (1 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4163-L4172` → after: `L16676-L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16676-L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16676-L16688) · [Before (L4163-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4163-L4172)

```diff
-         const TU = oU.getEmitRateGradients();
-         if (TU) {
-           UU.emitRateGradients = [];
-           for (const oU of TU) {
-             const yU = {
-               gradient: oU.gradient,
-               factor1: oU.factor1
-             };
-             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.emitRateGradients.push(yU)
-           }
+         return FU ? this.box : null
+       }
+       barsBox() {
+         if (this.barsStale) {
+           var UU;
+           this.barsStale = !1;
+           const uU = null === (UU = this.statBars[0]) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
+           this.bars = uU && uU.width > 0 && uU.height > 0 ? {
+             left: uU.left,
+             top: uU.top,
+             right: uU.right,
+             bottom: uU.bottom
+           } : null
```

#### 347. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4174-L4183` → after: `L16690-L16703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16690-L16703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16690-L16703) · [Before (L4174-L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4174-L4183)

```diff
-         const hU = oU.getStartSizeGradients();
-         if (hU) {
-           UU.startSizeGradients = [];
-           for (const oU of hU) {
-             const yU = {
-               gradient: oU.gradient,
-               factor1: oU.factor1
-             };
-             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.startSizeGradients.push(yU)
-           }
+         return this.bars
+       }
+       toastBox(UU) {
+         var uU;
+         const FU = null !== (uU = this.toasts[0]) && void 0 !== uU ? uU : null;
+         if (FU !== this.toastEl || UU && FU) {
+           this.toastEl = FU;
+           const UU = null === FU || void 0 === FU ? void 0 : FU.getBoundingClientRect();
+           this.toast = UU && UU.width > 0 && UU.height > 0 ? {
+             left: UU.left,
+             top: UU.top,
+             right: UU.right,
+             bottom: UU.bottom
+           } : null
```

#### 348. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4185-L4194` → after: `L16705-L16767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16705-L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16705-L16767) · [Before (L4185-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4185-L4194)

```diff
-         const PU = oU.getLifeTimeGradients();
-         if (PU) {
-           UU.lifeTimeGradients = [];
-           for (const oU of PU) {
-             const yU = {
-               gradient: oU.gradient,
-               factor1: oU.factor1
-             };
-             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.lifeTimeGradients.push(yU)
-           }
+         return this.toast
+       }
+       liftAbove(UU, uU, FU) {
+         var tU;
+         const aU = this.anchorOf(UU);
+         if (!aU) return 0;
+         const gU = aU.x + FU + (null !== (tU = this.labelOffsets.get(UU)) && void 0 !== tU ? tU : 0),
+           {
+             halfWidth: pU,
+             labelled: nU
+           } = this.extentOf(UU),
+           NU = aU.y + this.em * (nU ? 6.2 : 3);
+         return NU < uU.top - 6 || gU + pU < uU.left - 6 || gU - pU > uU.right + 6 ? 0 : uU.top - 6 - NU
+       }
+       watch(UU) {
+         var uU, FU;
+ ... (47 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4196-L4206` → after: `L16769-L16771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16769-L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16769-L16771) · [Before (L4196-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4196-L4206)

```diff
-         const pU = oU.getLimitVelocityGradients();
-         if (pU) {
-           UU.limitVelocityGradients = [];
-           for (const oU of pU) {
-             const yU = {
-               gradient: oU.gradient,
-               factor1: oU.factor1
-             };
-             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.limitVelocityGradients.push(yU)
-           }
-           UU.limitVelocityDamping = oU.limitVelocityDamping
+         return {
+           halfWidth: uU,
+           labelled: FU
```

#### 350. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4210-L4211` → after: `L16774-L16786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16774-L16786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16774-L16786) · [Before (L4210-L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4210-L4211)

```diff
-       clone(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       halfWidthOf(UU) {
+         let uU = this.halfWidths.get(UU);
+         return void 0 === uU && (uU = UU.offsetWidth / 2, this.halfWidths.set(UU, uU), this.sizes.observe(UU), this.labels.add(UU)), uU
+       }
+       forgetGoneLabels() {
+         for (const UU of this.labels) UU.isConnected || (this.sizes.unobserve(UU), this.halfWidths.delete(UU), this.labels.delete(UU))
+       }
+       anchorOf(UU) {
+         const uU = UU.style.translate,
+           FU = this.anchors.get(UU);
+         if (FU && FU.translate === uU && FU.innerWidth === this.innerWidth && FU.innerHeight === this.innerHeight) return FU;
+         const tU = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(uU);
+         if (!tU) return null;
```

#### 351. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4213` → after: `L16788-L16792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16788-L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16788-L16792) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4213)

```diff
-           ...this._customWrappers
+           translate: uU,
+           x: parseFloat(tU[1]) / 100 * this.innerWidth,
+           y: parseFloat(tU[2]) / 100 * this.innerHeight,
+           innerWidth: this.innerWidth,
+           innerHeight: this.innerHeight
```

#### 352. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4215-L4255` → after: `L16794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16794) · [Before (L4215-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4215-L4255)

```diff
-         let RU = null;
-         const DU = this._engine;
-         if ((0, zU.c)(DU.createEffectForParticles) && null != this.customShader) {
-           RU = this.customShader;
-           const UU = RU.shaderOptions.defines.length > 0 ? RU.shaderOptions.defines.join("\n") : "",
-             oU = DU.createEffectForParticles(RU.shaderPath.fragmentElement, RU.shaderOptions.uniforms, RU.shaderOptions.samplers, UU);
-           qU[0] ? qU[0].effect = oU : this.setCustomEffect(oU, 0)
-         }
-         const VU = this.serialize(yU),
-           kU = !1 === yU && this.particleTexture ? this.particleTexture.clone() : null;
-         kU && (VU.textureName = void 0);
-         const MU = Xo.Parse(VU, this._scene || this._engine, this._rootUrl);
-         return MU.name = UU, MU.customShader = RU, MU._customWrappers = qU, kU && (MU.particleTexture = kU), void 0 === oU && (oU = this.emitter), this.noiseTexture && (MU.noiseTexture = this.noiseTexture.clone()), MU.emitter = oU, this.preventAutoStart || MU.start(), MU
-       }
-     }
-     Xo.BILLBOARDMODE_Y = 2, Xo.BILLBOARDMODE_ALL = 7, Xo.BILLBOARDMODE_STRETCHED = 8, Xo.BILLBOARDMODE_STRETCHED_LOCAL = 9;
- ... (25 more removed lines; see GitHub link above)
+         return this.anchors.set(UU, aU), aU
```

#### 353. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4260-L4266` → after: `L16833-L16836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16833-L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16833-L16836) · [Before (L4260-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4260-L4266)

```diff
-       switch (UU) {
-         case ZU.d.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case ZU.d.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+       return uU => {
+         let FU = 0;
+         for (const tU of UU.getInventoryItems())(null === tU || void 0 === tU ? void 0 : tU.name) === uU && (FU += null === tU.amount ? 1 : Math.max(tU.amount, 0));
+         return FU
```

#### 354. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4269-L4313` → after: `L16839-L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16839-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16839-L16856) · [Before (L4269-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4269-L4313)

```diff
-     let FU = (() => {
-       var UU;
-       let oU, kU, ZU, hU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU = MU.b,
-         HU = [],
-         bU = [],
-         xU = [],
-         NU = [],
-         zU = [],
-         vU = [],
-         tU = [],
-         gU = [],
-         LU = [],
-         IU = [],
-         BU = [],
-         jU = [],
-         SU = [],
- ... (29 more removed lines; see GitHub link above)
+ 
+     function yb(UU, uU, FU, tU) {
+       UU.getClientOption(uU, "canCraft") && "inventory" !== ga.d.get("openInGameMenuName") && (hb.open(FU, tU.get(), Eb(UU)), qa.h.ao("toggleMenu", `inventory|${FU}`))
+     }
+     let cb = null,
+       zb = !1;
+ 
+     function Jb(UU) {
+       const uU = (0, gg.d)();
+       UU === cb && uU === zb || (cb = UU, zb = uU, (0, Ca.p)(function(UU, uU) {
+         const FU = new Map;
+         for (let tU = UU + 1; tU <= aU.length; tU++) {
+           const aU = hg(tU, UU, uU);
+           if (aU)
+             for (const uU of bU(tU).unlocks) FU.set(uU, {
+               ...aU,
+ ... (2 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4315-L4343` → after: `L16858-L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16858-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16858-L16944) · [Before (L4315-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4315-L4343)

```diff
-         isReadyForSubMesh(oU, yU) {
-           const qU = yU._drawWrapper;
-           if (this.isFrozen && qU.effect && qU._wasPreviouslyReady) return !0;
-           yU.materialDefines || (yU.materialDefines = new wU);
-           const RU = yU.materialDefines,
-             DU = this.iW();
-           if (this._isReadyForSubMesh(yU)) return !0;
-           if ((0, CU.bb)(oU, DU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, RU, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, CU.Q)(oU, RU, !0, !1), RU.IMAGEPROCESSINGPOSTPROCESS !== DU.imageProcessingConfiguration.applyByPostProcess && RU.mar … [truncated]
-             RU.markAsProcessed(), DU.resetCachedMaterial();
-             const oU = new pU.e;
-             RU.FOG && oU.addFallback(1, "FOG"), RU.IMAGEPROCESSINGPOSTPROCESS = DU.imageProcessingConfiguration.applyByPostProcess, RU.DITHER = this.dithering, RU.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
-             const qU = [nU.d.PositionKind];
-             RU.VERTEXCOLOR && qU.push(nU.d.ColorKind);
-             const VU = "sky",
-               kU = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue … [truncated]
-             (0, mU.e)(kU);
- ... (13 more removed lines; see GitHub link above)
+         return FU
+       }(UU, uU)))
+     }
+ 
+     function Sb() {
+       return (0, Ca.w)(Pg(Object.keys(PU), Cg)), () => {
+         (0, Ca.w)([])
+       }
+     }
+ 
+     function Zb(UU, uU, FU) {
+       var tU, aU;
+       const gU = UU.getTargetedBlock();
+       if (!gU || ! function(UU, uU, FU) {
+           if ("Chest" !== uU) return !1;
+           const tU = UU.split("|")[0];
+ ... (71 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4345` → after: `L16946-L16948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16946-L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16946-L16948) · [Before (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4345)

```diff
-           return !(!yU.effect || !yU.effect.isReady()) && (RU._renderId = DU.getRenderId(), qU._wasPreviouslyReady = !0, !0)
+           of null !== (tU = null === (gU = pU.charge) || void 0 === gU ? void 0 : gU.items) && void 0 !== tU ? tU : []) {
+           var tU, gU;
+           FU.push(UU)
```

#### 357. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4347-L4357` → after: `L16950-L16987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16950-L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16950-L16987) · [Before (L4347-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4347-L4357)

```diff
-         bindForSubMesh(UU, oU, yU) {
-           const qU = this.iW(),
-             RU = yU.materialDefines;
-           if (!RU) return;
-           const DU = yU.effect;
-           if (!DU) return;
-           this._activeEffect = DU, this.bindOnlyWorldMatrix(UU), this._activeEffect.setMatrix("viewProjection", qU.getTransformMatrix()), this._mustRebind(qU, DU, yU) && ((0, mU.h)(DU, this, qU), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
-           const kU = qU.activeCamera;
-           if (kU) {
-             const UU = kU.getWorldMatrix();
-             this._cameraPosition.x = UU.m[12], this._cameraPosition.y = UU.m[13], this._cameraPosition.z = UU.m[14], this._activeEffect.setVector3("cameraPosition", VU.TmpVectors.cp[0].Av(this._cameraPosition).zZU(qU.floatingOriginOffset))
+       }
+       return {
+         message: UU,
+         itemNames: uU([...new Set(FU)])
+       }
+     }
+     const Mb = "baf2MultiblockGuide";
+     const Xb = new Map;
+     const Rb = function(UU, uU, FU, aU) {
+       let {
+         localPlayerId: gU
+       } = aU;
+       const pU = new Tp,
+         nU = new IW,
+         dU = new lW,
+         AU = new RW(dU),
+ ... (22 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4359-L4361` → after: `L16989-L17007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16989-L17007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L16989-L17007) · [Before (L4359-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4359-L4361)

```diff
-           if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbi … [truncated]
-             const UU = qU.Ep()._currentRenderTarget;
-             this._activeEffect.setFloat("maxColorValue", KU(UU?.texture?.type))
+           return tU
+         }(eU, gU, UU),
+         GU = new Pa(qU),
+         PU = new GK((() => ga.d.get("loadingOverlayVisible"))),
+         hU = new aA(bU, GU, PU),
+         EU = new cK,
+         cU = new rb(PU),
+         zU = new Ib((UU => {
+           PU.show(UU, UU.baf2ToastMs)
+         })),
+         ZU = new kK(oU),
+         jU = new ne(ZU),
+         QU = new pp,
+         rU = new ze,
+         IU = new Jp,
+         kU = new OK({
+ ... (3 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4363-L4366` → after: `L17009-L17017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17009-L17017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17009-L17017) · [Before (L4363-L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4363-L4366)

```diff
-           if (!this.useSunPosition) {
-             const UU = Math.PI * (this.inclination - .5),
-               oU = 2 * Math.PI * (this.azimuth - .5);
-             this.sunPosition.x = this.distance * Math.cos(oU) * Math.cos(UU), this.sunPosition.y = this.distance * Math.sin(-UU), this.sunPosition.z = this.distance * Math.sin(oU) * Math.cos(UU), VU.Quaternion.FromUnitVectorsToRef(VU.cp.UpReadOnly, this.up, this._skyOrientation), … [truncated]
+         }),
+         BU = new ex(kU),
+         MU = new Cx(kU),
+         XU = new Mx(kU, (UU => function(UU, uU) {
+           const FU = Jn(uU.w, uU.h, uU.d),
+             tU = new Uint8Array(FU);
+           for (let aU = 0; aU < FU; aU++) {
+             const FU = ox(UU, XF(uU, OF(uU, aU)));
+             tU[aU] = null === FU ? 0 : En(FU)
```

#### 360. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4368-L4465` → after: `L17019-L17059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17019-L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17019-L17059) · [Before (L4368-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4368-L4465)

```diff
-           this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(oU, this._activeEffect, yU)
-         }
-         getAnimatables() {
-           return []
-         }
-         dispose(UU) {
-           super.dispose(UU)
-         }
-         clone(oU) {
-           return DU.c.Clone((() => new UU(oU, this.iW())), this)
-         }
-         serialize() {
-           const UU = super.serialize();
-           return UU.customType = "BABYLON.SkyMaterial", UU
-         }
-         getClassName() {
- ... (82 more removed lines; see GitHub link above)
+           return tU
+         }(eU, UU)), vU),
+         lU = new Xx(kU, vU),
+         OU = new kx,
+         TU = (UU, uU) => {
+           let [FU, tU, aU] = UU;
+           OU.answered(uU) || PU.show({
+             baf2ToastText: [(0, RU.je)({
+               translationKey: "buildAFactory2Game:rxSizeNotTaken",
+               params: {
+                 w: FU,
+                 h: tU,
+                 d: aU
+               }
+             }, RU.I.whiteUiText)],
+             baf2ToastMs: 4e3,
+ ... (25 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4467-L4478` → after: `L17061-L17176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17061-L17176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17061-L17176) · [Before (L4467-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4467-L4478)

```diff
-           },
-           metadata: yU
-         }, BU, jU), (0, qU.g)(null, null, lU, {
-           kind: "field",
-           name: "inclination",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "inclination" in UU,
-             get: UU => UU.inclination,
-             set: (UU, oU) => {
-               UU.inclination = oU
+           }(eU, ZU, uU) : nu.line(UU, uU),
+           version: () => nu.version() + ZU.version()
+         }, (UU => ix(kU.all(), UU, (UU => ox(eU, UU)))), (() => GU.get().tier)),
+         du = new dL,
+         Au = new tb,
+         Wu = new db,
+         Ku = db.blade(),
+         xu = new bb,
+         Lu = new SK,
+         eu = new sb,
+         qu = new Kb,
+         Cu = new Wb;
+       let vu = -1 / 0,
+         iu = -1 / 0,
+         su = -1 / 0;
+       const Pu = () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4480-L4491` → after: `L17178-L17189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17178-L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17178-L17189) · [Before (L4480-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4480-L4491)

```diff
-           },
-           metadata: yU
-         }, SU, dU), (0, qU.g)(null, null, sU, {
-           kind: "field",
-           name: "azimuth",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "azimuth" in UU,
-             get: UU => UU.azimuth,
-             set: (UU, oU) => {
-               UU.azimuth = oU
+           })), hu.push((0, ta.q)({
+             id: "baf2Quests",
+             labelKey: "buildAFactory2Game:questBookTitle",
+             icon: {
+               kind: "item",
+               name: "Book"
+             },
+             className: "Baf2QuestsButton",
+             onClick: () => {
+               Eu({
+                 kind: "quests"
+               }), (0, aa.E)()
```

#### 363. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4493-L4504` → after: `L17191-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17191-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17191-L17222) · [Before (L4493-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4493-L4504)

```diff
-           },
-           metadata: yU
-         }, uU, XU), (0, qU.g)(null, null, rU, {
-           kind: "field",
-           name: "sunPosition",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "sunPosition" in UU,
-             get: UU => UU.sunPosition,
-             set: (UU, oU) => {
-               UU.sunPosition = oU
+           })), hu.push(function(UU, uU) {
+             let FU = null,
+               tU = () => {};
+             const aU = uU => {
+               var aU;
+               let {
+                 tutorial: gU,
+                 tutorialKnown: pU
+               } = uU;
+               (null === (aU = FU) || void 0 === aU ? void 0 : aU.tutorial) === gU && FU.tutorialKnown === pU || (FU = {
+                 tutorial: gU,
+                 tutorialKnown: pU
+               }, tU = (0, ta.q)({
+                 id: "baf2Tutorial",
+                 order: -1,
+                 labelKey: FA[gU],
+ ... (16 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4506-L4517` → after: `L17224-L17241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17224-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17224-L17241) · [Before (L4506-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4506-L4517)

```diff
-           },
-           metadata: yU
-         }, EU, WU), (0, qU.g)(null, null, aU, {
-           kind: "field",
-           name: "useSunPosition",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "useSunPosition" in UU,
-             get: UU => UU.useSunPosition,
-             set: (UU, oU) => {
-               UU.useSunPosition = oU
+           }(hU, GU)), zu = !1, hu.push((0, gg.i)((() => {
+             null !== cb && Jb(cb)
+           }))), hu.push(Sb()), hu.push(function() {
+             const UU = qa.h.subscribe(ia, ka),
+               uU = () => {
+                 if (Ia) {
+                   const UU = Ia;
+                   Ia = null, (0, Ca.s)(UU)
+                 }
+               },
+               FU = qa.h.subscribe("toggleMenu", (UU => {
+                 "inventory" === (null === UU || void 0 === UU ? void 0 : UU.split("|")[0]) && uU()
+               })),
+               tU = qa.h.subscribe("appManagerUpdated|openInGameMenuName", (UU => {
+                 "inventory" === UU && uU()
+               }));
+ ... (2 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4519-L4530` → after: `L17243-L17249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17243-L17249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17243-L17249) · [Before (L4519-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4519-L4530)

```diff
-           },
-           metadata: yU
-         }, cU, iU), (0, qU.g)(null, null, OU, {
-           kind: "field",
-           name: "cameraOffset",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "cameraOffset" in UU,
-             get: UU => UU.cameraOffset,
-             set: (UU, oU) => {
-               UU.cameraOffset = oU
+           }()), hu.push(function(UU) {
+             const uU = Eb(UU),
+               FU = qa.h.subscribe(ia, (UU => {
+                 hb.follow(UU, uU)
+               }));
+             return () => {
+               qa.h.unsubscribe(FU), hb.clear()
```

#### 366. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4532-L4543` → after: `L17251-L17258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17251-L17258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17251-L17258) · [Before (L4532-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4532-L4543)

```diff
-           },
-           metadata: yU
-         }, fU, Uo), (0, qU.g)(null, null, JU, {
-           kind: "field",
-           name: "up",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "up" in UU,
-             get: UU => UU.up,
-             set: (UU, oU) => {
-               UU.up = oU
+           }(eU)), hu.push(function() {
+             const UU = document.documentElement,
+               uU = (0, xK.e)(".InvenBodyRight", [], (() => {
+                 const uU = document.querySelector(".InvenBodyRight");
+                 uU && UU.style.setProperty("--baf2-backpack-width", `${uU.offsetWidth}px`)
+               }));
+             return () => {
+               uU(), UU.style.removeProperty("--baf2-backpack-width")
```

#### 367. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4545-L4556` → after: `L17260-L17263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17260-L17263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17260-L17263) · [Before (L4545-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4545-L4556)

```diff
-           },
-           metadata: yU
-         }, oo, yo), (0, qU.g)(null, null, GU, {
-           kind: "field",
-           name: "dithering",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "dithering" in UU,
-             get: UU => UU.dithering,
-             set: (UU, oU) => {
-               UU.dithering = oU
+           }()), hu.push(function() {
+             const UU = document.documentElement;
+             return UU.classList.add(Gb), () => {
+               UU.classList.remove(Gb)
```

#### 368. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4558-L4569` → after: `L17265-L17305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17265-L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17265-L17305) · [Before (L4558-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4558-L4569)

```diff
-           },
-           metadata: yU
-         }, qo, Ro), (0, qU.g)(null, null, YU, {
-           kind: "field",
-           name: "rawHdrOutput",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "rawHdrOutput" in UU,
-             get: UU => UU.rawHdrOutput,
-             set: (UU, oU) => {
-               UU.rawHdrOutput = oU
+           }()), hu.push((() => {
+             AU.dispose(), dU.dispose()
+           })), LU.start(eU), hu.push((() => {
+             LU.dispose(), xu.dispose(), jU.dispose()
+           }))
+         },
+         onClose: () => {
+           (0, Ca.s)([]), Ia = null, ra = new Set, cb = null, (0, Ca.p)(new Map), Xb.clear();
+           for (const UU of hu) UU();
+           GU.dispose(), Nu.dispose(), PU.dispose(), EU.dispose(), du.dispose(), Au.dispose(eU), BU.dispose(eU), MU.dispose(eU), mU.dispose(eU), DU.dispose(eU), VU.dispose(), Uu.dispose(), kU.dispose(), XU.dispose(), lU.dispose(), HU.dispose(), Wu.dispose(), Ku.dispose(), Lu.dispo … [truncated]
+         },
+         onAfterRender: (UU, uU) => {
+           var FU, tU, aU;
+           try {
+             LU.onAfterRender(uU)
+           } catch (dU) {
+ ... (25 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4571-L4582` → after: `L17307-L17513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17307-L17513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17307-L17513) · [Before (L4571-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4571-L4582)

```diff
-           },
-           metadata: yU
-         }, Do, Vo), (0, qU.g)(null, null, QU, {
-           kind: "field",
-           name: "cloudiness",
-           static: !1,
-           private: !1,
-           access: {
-             has: UU => "cloudiness" in UU,
-             get: UU => UU.cloudiness,
-             set: (UU, oU) => {
-               UU.cloudiness = oU
+           }(eU, gU), eU.isMining(), performance.now()), "dropMap" === (null === (aU = nU.get()) || void 0 === aU ? void 0 : aU.kind) && ht(pU[1]) && yu()
+         },
+         onPlayerChangeBlock: (UU, uU, FU, tU, aU, pU) => {
+           UU === gU && function(UU, uU, FU, tU, aU, gU, pU) {
+             const nU = ob(gU, pU, UU.isPlayerCrouching(uU));
+             if (null === nU) return;
+             if (UU.gb(FU, tU, aU, nU), !UU.getClientOption(uU, "canPickUpItems")) return;
+             const NU = wu[nU.split("|")[0]];
+             var dU, AU, oU;
+             void 0 !== NU && (dU = UU.getInventoryItems(), AU = NU, oU = TK.e.maxItemStackSize, UU.getInventoryFreeSlotCount(uU) > 0 || dU.some((UU => null !== UU && UU.name === AU && null !== UU.amount && UU.amount < oU))) && UU.playSound(uU, (0, jb.f)("pickUp"), .5, 1)
+           }(eU, UU, uU, FU, tU, aU, pU)
+         },
+         onPlayerAltAction: (UU, uU, FU, tU, aU) => {
+           var pU, nU;
+           if (!eU.getClientOption(gU, "canPickUpItems")) return;
+           const NU = null !== (pU = null === (nU = eU.kaU(gU)) || void 0 === nU ? void 0 : nU.name) && void 0 !== pU ? pU : null,
+ ... (191 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4584-L4594` → after: `L17515-L17663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR17515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L17515-L17663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L17515-L17663) · [Before (L4584-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4584-L4594)

```diff
-           },
-           metadata: yU
-         }, ko, Mo), yU && Object.defineProperty(UU, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: yU
-         })
-       })(), UU._ShaderLoader = new PU.e((() => [yU.e(680).then((() => yU(66836))), yU.e(673).then((() => yU(66840)))]), (() => [yU.e(697).then((() => yU(66849))), yU.e(691).then((() => yU(66857)))])), UU
-     })();
-     (0, hU.e)("BABYLON.SkyMaterial", FU)
+             const FU = (tu = UU.baf2IslandsOpen, au = "islands" === (null === (mU = nU.get()) || void 0 === mU ? void 0 : mU.kind), pu = su, nu = Date.now(), tu && !au && nu - pu < va.d);
+             Eu({
+               kind: "islands",
+               islands: UU,
+               arrivedAtMs: Date.now(),
+               backToCore: Ad(nU.get())
+             }), FU && (su = -1 / 0, iu = Date.now(), bU.send(uu, {
+               baf2IslandsAction: "open"
+             })), UU.baf2IslandsOpen && ("clientGame" !== ga.d.get("openInGameMenuName") && (0, pa.d)(), (0, aa.E)())
+           } else if ("baf2CoopTransfer" === UU) {
+             var DU;
+             const UU = uU;
+             UU.baf2TransferOn ? (Eu({
+               kind: "transfer",
+               transfer: UU,
+               arrivedAtMs: Date.now()
+ ... (133 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L4-L98) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L4)

```diff
-   44455: (UU, oU, yU) => {
+   56223: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       PostMatchWinners: () => xU
+     });
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(36805),
+       nU = FU(56226),
+       NU = FU(56230),
+       dU = FU(2453),
+       AU = FU(39968),
+       oU = FU(39970),
+       WU = FU(1548);
+ 
+     function KU(UU) {
+ ... (79 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7-L8` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L101-L102) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L7-L8)

```diff
-       e: () => nU,
-       g: () => ZU
+       f: () => oU,
+       j: () => NU
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10-L24` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L104-L113) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L10-L24)

```diff
-     var qU, RU = yU(40012),
-       DU = yU(39975);
-     ! function(UU) {
-       UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
-     }(qU || (qU = {}));
-     class VU {
-       static Interpolate(UU, oU, yU, qU, RU) {
-         if (0 === UU) return 0;
-         const DU = 1 - 3 * qU + 3 * oU,
-           VU = 3 * qU - 6 * oU,
-           kU = 3 * oU;
-         let MU = UU;
-         for (let ZU = 0; ZU < 5; ZU++) {
-           const oU = MU * MU;
-           MU -= (DU * (oU * MU) + VU * oU + kU * MU - UU) * (1 / (3 * DU * oU + 2 * VU * MU + kU)), MU = Math.min(1, Math.max(0, MU))
+     var tU = FU(40463),
+       aU = FU(42011);
+ 
+     function gU(UU, uU) {
+       let [FU, tU, aU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           MU: "catmull-rom-spline",
+           point: [FU, tU, aU + (.5 === UU ? uU : 0)]
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L27` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L115) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L26-L27)

```diff
-         return 3 * Math.pow(1 - MU, 2) * MU * yU + 3 * (1 - MU) * Math.pow(MU, 2) * RU + Math.pow(MU, 3)
-       }
+       })))
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L29-L333` → after: `L117-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L117-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L117-L145) · [Before (L29-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L29-L333)

```diff
-     class kU {
-       constructor(UU) {
-         this._radians = UU, this._radians < 0 && (this._radians += 2 * Math.PI)
-       }
-       degrees() {
-         return 180 * this._radians / Math.PI
-       }
-       radians() {
-         return this._radians
-       }
-       static BetweenTwoPoints(UU, oU) {
-         const yU = oU.subtract(UU),
-           qU = Math.atan2(yU.y, yU.x);
-         return new kU(qU)
-       }
-       static BetweenTwoVectors(UU, oU) {
- ... (289 more removed lines; see GitHub link above)
+ 
+     function pU(UU, uU, FU) {
+       return {
+         QU: 3200,
+         loop: !0,
+         IU: {
+           Root: {
+             timeline: [0, .5, 1].map((UU => ({
+               timeFraction: UU,
+               position: {
+                 MU: "catmull-rom-spline",
+                 point: [0, .5 === UU ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L339` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L157) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L339)

```diff
-   41680: (UU, oU, yU) => {
+   42011: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L341` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L159-L160) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L341)

```diff
-       d: () => qU
+       c: () => aU,
+       f: () => gU
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L343-L394` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L162-L165) · [Before (L343-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L343-L394)

```diff
-     class qU {
-       static _CheckLimit(UU, oU) {
-         let yU = qU._LogLimitOutputs[UU];
-         return yU ? yU.current++ : (yU = {
-           limit: oU,
-           current: 1
-         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
-       }
-       static _GenerateLimitMessage(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const yU = qU._LogLimitOutputs[UU];
-         if (!yU || !qU.MessageLimitReached) return;
-         const RU = this._Levels[oU];
-         yU.current === yU.limit && qU[RU.name](qU.MessageLimitReached.replace(/%LIMIT%/g, "" + yU.limit).replace(/%TYPE%/g, RU.name ?? ""))
-       }
-       static _AddLogEntry(UU) {
- ... (36 more removed lines; see GitHub link above)
+     const tU = new WeakMap;
+ 
+     function aU(UU, uU) {
+       return tU.set(UU, uU), UU
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L396-L408` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/302.js#L167-L171) · [Before (L396-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/302.js#L396-L408)

```diff
-     qU.NoneLogLevel = 0, qU.MessageLogLevel = 1, qU.WarningLogLevel = 2, qU.ErrorLogLevel = 4, qU.AllLogLevel = 7, qU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", qU._LogCache = "", qU._LogLimitOutputs = {}, qU._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], qU.errorsCount = 0, qU.Log = qU._LogEnabled.bind(qU, qU.MessageLogLevel), qU.Warn = qU._LogEnabled.bind(qU, qU.WarningLogLevel), qU.Error = qU._LogEnabled.bind(qU, qU.ErrorLogLevel)
+ 
+     function gU(UU) {
+       var uU;
+       return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : null
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L61` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L4-L61)

```diff
-   41808: (UU, oU, yU) => {
-     var qU = {
-       "./cape_cow_cream.png": 30059,
-       "./cape_cow_normal.png": 30063,
-       "./cape_creator_level1.png": 30069,
-       "./cape_creator_level2.png": 30075,
-       "./cape_creator_level3.png": 30080,
-       "./cape_none.png": 30085,
-       "./cape_pig.png": 30087,
-       "./cape_sheep.png": 30091,
-       "./cape_super.png": 30097,
-       "./cape_super_inverted.png": 30102,
-       "./cape_youtuber.png": 30108
-     };
- 
-     function RU(UU) {
- ... (42 more removed lines; see GitHub link above)
+   56697: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L63-L69` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L6) · [Before (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L63-L69)

```diff
-       c: () => RU
-     })
-   },
-   42159: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       h: () => qU
+       b: () => gU
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L71-L217` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L8-L20) · [Before (L71-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L71-L217)

```diff
-     const qU = 130,
-       RU = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (131 more removed lines; see GitHub link above)
+     var tU = FU(43867),
+       aU = FU(56706);
+     class gU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = FU, this.adU = [], this._maxBlockCapacity = uU || 64, this._selectionContent = new tU.e(1024), this._creationFunc = UU
+       }
+       update(UU, uU, FU) {
+         aU.c._CreateBlocks(UU, uU, FU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       npU(UU) {
+         for (let uU = 0; uU < this.blocks.length; uU++) {
+           this.blocks[uU].addEntry(UU)
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L220-L237` → after: `L23-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L23-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L23-L48) · [Before (L220-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L220-L237)

```diff
-   },
-   42124: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       c: () => ZU,
-       g: () => MU,
-       j: () => VU
-     });
-     var qU = yU(236);
-     const RU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
-       DU = "PetRoot";
-     let VU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       kU = RU;
-     new Map, new Map;
- 
-     function MU(UU) {
- ... (2 more removed lines; see GitHub link above)
+       VY(UU) {
+         for (let uU = 0; uU < this.blocks.length; uU++) {
+           this.blocks[uU].removeEntry(UU)
+         }
+       }
+       select(UU, uU) {
+         this._selectionContent.reset();
+         for (let FU = 0; FU < this.blocks.length; FU++) {
+           this.blocks[FU].select(UU, this._selectionContent, uU)
+         }
+         return uU ? this._selectionContent.concat(this.adU) : this._selectionContent.concatWithNoDuplicate(this.adU), this._selectionContent
+       }
+       intersects(UU, uU, FU) {
+         this._selectionContent.reset();
+         for (let tU = 0; tU < this.blocks.length; tU++) {
+           this.blocks[tU].intersects(UU, uU, this._selectionContent, FU)
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L239-L242` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L50-L54) · [Before (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L239-L242)

```diff
- 
-     function ZU(UU) {
-       var oU;
-       return null !== (oU = (0, qU.e)(kU, UU)) && void 0 !== oU ? oU : null
+     gU.CreationFuncForMeshes = (UU, uU) => {
+       const FU = UU.nD();
+       !UU.isBlocked && FU.boundingBox.intersectsMinMax(uU.YNU, uU.wNU) && uU.entries.push(UU)
+     }, gU.CreationFuncForSubMeshes = (UU, uU) => {
+       UU.nD().boundingBox.intersectsMinMax(uU.YNU, uU.wNU) && uU.entries.push(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L245` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L57) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L245)

```diff
-   42153: (UU, oU, yU) => {
+   56706: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L247-L250` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L59) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L247-L250)

```diff
-       c: () => kU,
-       e: () => ZU,
-       h: () => MU,
-       i: () => TU
+       c: () => gU
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L252-L255` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L61-L62) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L252-L255)

```diff
-     var qU = yU(236),
-       RU = yU(3444),
-       DU = yU(42159);
-     const VU = ["hat", "head"];
+     var tU = FU(40401),
+       aU = FU(44081);
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L257-L293` → after: `L64-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L64-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L64-L87) · [Before (L257-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L257-L293)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.HC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
-       }
-       step(UU) {
-         var oU;
-         const {
-           feet: yU,
-           heading: qU,
-           tuning: RU
-         } = UU, DU = Math.min(Math.max(UU.dt, 0), .1), {
- ... (21 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU, tU, aU, gU) {
+         this.entries = [], this.gdU = new Array, this._capacity = FU, this._depth = tU, this._maxDepth = aU, this._creationFunc = gU, this._minPoint = UU, this._maxPoint = uU, this.gdU.push(UU.clone()), this.gdU.push(uU.clone()), this.gdU.push(UU.clone()), this.gdU[2].x = uU.x, t … [truncated]
+       }
+       get capacity() {
+         return this._capacity
+       }
+       get YNU() {
+         return this._minPoint
+       }
+       get wNU() {
+         return this._maxPoint
+       }
+       addEntry(UU) {
+         if (this.blocks)
+           for (let uU = 0; uU < this.blocks.length; uU++) {
+             this.blocks[uU].addEntry(UU)
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L295-L297` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L89-L90) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L295-L297)

```diff
-         const CU = qU + RU.yawOffset;
-         var wU;
-         return this.started ? VU.yaw += ((wU = CU - VU.yaw) - 2 * Math.PI * Math.round(wU / (2 * Math.PI))) * Math.min(8 * DU, 1) : VU.yaw = CU, this.started = !0, VU.seated = "perched" === nU && this.perchLocked, VU.clip = null === (oU = RU.clips) || void 0 === oU ? void 0 : oU[ … [truncated]
+         const uU = this.entries.indexOf(UU);
+         uU > -1 && this.entries.splice(uU, 1)
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L299-L300` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L92-L96) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L299-L300)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       addEntries(UU) {
+         for (let uU = 0; uU < UU.length; uU++) {
+           const FU = UU[uU];
+           this.addEntry(FU)
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L302-L303` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L98-L107) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L302-L303)

```diff
-       WU(UU) {
-         return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       select(UU, uU, FU) {
+         if (aU.b.IsInFrustum(this.gdU, UU)) {
+           if (this.blocks) {
+             for (let tU = 0; tU < this.blocks.length; tU++) {
+               this.blocks[tU].select(UU, uU, FU)
+             }
+             return
+           }
+           FU ? uU.concat(this.entries) : uU.concatWithNoDuplicate(this.entries)
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L305-L317` → after: `L109-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L109-L144) · [Before (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L305-L317)

```diff
-     }
- 
-     function MU(UU, oU) {
-       return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * oU)
-     }
- 
-     function ZU(UU, oU) {
-       let yU = DU.h;
-       for (const kU of VU) {
-         const VU = UU[kU];
-         if (void 0 === VU) continue;
-         const MU = (0, qU.e)(DU.d[kU], VU);
-         void 0 !== MU && MU > yU && !nU((0, qU.e)(RU.g[kU], VU), oU) && (yU = MU)
+       intersects(UU, uU, FU, tU) {
+         if (aU.b.IntersectsSphere(this._minPoint, this._maxPoint, UU, uU)) {
+           if (this.blocks) {
+             for (let aU = 0; aU < this.blocks.length; aU++) {
+               this.blocks[aU].intersects(UU, uU, FU, tU)
+             }
+             return
+           }
+           tU ? FU.concat(this.entries) : FU.concatWithNoDuplicate(this.entries)
+         }
+       }
+       intersectsRay(UU, uU) {
+         if (UU.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let FU = 0; FU < this.blocks.length; FU++) {
+               this.blocks[FU].intersectsRay(UU, uU)
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L336` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L148) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L336)

```diff
-   42131: (UU, oU, yU) => {
+   56708: (UU, uU, FU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L338` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L150) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L338)

```diff
-       e: () => DU
+       c: () => AU
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L340-L348` → after: `L152-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L152-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L152-L198) · [Before (L340-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L340-L348)

```diff
-     var qU = yU(39972),
-       RU = yU(40778);
- 
-     function DU(UU, oU) {
-       var yU;
-       UU.blendMode = oU.blendMode, UU.minLifeTime = oU.minLifeTime, UU.maxLifeTime = oU.maxLifeTime, UU.minSize = oU.minSize, UU.maxSize = oU.maxSize, UU.minEmitPower = oU.minEmitPower, UU.maxEmitPower = oU.maxEmitPower;
-       const DU = null !== (yU = oU.gravity) && void 0 !== yU ? yU : [0, 0, 0];
-       UU.gravity = new qU.cp(DU[0], DU[1], DU[2]);
-       for (const qU of oU.colorGradients) UU.addColorGradient(qU.timeFraction, (0, RU.h)(qU.minColor), qU.maxColor ? (0, RU.h)(qU.maxColor) : void 0)
+     var tU = FU(43850),
+       aU = FU(40401),
+       gU = FU(44211),
+       pU = FU(56651),
+       nU = FU(43929),
+       NU = FU(40425),
+       dU = FU(56697);
+     class AU {
+       constructor(UU) {
+         this.name = nU.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new pU.A(aU.p.Zero(), new aU.p(1, 1, 1)), (UU = UU || NU.e.LastCreatedScene) && (this.de = UU, this.de.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.de.getActiveSubMeshCandidat … [truncated]
+       }
+       register() {
+         this.de.onMeshRemovedObservable.add((UU => {
+           const uU = this.de.selectionOctree;
+           if (void 0 !== uU && null !== uU) {
+             const FU = uU.adU.indexOf(UU); - 1 !== FU && uU.adU.splice(FU, 1)
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L351` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L224) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L351)

```diff
-   41731: (UU, oU, yU) => {
+   56651: (UU, uU, FU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L353-L354` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L226-L228) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L353-L354)

```diff
-       d: () => eU,
-       h: () => rU,
+       A: () => oU,
+       c: () => zU,
+       g: () => LU,
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L358` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L233-L235) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L358)

```diff
-       p: () => FU
+       r: () => GU,
+       t: () => hU,
+       x: () => PU
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L360-L374` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L237-L243) · [Before (L360-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L360-L374)

```diff
-     var qU = yU(390),
-       RU = yU(41749),
-       DU = yU(4427),
-       VU = yU(4434),
-       kU = yU(41733),
-       MU = yU(41740),
-       ZU = yU(21),
-       nU = yU(116),
-       TU = yU(4594),
-       hU = yU(99),
-       PU = yU(138),
-       pU = yU(38),
-       mU = yU(364),
-       CU = yU(5448),
-       wU = yU(128);
+     var tU = FU(40409),
+       aU = FU(40401),
+       gU = FU(40417),
+       pU = FU(44073),
+       nU = FU(43899),
+       NU = FU(40425),
+       dU = FU(43952);
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L376-L377` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L245) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L376-L377)

```diff
-       no_adapter: "start_no_adapter",
-       device: "device_failed"
+       internalPickerForMesh: void 0
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L379-L435` → after: `L247-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L247-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L247-L430) · [Before (L379-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L379-L435)

```diff
- 
-     function FU(UU) {
-       var oU;
-       const yU = null !== (oU = nU.currentUrl.getSearchParam(UU)) && void 0 !== oU ? oU : pU.k.getItem(UU);
-       return null === yU || void 0 === yU || "" === yU ? null : "0" !== yU && "false" !== yU && !1 !== yU && 0 !== yU
-     }
-     async function eU(UU, oU) {
-       (0, DU.r)(null);
-       const yU = (0, VU.m)((0, VU.i)(oU.useWebGpu, !0));
-       (0, hU.setWebGpuRequested)("lite" === yU.requested && (0, hU.getWebGpuSupported)());
-       const kU = (0, VU.d)(yU.source);
-       null !== kU && console.info(`Renderer: ${yU.requested} from ${kU}`), null !== yU.fallbackReason && console.warn(`Renderer: ${yU.fallbackReason}`);
-       let nU = yU.fallbackReason;
-       if ("webgl2" !== yU.choice) {
-         const kU = await async function(UU, oU, yU, VU) {
-           const kU = await (0, hU.probeWebGpuAdapter)();
- ... (41 more removed lines; see GitHub link above)
+     class oU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tU.d;
+         this.origin = UU, this.direction = uU, this.length = FU, this.epsilon = aU
+       }
+       clone() {
+         return new oU(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const tU = oU._TmpVector3[0].lFU(UU.x - FU, UU.y - FU, UU.z - FU),
+           aU = oU._TmpVector3[1].lFU(uU.x + FU, uU.y + FU, uU.z + FU);
+         let gU, pU, nU, NU, dU = 0,
+           AU = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+ ... (168 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L439-L450` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L434-L437) · [Before (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L439-L450)

```diff
-     function lU() {
-       return Promise.all([yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(338), yU.e(324), yU.e(318), yU.e(319), yU.e(301), yU.e(0)]).then((() => yU(55991)))
-     }
-     async function sU() {
-       return (await lU()).createSceneParticleSystem
-     }
-     async function rU() {
-       Promise.all([yU.e(315), yU.e(654)]).then((() => yU(56073))).then((UU => {
-         UU.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [UU, oU] = await Promise.all([lU(), Promise.all([yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(338), yU.e(324), yU.e(318), yU.e(319), yU.e(301), yU.e(0)]).then((() => yU(56077))), Promise.all([yU.e(315), yU.e(3 … [truncated]
-       return (0, kU.d)(oU.SkyMaterial), UU.default
+     function WU(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const pU = oU.Zero();
+       return KU(UU, uU, FU, tU, pU, aU, gU), pU
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L453-L454` → after: `L440-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L440-L454) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L453-L454)

```diff
-     function aU(UU) {
-       return "lite" === (0, VU.m)((0, VU.i)(UU, !1)).choice && (0, hU.getWebGpuSupported)() && !pU.k.getItem(wU.H)
+     function KU(UU, uU, FU, tU, gU, pU) {
+       let nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         NU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const dU = UU.uL();
+       if (!pU && !(pU = UU.activeCamera) && !(pU = UU.cameraToUseForPointers)) return UU;
+       const AU = pU.viewport,
+         oU = dU.getRenderHeight(),
+         {
+           x: WU,
+           y: KU,
+           width: xU,
+           height: LU
+         } = AU.toGlobal(dU.getRenderWidth(), oU),
+         eU = 1 / dU.getHardwareScalingLevel();
+       return uU = uU * eU - WU, FU = FU * eU - (oU - KU - LU), gU.update(uU, FU, xU, LU, tU || aU.e.IdentityReadOnly, nU ? aU.e.IdentityReadOnly : pU.getViewMatrix(), pU.getProjectionMatrix(), NU), UU
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L457-L460` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L457-L459) · [Before (L457-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L457-L460)

```diff
-     function OU(UU) {
-       aU(UU) || rU().catch((UU => {
-         console.warn("Failed to prefetch noa's Babylon backend.", UU)
-       }))
+     function xU(UU, uU, FU, tU) {
+       const aU = oU.Zero();
+       return LU(UU, uU, FU, aU, tU), aU
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L463-L468` → after: `L462-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L462-L476) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L463-L468)

```diff
-     function JU(UU) {
-       (0, CU.f)((() => {
-         aU(UU) ? (0, DU.h)().load().catch((UU => {
-           console.warn("Failed to prefetch the Lite renderer.", UU)
-         })) : OU(UU)
-       }))
+     function LU(UU, uU, FU, tU, gU) {
+       if (!nU.b) return UU;
+       const pU = UU.uL();
+       if (!gU && !(gU = UU.activeCamera) && !(gU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const NU = gU.viewport,
+         dU = pU.getRenderHeight(),
+         {
+           x: AU,
+           y: oU,
+           width: WU,
+           height: KU
+         } = NU.toGlobal(pU.getRenderWidth(), dU),
+         xU = aU.e.Identity(),
+         LU = 1 / pU.getHardwareScalingLevel();
+       return uU = uU * LU - AU, FU = FU * LU - (dU - oU - KU), tU.update(uU, FU, WU, KU, xU, xU, gU.getProjectionMatrix()), UU
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L480-L482` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L479-L480) · [Before (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L480-L482)

```diff
-     function VU(UU) {
-       var oU;
-       return null !== (oU = UU.parentElement) && void 0 !== oU ? oU : UU
+     function eU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       return bU(UU, FU, tU, uU(tU, FU.enableDistantPicking), aU, gU, pU, nU)
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L485-L489` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L483-L485) · [Before (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L485-L489)

```diff
-     function kU(UU, oU) {
-       if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || RU.d.isHeld()) return null;
-       const yU = (0, DU.l)(),
-         [VU, kU] = oU.size(yU);
-       return (0, DU.n)(VU, kU, yU, qU.e.get("clientEscMenuOptions").pixelScale)
+     function bU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       const NU = uU.intersects(tU, aU, pU, gU, FU, nU);
+       return NU && NU.hit ? !aU && null != UU && NU.distance >= UU.distance ? null : NU : null
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L499-L501` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L488-L489) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L499-L501)

```diff
-     function RU(UU) {
-       let oU = 0;
-       return UU > 5 && (oU = .12 * Math.min(UU - 5, 15), UU > 20 && (oU += .01 * (UU - 20))), 1.4 + oU
+     function qU(UU, uU) {
+       return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? uU.intersectionThreshold : 0
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L522` → after: `L493-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L493-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L493-L502) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L522)

```diff
-       return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+       const uU = UU.getClassName();
+       if ("GreasedLineMesh" === uU) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const FU = UU.rawBoundingInfo;
+       return {
+         rawBoundingInfo: FU,
+         intersectionThreshold: FU ? qU(uU, UU) : 0
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L525-L526` → after: `L505-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L505-L507) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L525-L526)

```diff
-     function ZU(UU, oU) {
-       return null !== UU && void 0 !== UU ? UU : oU
+     function vU(UU, uU, FU, tU, aU) {
+       const gU = UU(FU, uU.enableDistantPicking);
+       return gU.intersectsSphere(tU.KdU, aU) && gU.intersectsBox(tU.boundingBox, aU) ? gU : null
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L529-L530` → after: `L510-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L510-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L510-L550) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L529-L530)

```diff
-     function nU(UU, oU, yU) {
-       return oU && !yU ? Math.max(1, UU / kU) : 1
+     function iU(UU, uU, FU, tU, gU, pU) {
+       let NU = null;
+       const dU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         oU = UU.cameraToUseForPointers || UU.activeCamera,
+         WU = AU.internalPickerForMesh || eU,
+         KU = WU === eU;
+       for (let nU = 0; nU < UU.meshes.length; nU++) {
+         const AU = UU.meshes[nU];
+         if (FU) {
+           if (!FU(AU, -1)) continue
+         } else if (!AU.isEnabled() || !AU.isVisible || !AU.oe) continue;
+         const xU = dU && AU.isWorldMatrixCameraDependent(),
+           LU = AU.computeWorldMatrix(xU, oU);
+         if (AU.hasThinInstances && AU.saU) {
+           const UU = WU(NU, uU, AU, LU, !0, !0, pU);
+           if (UU) {
+ ... (25 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L535-L578` → after: `L554-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L554-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L554-L592) · [Before (L535-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L535-L578)

```diff
-       const DU = UU.YG.zRU(yU),
-         VU = DU.offset;
-       VU[0] = VU[1] = VU[2] = 0;
-       const kU = UU.YG.zRU(oU);
-       if (RU || !kU || !DU.mesh.isEnabled() || !DU.mesh.isVisible) return 1;
-       const MU = UU.YG.iUU(yU).poU,
-         ZU = UU.camera.moU(),
-         nU = UU.camera.aoU(),
-         hU = ZU[0] - MU[0],
-         PU = ZU[1] - MU[1],
-         pU = ZU[2] - MU[2];
-       if (-(nU[0] * hU + nU[1] * PU + nU[2] * pU) <= 0 || Math.hypot(hU, PU, pU) < .1) return 1;
-       const mU = UU.bT.iW().getFrameId();
-       let CU = TU.get(kU);
-       if (CU || (CU = {
-           frame: -1,
- ... (28 more removed lines; see GitHub link above)
+       if (!nU.b) return null;
+       const gU = [],
+         pU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         NU = UU.cameraToUseForPointers || UU.activeCamera,
+         dU = AU.internalPickerForMesh || eU,
+         oU = dU === eU;
+       for (let nU = 0; nU < UU.meshes.length; nU++) {
+         const AU = UU.meshes[nU];
+         if (FU) {
+           if (!FU(AU, -1)) continue
+         } else if (!AU.isEnabled() || !AU.isVisible || !AU.oe) continue;
+         const WU = pU && AU.isWorldMatrixCameraDependent(),
+           KU = AU.computeWorldMatrix(WU, NU);
+         if (AU.hasThinInstances && AU.saU) {
+           if (dU(null, uU, AU, KU, !0, !0, tU)) {
+             const {
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L581-L586` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L595-L598) · [Before (L581-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L581-L586)

```diff
-     function PU(UU, oU) {
-       const {
-         mesh: yU,
-         offset: qU
-       } = UU.YG.zRU(oU), DU = UU.YG.iUU(oU).poU, VU = DU[0] + qU[0], kU = DU[1] + qU[1], MU = DU[2] + qU[2];
-       (0, RU.q)(yU, VU, kU, MU)
+     function GU(UU, uU, FU, tU, gU, pU) {
+       if (!nU.b) return null;
+       const NU = iU(UU, (tU => (UU._tempPickingRay || (UU._tempPickingRay = oU.Zero()), KU(UU, uU, FU, tU, UU._tempPickingRay, pU || null), UU._tempPickingRay)), tU, gU, !0);
+       return NU && (NU.ray = WU(UU, uU, FU, aU.e.Identity(), pU || null)), NU
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L599-L610` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L601-L603) · [Before (L599-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L599-L610)

```diff
-     function MU(UU) {
-       return `\n\t\t\t\t${(0,kU.C)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, kU.F)(UU, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, kU.F)(UU, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, kU.p)(UU, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
+     function PU(UU, uU, FU, tU, gU, pU, nU) {
+       const NU = iU(UU, ((tU, aU) => (UU._tempPickingRay || (UU._tempPickingRay = oU.Zero()), KU(UU, uU, FU, tU, UU._tempPickingRay, pU || null, !1, aU), UU._tempPickingRay)), tU, gU, !1, nU);
+       return NU && (NU.ray = WU(UU, uU, FU, aU.e.Identity(), pU || null)), NU
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L613-L617` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L606-L608) · [Before (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L613-L617)

```diff
-     function ZU(UU, oU) {
-       let yU = (0, kU.Hb)(UU, "skele" + (oU - 1));
-       for (let RU = oU - 2; RU >= 0; RU--) yU = (0, kU.vb)(UU, `boneIdx == ${RU}`, (0, kU.Hb)(UU, `skele${RU}`), yU);
-       const qU = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,kU.F)(UU,"int","boneIdx",(0,kU.Cb)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,kU.F)(UU,"vec3","bone",yU)}\n\t\t\t\t${(0,kU.F)(UU,"vec2","pivot",(0,kU.p)(UU,"vec2","0.0",`${(0,kU.Ob)(UU,"position")}.z`))}\n\t\t\t\t${(0,kU.bb)(UU)?`posit … [truncated]
+     function hU(UU, uU, FU, tU, gU) {
+       const pU = iU(UU, (FU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = aU.e.Identity()), FU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = oU.Zero()), oU.TransformToRef(uU, UU._pickWithRayInverseMatrix … [truncated]
+       return pU && (pU.ray = uU), pU
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L620-L621` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L611-L612) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L620-L621)

```diff
-     function nU(UU) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,kU.p)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     function EU(UU, uU, FU, tU, aU, gU) {
+       return sU(UU, (tU => WU(UU, uU, FU, tU, aU || null)), tU, gU)
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L720-L721` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L615-L616) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L720-L721)

```diff
-     function kU(UU) {
-       VU = UU
+     function yU(UU, uU, FU, tU) {
+       return sU(UU, (FU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = aU.e.Identity()), FU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = oU.Zero()), oU.TransformToRef(uU, UU._pickWithRayInverseMatrix, UU … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L724-L726` → after: `L619-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L619-L627) · [Before (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L724-L726)

```diff
-     function MU(UU) {
-       if (!VU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
-       return new VU("sky", UU)
+     function cU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         tU = arguments.length > 3 ? arguments[3] : void 0,
+         gU = arguments.length > 4 ? arguments[4] : void 0;
+       tU || (tU = UU.getWorldMatrix()), uU.length = FU, gU ? uU.origin.XM(gU) : uU.origin.XM(UU.position);
+       const pU = aU.m.tL[2];
+       pU.set(0, 0, UU._scene.useRightHandedSystem ? -1 : 1);
+       const nU = aU.m.tL[3];
+       return aU.p.TransformNormalToRef(pU, tU, nU), aU.p.NormalizeToRef(nU, uU.direction), uU
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L729-L737` → after: `L630-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L630-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L630-L640) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L729-L737)

```diff
-     function ZU(UU, oU, yU) {
-       if (!(0, qU.d)(UU)) return void UU.material.forceCompilation(UU, oU);
-       const VU = () => {
-         if (UU.FQ()) return void DU.delete(UU);
-         const qU = (0, RU.fb)(UU.material);
-         if (![null === qU || void 0 === qU ? void 0 : qU.diffuseTexture, null === qU || void 0 === qU ? void 0 : qU.opacityTexture, null === qU || void 0 === qU ? void 0 : qU.emissiveTexture, null === qU || void 0 === qU ? void 0 : qU.reflectionTexture].every((UU => !UU || yU.pre … [truncated]
-         DU.delete(UU), oU()
-       };
-       VU()
+     function zU(UU, uU) {
+       uU && (uU.prototype.getForwardRay = function() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
+           uU = arguments.length > 1 ? arguments[1] : void 0,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         return cU(this, new oU(aU.p.Zero(), aU.p.Zero(), UU), UU, uU, FU)
+       }, uU.prototype.getForwardRayToRef = function(UU) {
+         return cU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
+       }), UU && (dU.e._IsPickingAvailable = !0, UU.prototype.createPickingRay = function(UU, uU, FU, tU) {
+         return WU(this, UU, uU, FU, tU, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L740` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L644) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L740)

```diff
-   41855: (UU, oU, yU) => {
+   56645: (UU, uU, FU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L742-L752` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L646) · [Before (L742-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L742-L752)

```diff
-       c: () => IU,
-       d: () => Uo,
-       h: () => dU,
-       j: () => ho,
-       m: () => Mo,
-       n: () => ko,
-       p: () => SU,
-       r: () => iU,
-       u: () => uU,
-       x: () => Do,
-       y: () => Po
+       d: () => gU.A
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L754-L817` → after: `L648-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L648-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L648-L684) · [Before (L754-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L754-L817)

```diff
-     var qU = yU(1440),
-       RU = yU(1510),
-       DU = yU(390),
-       VU = yU(718),
-       kU = yU(2516),
-       MU = yU(1727),
-       ZU = yU(5848),
-       nU = yU(5864),
-       TU = yU(2794),
-       hU = yU(40157),
-       PU = yU(40151),
-       pU = yU(40824),
-       mU = yU(40418),
-       CU = yU(40281),
-       wU = yU(40077),
-       KU = yU(41862),
- ... (48 more removed lines; see GitHub link above)
+     var tU = FU(43850),
+       aU = FU(43972),
+       gU = FU(56651);
+     let pU = !1;
+     pU || (pU = !0, (0, gU.c)(tU.g, aU.d), tU.g.prototype.createPickingRayToRef = function(UU, uU, FU, tU, aU) {
+       let pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, gU.l)(this, UU, uU, FU, tU, aU, pU, nU)
+     }, tU.g.prototype.createPickingRayInCameraSpace = function(UU, uU, FU) {
+       return (0, gU.j)(this, UU, uU, FU)
+     }, tU.g.prototype.createPickingRayInCameraSpaceToRef = function(UU, uU, FU, tU) {
+       return (0, gU.g)(this, UU, uU, FU, tU)
+     }, tU.g.prototype.pickWithBoundingInfo = function(UU, uU, FU, tU, aU) {
+       return (0, gU.r)(this, UU, uU, FU, tU, aU)
+     }, tU.g.prototype.hK = function(UU, uU, FU, tU, aU, pU) {
+       let nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+ ... (21 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L819-L835` → after: `L686-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L686-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L686-L702) · [Before (L819-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L819-L835)

```diff
-         if ("object" === typeof UU && "chatTag" in UU) return [UU];
-         if (XU(UU)) return [UU];
-         if ((0, DU.Gb)(UU)) return [{
-           str: ""
-         }];
-         if ((0, DU.Db)(UU)) {
-           const yU = (0, AU.d)(UU.action);
-           if (yU) {
-             var VU;
-             const qU = UU.style;
-             return [{
-               icon: (0, AU.f)(yU),
-               style: {
-                 fontSize: null !== (VU = null === qU || void 0 === qU ? void 0 : qU.fontSize) && void 0 !== VU ? VU : `${oU}px`,
-                 opacity: null === qU || void 0 === qU ? void 0 : qU.opacity
-               }
- ... (1 more removed lines; see GitHub link above)
+         let uU, FU, NU, dU, AU, oU, WU, KU, xU = nU.e,
+           LU = [],
+           eU = [],
+           bU = [],
+           qU = [],
+           CU = [],
+           vU = [],
+           iU = [],
+           sU = [],
+           GU = [],
+           PU = [],
+           hU = [],
+           EU = [],
+           yU = [];
+         return UU = class extends xU {
+           get shadowFrustumSize() {
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L837-L841` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L704-L705) · [Before (L837-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L837-L841)

```diff
-           const qU = (0, YU.o)(UU.action, QU.e.get("isTouchScreen")),
-             RU = (0, YU.m)(UU.action);
-           null === qU && null === RU && console.warn(`No key binding found for action: ${UU.action}`), UU = {
-             str: null !== qU && void 0 !== qU ? qU : (0, YU.l)(RU),
-             style: UU.style
+           set shadowFrustumSize(UU) {
+             this._shadowFrustumSize = UU, this.forceProjectionMatrixCompute()
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L843-L874` → after: `L707-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L707-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L707-L919) · [Before (L843-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L843-L874)

```diff
-         }
-         let kU;
-         return kU = "string" !== typeof UU && "str" in UU ? UU : {
-             str: UU
-           }, null !== (yU = kU.style) && void 0 !== yU && yU.fontSize ? kU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : kU.style ? kU.style.fontSize = `${oU}px` : kU.style = {
-             fontSize: `${oU}px`
-           },
-           function(UU) {
-             if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
-             const oU = RU.e.get().getCurrentLanguageCode(),
-               yU = (0, qU.q)(UU.str.params, OU.c.shown),
-               DU = (0, qU.y)(oU, UU.str.translationKey, yU);
-             if (DU.every((UU => "string" === typeof UU))) return [UU];
-             return DU.map((oU => "string" === typeof oU ? {
-               str: oU,
-               style: UU.style
- ... (16 more removed lines; see GitHub link above)
+           get shadowOrthoScale() {
+             return this._shadowOrthoScale
+           }
+           set shadowOrthoScale(UU) {
+             this._shadowOrthoScale = UU, this.forceProjectionMatrixCompute()
+           }
+           get orthoLeft() {
+             return this._orthoLeft
+           }
+           set orthoLeft(UU) {
+             this._orthoLeft = UU
+           }
+           get orthoRight() {
+             return this._orthoRight
+           }
+           set orthoRight(UU) {
+ ... (197 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L877-L899` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L922-L925) · [Before (L877-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L877-L899)

```diff
- 
-     function uU(UU) {
-       return UU && void 0 !== UU.str
-     }
- 
-     function XU(UU) {
-       return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
-     }
- 
-     function EU(UU) {
-       return UU && "object" === typeof UU && "mainRGB" in UU
-     }
- 
-     function WU(UU) {
-       var oU, yU;
-       const qU = null !== (oU = uU(UU) ? null === (yU = UU.style) || void 0 === yU ? void 0 : yU.fontSize : void 0) && void 0 !== oU ? oU : `${IU.DEFAULT_FONT_SIZE}px`;
- ... (7 more removed lines; see GitHub link above)
+     class gU {
+       constructor(UU, uU) {
+         this.gradient = UU, this.color = uU
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L901-L903` → after: `L927-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L927-L933) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L901-L903)

```diff
- 
-     function iU(UU) {
-       return EU(UU) ? "" : fU(UU)
+     class pU {
+       constructor(UU, uU, FU) {
+         this.gradient = UU, this.factor1 = uU, this.factor2 = FU
+       }
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L905-L912` → after: `L935-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L935-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L935-L946) · [Before (L905-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L905-L912)

```diff
- 
-     function fU(UU) {
-       if (!uU(UU)) return "";
-       if ("string" === typeof UU.str) return UU.str;
-       if ("translationKey" in UU.str) {
-         const oU = RU.e.get().getCurrentLanguageCode(),
-           yU = (0, qU.q)(UU.str.params, OU.c.shown);
-         return (0, qU.B)(oU, UU.str.translationKey, yU)
+     class nU {
+       static GetCurrentGradient(UU, uU, FU) {
+         if (uU[0].gradient > UU) return void FU(uU[0], uU[0], 1);
+         for (let aU = 0; aU < uU.length - 1; aU++) {
+           const tU = uU[aU],
+             gU = uU[aU + 1];
+           if (UU >= tU.gradient && UU <= gU.gradient) {
+             return void FU(tU, gU, (UU - tU.gradient) / (gU.gradient - tU.gradient))
+           }
+         }
+         const tU = uU.length - 1;
+         FU(uU[tU], uU[tU], 1)
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L916-L926` → after: `L949-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L949-L959) · [Before (L916-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L916-L926)

```diff
- 
-     function Uo(UU, oU) {
-       if ((0, rU.P)(UU) || 0 === UU.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let yU = 0;
-       for (const VU of UU) {
-         const UU = To(VU);
-         yU = Math.max(yU, UU)
+   },
+   42088: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(42042);
+     class pU {
+       constructor() {
+         this.direction1 = new tU.p(0, 1, 0), this.direction2 = new tU.p(0, 1, 0), this.minEmitBox = new tU.p(-.5, -.5, -.5), this.maxEmitBox = new tU.p(.5, .5, .5)
```

#### 51. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L928-L938` → after: `L961-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L961-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L961-L966) · [Before (L928-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L928-L938)

```diff
-       const qU = yU + IU.VERTICAL_PADDING,
-         RU = [];
-       let DU = 0;
-       DU += qo(void 0, UU[0]);
-       for (let VU = 0; VU < UU.length; VU++) {
-         const yU = UU[VU],
-           qU = {
-             x: DU,
-             width: 0
-           };
-         DU += oo(yU, oU), DU += qo(yU, UU[VU + 1]), qU.width = DU - qU.x, RU.push(qU)
+       startDirectionFunction(UU, uU, FU, gU) {
+         const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
+           nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
+           NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
+         if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
+         tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
```

#### 52. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L940-L943` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L968-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L968-L973) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L940-L943)

```diff
-       return {
-         width: DU,
-         height: qU,
-         sizeCache: RU
+       startPositionFunction(UU, uU, FU, gU) {
+         const pU = (0, aU.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+           nU = (0, aU.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
+           NU = (0, aU.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
+         if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
+         tU.p.TransformCoordinatesFromFloatsToRef(pU, nU, NU, UU, uU)
```

#### 53. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L945-L983` → after: `L975-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L975-L977) · [Before (L945-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L945-L983)

```diff
-     }
- 
-     function oo(UU, oU) {
-       if (XU(UU)) return To(UU);
-       if (EU(UU)) return UU.icon === VU.h ? kU.b + IU.HORIZONTAL_PADDING : function(UU) {
-         const oU = cU(UU);
-         if (!oU) return jU;
-         const [yU, qU] = oU.icon;
-         return jU * (yU / qU)
-       }(UU.icon) + IU.HORIZONTAL_PADDING;
-       const yU = WU(UU);
-       return function(UU, oU, yU) {
-         return yU.font = oU, yU.measureText(UU).width
-       }(fU(UU), yU, oU)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       clone() {
+         const UU = new pU;
+         return gU.e.DeepCopy(this, UU), UU
```

#### 54. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L985-L1136` → after: `L979-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L979-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L979-L996) · [Before (L985-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L985-L1136)

```diff
-     }
- 
-     function Mo(UU, oU, yU, qU, RU, MU) {
-       var PU;
-       let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Vo;
-       if (XU(UU)) {
-         const qU = To(UU);
-         return function(UU, oU, yU, qU, RU) {
-           var VU;
-           let kU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Vo;
-           const MU = (0, hU.j)(RU);
-           yU += IU.VERTICAL_PADDING / 2;
-           const PU = kU(),
-             pU = (0, AU.k)(UU.icon),
-             mU = (0, vU.e)(UU.icon);
-           if (mU) {
- ... (136 more removed lines; see GitHub link above)
+       applyToShader(UU) {
+         UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2), UU.setVector3("minEmitBox", this.minEmitBox), UU.setVector3("maxEmitBox", this.maxEmitBox)
+       }
+       buildUniformLayout(UU) {
+         UU.addUniform("direction1", 3), UU.addUniform("direction2", 3), UU.addUniform("minEmitBox", 3), UU.addUniform("maxEmitBox", 3)
+       }
+       getEffectDefines() {
+         return "#define BOXEMITTER"
+       }
+       getClassName() {
+         return "BoxParticleEmitter"
+       }
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU.minEmitBox = this.minEmitBox.opU(), UU.maxEmitBox = this.maxEmitBox.opU(), UU
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1140-L1188` → after: `L999-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L999-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L999-L1052) · [Before (L1140-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1140-L1188)

```diff
- 
-     function ho(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const VU = UU.bT.iW(),
-         kU = (0, eU.e)(UU, `${yU}Tex`, qU, RU, {
-           mipped: PU.h.nearestLinearMipLinear,
-           unmipped: PU.h.nearestLinearMipNearest
-         }),
-         MU = (0, pU.m)(UU.bT, yU, (0, mU.g)({
-           width: 1,
-           height: 1
-         }));
-       MU.metadata = new UU.bT.nC, MU.metadata[CU.B] = !0, MU.billboardMode = wU.c.BILLBOARDMODE_ALL, MU.renderingGroupId = KU.b;
-       const ZU = UU.YG.add([0, 0, 0], 1, 1, MU, [0, 0, 0]);
- ... (33 more removed lines; see GitHub link above)
+   },
+   42036: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => nU,
+       e: () => pU
+     });
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(42042);
+     class pU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = UU, this.height = uU, this.radiusRange = FU, this.directionRandomizer = aU, this._tempVector = tU.p.Zero()
+ ... (38 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1191-L1196` → after: `L1055-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1055-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1055-L1092) · [Before (L1191-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1191-L1196)

```diff
- 
-     function Po(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const RU = (0, KU.n)(oU, yU, qU);
-       return UU.renderingGroupId = RU ? KU.b : KU.g, RU
+     class nU extends pU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tU.p(0, 1, 0),
+           gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tU.p(0, 1, 0);
+         super(UU, uU, FU), this.direction1 = aU, this.direction2 = gU
+       }
+       startDirectionFunction(UU, uU, FU, gU) {
+         const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
+           nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
+           NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
+         gU ? uU.lFU(pU, nU, NU) : tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
+       }
+       clone() {
+ ... (22 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1199` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1095) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1199)

```diff
-   41684: (UU, oU, yU) => {
+   56673: (UU, uU, FU) => {
```

#### 58. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1201-L1204` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1097) · [Before (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1201-L1204)

```diff
-       d: () => ZU,
-       e: () => VU,
-       g: () => MU,
-       i: () => kU
+       c: () => Ou
```

#### 59. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1206-L1221` → after: `L1099-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1099-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1099-L1145) · [Before (L1206-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1206-L1221)

```diff
-     var qU = yU(40157),
-       RU = yU(40134),
-       DU = yU(41689);
- 
-     function VU(UU, oU, yU, RU, DU) {
-       const VU = function(UU) {
-           return !UU.bT.engine.needPOTTextures
-         }(UU),
-         kU = VU ? DU.mipped : DU.unmipped;
-       return (0, qU.k)(UU.bT.iW(), oU, {
-         width: yU,
-         height: RU,
-         mipmaps: VU,
-         samplingMode: kU,
-         hasAlpha: !0
-       })
+     var tU = FU(42080),
+       aU = FU(40427),
+       gU = FU(40401),
+       pU = FU(43903),
+       nU = FU(56678),
+       NU = FU(40425),
+       dU = FU(44049),
+       AU = FU(40516),
+       oU = FU(42088),
+       WU = FU(42042),
+       KU = FU(40429);
+     class xU {
+       constructor() {
+         this.direction1 = new gU.p(0, 1, 0), this.direction2 = new gU.p(0, 1, 0)
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1223-L1225` → after: `L1147-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1147-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1147-L1193) · [Before (L1223-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1223-L1225)

```diff
- 
-     function kU(UU) {
-       (0, qU.U)(UU, !0, !UU.sampler.noMipmap)
+     class LU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = UU, this.radiusRange = uU, this.directionRandomizer = FU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = FU.position.subtract(UU.getTranslation()).normalize(),
+           pU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           nU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           NU = (0, KU.RandomRange)(0, this.directionRandomizer);
+         aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
+       }
+       startPositionFunction(UU, uU, FU, tU) {
+         const aU = this.radius - (0, KU.RandomRange)(0, this.radius * this.radiusRange),
+ ... (31 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1227-L1235` → after: `L1195-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1195-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1195-L1240) · [Before (L1227-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1227-L1235)

```diff
- 
-     function MU(UU) {
-       return {
-         diffuseTexture: UU,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: RU.m.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: RU.b.premultiplied,
-         forceDepthWrite: !0
+     class eU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = UU, this.radiusRange = uU, this.directionRandomizer = FU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = FU.position.subtract(UU.getTranslation()).normalize(),
+           pU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           nU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           NU = (0, KU.RandomRange)(0, this.directionRandomizer);
+         aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
+       }
+       startPositionFunction(UU, uU, FU, tU) {
+         const aU = this.radius - (0, KU.RandomRange)(0, this.radius * this.radiusRange),
+ ... (30 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1238-L1242` → after: `L1243-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1243-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1243-L1278) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1238-L1242)

```diff
- 
-     function ZU(UU, oU) {
-       UU.diffuseTexture.sampler.noMipmap || (0, RU.o)(UU, DU.h, {
-         lodBias: DU.e[oU]
-       })
+     class bU extends eU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new gU.p(0, 1, 0),
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0);
+         super(UU), this.direction1 = uU, this.direction2 = FU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
+           pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
+           nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
+         tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
+       }
+       clone() {
+         const UU = new bU(this.radius, this.direction1, this.direction2);
+         return WU.e.DeepCopy(this, UU), UU
+ ... (20 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1244-L1249` → after: `L1280-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1280-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1280-L1345) · [Before (L1244-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1244-L1249)

```diff
-   },
-   41749: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       return "object" === typeof UU && null !== UU ? Object.assign(UU, {
-         startStep: oU
-       }) : UU
+     var qU = FU(42036);
+     class CU {
+       get radius() {
+         return this._radius
+       }
+       set radius(UU) {
+         this._radius = UU, this._buildHeight()
+       }
+       get angle() {
+         return this._angle
+       }
+       set angle(UU) {
+         this._angle = UU, this._buildHeight()
+       }
+       _buildHeight() {
+         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
+ ... (50 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1251-L1253` → after: `L1347-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1347-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1347-L1383) · [Before (L1251-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1251-L1253)

```diff
- 
-     function RU(UU) {
-       return "object" === typeof UU && null !== UU && "startStep" in UU ? UU.startStep : null
+     class vU extends CU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0),
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0);
+         super(UU, uU), this.direction1 = FU, this.direction2 = tU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
+           pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
+           nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
+         tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
+       }
+       clone() {
+         const UU = new vU(this.radius, this.angle, this.direction1, this.direction2);
+ ... (21 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1255-L1258` → after: `L1385-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1385-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/303.js#L1385-L4594) · [Before (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/303.js#L1255-L1258)

```diff
-     yU.d(oU, {
-       c: () => RU,
-       e: () => qU
-     })
+     class iU {
+       get mesh() {
+         return this._mesh
+       }
+       set mesh(UU) {
+         this._mesh !== UU && (this._mesh = UU, UU ? (this._indices = UU.WpU(), this._positions = UU.getVerticesData(pU.n.PositionKind), this._normals = UU.getVerticesData(pU.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
+       }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = gU.p.Zero(), this._mesh = null, this.direction1 = new gU.p(0, 1, 0), this.direction2 = new gU.p(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = UU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         if (this.useMeshNormalsForDirection && this._normals) return void gU.p.TransformNormalToRef(this._storedNormal, UU, uU);
+         const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
+           pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
+           nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
+ ... (3194 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L4-L6)

```diff
-   42715: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => Ly
+   44864: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU,
+       e: () => AU,
+       g: () => dU
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L47` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L10-L14) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L8-L47)

```diff
-     var qU = yU(224);
-     const RU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var DU = yU(68),
-       VU = yU(3796),
-       kU = yU(1350),
-       MU = yU.n(kU),
-       ZU = yU(21),
-       nU = yU(1744),
-       TU = yU(38),
-       hU = yU(1440),
-       PU = yU(39430),
-       pU = yU(1793),
-       mU = yU(28);
-     var CU = yU(41471),
-       wU = yU(41463);
-     const KU = 2 * Math.PI * 17;
- ... (24 more removed lines; see GitHub link above)
+     var tU, aU = FU(40429),
+       gU = FU(40401);
+     ! function(UU) {
+       UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
+     }(tU || (tU = {}));
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L49-L85` → after: `L16-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L16-L24) · [Before (L49-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L49-L85)

```diff
-       constructor() {
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
-       }
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
-       }
-       unbind() {
-         this.drawnHere = -1, this.drawnCell = null
-       }
-       getBanner() {
-         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
-       }
-       update(UU, oU, yU, qU, RU) {
-         const DU = performance.now(),
-           VU = 100 / UU.santaMarketSize,
-           kU = 4 + .008 * Math.min(1e3, DU - this.lastAt),
- ... (21 more removed lines; see GitHub link above)
+       static Interpolate(UU, uU, FU, tU, aU) {
+         if (0 === UU) return 0;
+         const gU = 1 - 3 * tU + 3 * uU,
+           pU = 3 * tU - 6 * uU,
+           nU = 3 * uU;
+         let NU = UU;
+         for (let dU = 0; dU < 5; dU++) {
+           const uU = NU * NU;
+           NU -= (gU * (uU * NU) + pU * uU + nU * NU - UU) * (1 / (3 * gU * uU + 2 * pU * NU + nU)), NU = Math.min(1, Math.max(0, NU))
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L87-L149` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L26) · [Before (L87-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L87-L149)

```diff
-         var PU, pU;
-         this.here !== this.drawnHere && (null === (PU = this.drawnCell) || void 0 === PU || PU.removeAttribute(sU), this.drawnCell = RU.querySelector(`[data-district="${this.here}"]`), null === (pU = this.drawnCell) || void 0 === pU || pU.setAttribute(sU, ""), this.drawnHere = th … [truncated]
-       }
-       dispose() {
-         this.unbind(), this.reset()
-       }
-       setBanner(UU) {
-         null === UU && null === this.banner || (this.banner = UU, mU.m.MT(lU, UU))
-       }
-     }
-     const aU = {
-         blend: "person-walking",
-         clues: "magnifying-glass",
-         bells: "bells",
-         tree: "tree-christmas",
-         coal: "coins",
- ... (47 more removed lines; see GitHub link above)
+         return 3 * Math.pow(1 - NU, 2) * NU * FU + 3 * (1 - NU) * Math.pow(NU, 2) * aU + Math.pow(NU, 3)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L154-L155` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L31) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L154-L155)

```diff
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = UU, this.minSpanMs = oU, this.element = null, this.animation = null
+         this._radians = UU, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L157-L158` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L33-L34) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L157-L158)

```diff
-       bind(UU, oU, yU) {
-         this.element = UU, this.run(oU, yU)
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L160-L170` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L36-L37) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L160-L170)

```diff
-       run(UU) {
-         var oU;
-         let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (oU = this.animation) || void 0 === oU || oU.cancel(), this.animation = null, !this.element || null === UU) return;
-         const qU = Math.max(1, yU, this.minSpanMs),
-           RU = qU - yU,
-           DU = UU => Math.max(0, Math.min(1, UU / qU));
-         this.animation = this.element.animate([this.at(DU(Math.max(0, UU) + RU)), this.at(DU(RU))], {
-           duration: Math.max(1, UU),
-           fill: "forwards"
-         })
+       radians() {
+         return this._radians
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L172-L208` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L39-L42) · [Before (L172-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L172-L208)

```diff
-     }
- 
-     function AU() {
-       return new QU((UU => ({
-         opacity: .5 + .5 * UU
-       })), 5e3)
-     }
-     class HU {
-       constructor() {
-         this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(UU, oU, yU) {
-         var qU, RU;
-         this.forgetOldRoundTrips(UU);
-         const DU = UU - this.lastPressAt;
-         if (this.lastPressAt = UU, DU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || yU || UU < this.cooldownUntil || null === oU) return 0;
- ... (21 more removed lines; see GitHub link above)
+       static BetweenTwoPoints(UU, uU) {
+         const FU = uU.subtract(UU),
+           tU = Math.atan2(FU.y, FU.x);
+         return new nU(tU)
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L210-L212` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L44-L51) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L210-L212)

```diff
-       expired(UU) {
-         var oU;
-         return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (oU = this.averageRoundTrip) && void 0 !== oU ? oU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !this.faded)
+       static BetweenTwoVectors(UU, uU) {
+         let FU = UU.lengthSquared() * uU.lengthSquared();
+         if (0 === FU) return new nU(Math.PI / 2);
+         FU = Math.sqrt(FU);
+         let tU = UU.dot(uU) / FU;
+         tU = (0, aU.Clamp)(tU, -1, 1);
+         const gU = Math.acos(tU);
+         return new nU(gU)
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L214-L215` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L53-L54) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L214-L215)

```diff
-       stop() {
-         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
+       static FromRadians(UU) {
+         return new nU(UU)
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L217-L238` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L56-L57) · [Before (L217-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L217-L238)

```diff
-       quietMs() {
-         var UU;
-         const oU = this.recentRoundTrips.reduce(((UU, oU) => {
-           let {
-             ms: yU
-           } = oU;
-           return Math.max(UU, yU)
-         }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
-         return Math.max(300, oU > 0 ? 1.5 * oU + 300 : 1e3)
-       }
-       awaitingTimedOut(UU) {
-         return null !== this.timedOutPressAt && UU - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
-       }
-       forgetOldRoundTrips(UU) {
-         for (; this.recentRoundTrips.length > 0 && UU - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
-       }
- ... (6 more removed lines; see GitHub link above)
+       static FromDegrees(UU) {
+         return new nU(UU * Math.PI / 180)
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L261-L464` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L61-L71) · [Before (L261-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L261-L464)

```diff
-       constructor(UU) {
-         this.onWrapStart = UU, this.view = tU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new QU((UU => ({
-           strokeDashoffset: 1 - UU
-         }))), this.targetGlow = AU(), this.circleFade = AU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new HU, this.district = new rU, this.t … [truncated]
-           this.map = UU, this.drawnInCircle = !1, this.district.unbind()
-         }, this.bindArrow = UU => {
-           this.arrow = UU, this.drawnArrow = ""
-         }, this.bindCountdown = UU => {
-           this.countdown.bind(UU, this.hintMsLeft())
-         }, this.bindTargetGlow = UU => {
-           this.targetGlow.bind(UU, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindCircleFade = UU => {
-           this.circleFade.bind(UU, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindRing = UU => {
-           var oU;
-           this.stopRing(), this.ring = UU, this.ringFill = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== oU ? oU : null;
- ... (188 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU) {
+         this.startPoint = UU, this.midPoint = uU, this.endPoint = FU;
+         const tU = Math.pow(uU.x, 2) + Math.pow(uU.y, 2),
+           aU = (Math.pow(UU.x, 2) + Math.pow(UU.y, 2) - tU) / 2,
+           pU = (tU - Math.pow(FU.x, 2) - Math.pow(FU.y, 2)) / 2,
+           NU = (UU.x - uU.x) * (uU.y - FU.y) - (uU.x - FU.x) * (UU.y - uU.y);
+         this.centerPoint = new gU.n((aU * (uU.y - FU.y) - pU * (UU.y - uU.y)) / NU, ((UU.x - uU.x) * pU - (uU.x - FU.x) * aU) / NU), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = nU.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const dU = this.startAngle.degrees();
+         let AU = nU.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           oU = nU.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         AU - dU > 180 && (AU -= 360), AU - dU < -180 && (AU += 360), oU - AU > 180 && (oU -= 360), oU - AU < -180 && (oU += 360), this.orientation = AU - dU < 0 ? 0 : 1, this.angle = nU.FromDegrees(0 === this.orientation ? dU - oU : oU - dU)
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L467-L693` → after: `L74-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L74-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L74-L97) · [Before (L467-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L467-L693)

```diff
- 
-     function LU(UU, oU) {
-       return 0 === UU || oU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? oU : Math.min(UU, oU)
-     }
-     var IU = yU(1548);
-     const BU = "secretSantaControlsShown",
-       jU = (0, DU.memo)((function(UU) {
-         let {
-           controller: oU
-         } = UU;
-         const {
-           isTouchScreen: yU
-         } = (0, ZU.q)(["isTouchScreen"]), qU = (0, nU.y)(), {
-           t: RU
-         } = (0, hU.J)(), VU = (0, pU.l)(bU, oU.getView()).shown, kU = (0, PU.m)(), [mU] = (0, DU.useState)((() => {
-           var UU;
- ... (211 more removed lines; see GitHub link above)
+     class dU {
+       constructor(UU, uU) {
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new gU.n(UU, uU))
+       }
+       addLineTo(UU, uU) {
+         if (this.closed) return this;
+         const FU = new gU.n(UU, uU),
+           tU = this._points[this._points.length - 1];
+         return this._points.push(FU), this._length += FU.subtract(tU).length(), this
+       }
+       addArcTo(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const pU = this._points[this._points.length - 1],
+           nU = new gU.n(UU, uU),
+           dU = new gU.n(FU, tU),
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L695-L802` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L99-L110) · [Before (L695-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L695-L802)

```diff
-       },
-       Co = (0, DU.memo)((function(UU) {
-         var oU, yU, qU;
-         let {
-           controller: RU,
-           market: VU,
-           hint: kU,
-           nextHintAt: ZU,
-           pulse: nU,
-           rush: TU
-         } = UU;
-         const {
-           t: PU
-         } = (0, hU.J)(), pU = (0, Vo.i)("hiddenPlayerNames"), mU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.santaHintState) && void 0 !== oU ? oU : "none", CU = null !== (yU = null === kU || void 0 === kU ? void 0 : kU.santaHintTargetName) && void 0 !== yU ? yU : … [truncated]
-           className: "SecretSantaTargetName",
-           children: (0, ko.h)(CU, pU)
- ... (92 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const gU = (UU, uU, FU, tU) => (1 - UU) * (1 - UU) * uU + 2 * UU * (1 - UU) * FU + UU * UU * tU,
+           pU = this._points[this._points.length - 1];
+         for (let nU = 0; nU <= aU; nU++) {
+           const NU = nU / aU,
+             dU = gU(NU, pU.x, UU, FU),
+             AU = gU(NU, pU.y, uU, tU);
+           this.addLineTo(dU, AU)
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L804-L1003` → after: `L112-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L112-L123) · [Before (L804-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L804-L1003)

```diff
-       }), [kU]);
-       return (0, IU.jsxs)(IU.Fragment, {
-         children: [(0, IU.jsx)("div", {
-           ref: MU,
-           className: "SecretSantaClueCountdown",
-           "aria-hidden": "true",
-           children: ZU && ZU.width > 8 && ZU.height > 8 && (0, IU.jsx)("svg", {
-             viewBox: `0 0 ${ZU.width} ${ZU.height}`,
-             children: (0, IU.jsx)("path", {
-               ref: oU.bindCountdown,
-               d: `M${ZU.width/2} 2H${ZU.width-2}V${ZU.height-2}H2V2Z`,
-               pathLength: 1,
-               strokeWidth: 4,
-               style: {
-                 strokeDasharray: 1,
-                 strokeDashoffset: 1
- ... (184 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(UU, uU, FU, tU, aU, gU) {
+         let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const nU = (UU, uU, FU, tU, aU) => (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * UU * (1 - UU) * (1 - UU) * FU + 3 * UU * UU * (1 - UU) * tU + UU * UU * UU * aU,
+           NU = this._points[this._points.length - 1];
+         for (let dU = 0; dU <= pU; dU++) {
+           const AU = dU / pU,
+             oU = nU(AU, NU.x, UU, FU, aU),
+             WU = nU(AU, NU.y, uU, tU, gU);
+           this.addLineTo(oU, WU)
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1005-L1056` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L125-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L125-L142) · [Before (L1005-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1005-L1056)

```diff
-       }(DU, VU) : null;
-       return (0, IU.jsxs)("div", {
-         ref: qU.bindMap,
-         className: MU()("SecretSantaMinimap", `State-${TU}`, {
-           WithCircle: null !== mU
-         }),
-         children: [(0, IU.jsx)("img", {
-           className: "SecretSantaMinimapTerrain",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
-           alt: "",
-           draggable: !1
-         }), (0, IU.jsx)("div", {
-           className: "SecretSantaMinimapGrid",
-           children: pU.map(((UU, oU) => (0, IU.jsxs)("div", {
-             className: MU()("SecretSantaDistrict", `District-${UU}`, {
-               Target: oU === PU
- ... (36 more removed lines; see GitHub link above)
+         return this
+       }
+       isPointInside(UU) {
+         let uU = !1;
+         const FU = this._points.length;
+         for (let tU = FU - 1, aU = 0; aU < FU; tU = aU++) {
+           let FU = this._points[tU],
+             gU = this._points[aU],
+             pU = gU.x - FU.x,
+             nU = gU.y - FU.y;
+           if (Math.abs(nU) > Number.EPSILON) {
+             if (nU < 0 && (FU = this._points[aU], pU = -pU, gU = this._points[tU], nU = -nU), UU.y < FU.y || UU.y > gU.y) continue;
+             if (UU.y === FU.y && UU.x === FU.x) return !0;
+             {
+               const tU = nU * (UU.x - FU.x) - pU * (UU.y - FU.y);
+               if (0 === tU) return !0;
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1058-L1326` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L144-L146) · [Before (L1058-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1058-L1326)

```diff
-           }, mU.contract), (0, IU.jsx)("span", {
-             className: "SecretSantaCircleBadge",
-             style: {
-               left: `${mU.badgeLeft}%`,
-               top: `${mU.badgeTop}%`
-             },
-             children: (0, IU.jsx)(EU.c, {
-               name: fU
-             })
-           }, `badge-${mU.contract}`)]
-         }), (0, IU.jsx)("div", {
-           className: "SecretSantaMinimapArrowClip",
-           children: (0, IU.jsx)("div", {
-             ref: qU.bindArrow,
-             className: "SecretSantaMinimapArrow",
-             children: (0, IU.jsxs)("svg", {
- ... (253 more removed lines; see GitHub link above)
+           } else {
+             if (UU.y !== FU.y) continue;
+             if (gU.x <= UU.x && UU.x <= FU.x || FU.x <= UU.x && UU.x <= gU.x) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1652-L1680` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L151-L152) · [Before (L1652-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1652-L1680)

```diff
-       wrapStarted() {
-         this.api.playSound(this.localPlayerId, Dy, .5, 1.2)
-       }
-       setBells(UU) {
-         this.bells = UU;
-         const oU = Ty[UU],
-           [yU, qU] = this.rush ? [1.25, 1.2] : [1, 1];
-         this.layers.forEach(((UU, RU) => {
-           var DU;
-           const [VU, kU] = null !== (DU = oU[RU]) && void 0 !== DU ? DU : [0, 1], MU = Math.min(1, VU * yU), ZU = kU * qU;
-           var nU;
-           (0 === MU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = MU, MU > 0 && ZU !== UU.rate) && (UU.rate = ZU, null === (nU = UU.sound) || void 0 === nU || nU.rate(ZU))
-         }))
-       }
-       receiveFx(UU) {
-         let {
- ... (13 more removed lines; see GitHub link above)
+       close() {
+         return this.closed = !0, this
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1682-L1697` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L154-L158) · [Before (L1682-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1682-L1697)

```diff
-       frame(UU) {
-         const {
-           cameraPosition: oU,
-           cameraDirection: yU
-         } = UU;
-         this.camera[0] = oU[0], this.camera[1] = oU[1], this.camera[2] = oU[2], this.look[0] = yU[0], this.look[1] = yU[1], this.look[2] = yU[2];
-         const qU = performance.now(),
-           RU = Math.min(.1, (qU - (this.lastFrameAt || qU)) / 1e3);
-         this.lastFrameAt = qU;
-         for (const VU of this.layers) {
-           if (0 === VU.volume && 0 === VU.target && !VU.sound) continue;
-           VU.target > 0 && !VU.sound && (VU.sound = this.api.playSound(this.localPlayerId, ny, 0, VU.rate, void 0, !0));
-           const UU = (VU.target > VU.volume ? 3 : 1.2) * RU;
-           var DU;
-           if (VU.volume = VU.target > VU.volume ? Math.min(VU.target, VU.volume + UU) : Math.max(VU.target, VU.volume - UU), VU.volume <= 0 && 0 === VU.target) this.silence(VU);
-           else null === (DU = VU.sound) || void 0 === DU || DU.setRelativeVolume(VU.volume)
+       length() {
+         let UU = this._length;
+         if (this.closed) {
+           const uU = this._points[this._points.length - 1];
+           UU += this._points[0].subtract(uU).length()
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1700-L1732` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L162-L166) · [Before (L1700-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1700-L1732)

```diff
-       dispose() {
-         for (const UU of this.timers) window.clearTimeout(UU);
-         this.timers.clear();
-         for (const UU of this.layers) UU.target = 0, this.silence(UU)
-       }
-       silence(UU) {
-         var oU;
-         null === (oU = UU.sound) || void 0 === oU || oU.stop(), UU.sound = null, UU.volume = 0
-       }
-       stopLater(UU) {
-         const oU = UU.sound,
-           yU = window.setTimeout((() => {
-             this.timers.delete(yU), UU.sound === oU && 0 === UU.target && this.silence(UU)
-           }), UU.volume / 1.2 * 1e3 + 150);
-         this.timers.add(yU)
-       }
- ... (17 more removed lines; see GitHub link above)
+       area() {
+         const UU = this._points.length;
+         let uU = 0;
+         for (let FU = UU - 1, tU = 0; tU < UU; FU = tU++) uU += this._points[FU].x * this._points[tU].y - this._points[tU].x * this._points[FU].y;
+         return .5 * uU
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1734-L1737` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L168-L169) · [Before (L1734-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1734-L1737)

```diff
-     }
-     class Cy {
-       constructor(UU) {
-         this.api = UU, this.wait = null
+       getPoints() {
+         return this._points
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1739-L1748` → after: `L171-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L171-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L171-L185) · [Before (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1739-L1748)

```diff
-       HT(UU) {
-         const oU = performance.now();
-         this.wait = {
-           min: UU.santaFlyoverMin,
-           max: UU.santaFlyoverMax,
-           start: UU.santaFlyoverStart,
-           until: oU + UU.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: oU
+       getPointAtLengthPosition(UU) {
+         if (UU < 0 || UU > 1) return gU.n.Zero();
+         const uU = UU * this.length();
+         let FU = 0;
+         for (let tU = 0; tU < this._points.length; tU++) {
+           const UU = (tU + 1) % this._points.length,
+             aU = this._points[tU],
+             pU = this._points[UU].subtract(aU),
+             nU = pU.length() + FU;
+           if (uU >= FU && uU <= nU) {
+             const UU = pU.normalize(),
+               tU = uU - FU;
+             return new gU.n(aU.x + UU.x * tU, aU.y + UU.y * tU)
+           }
+           FU = nU
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1751-L1815` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L189-L190) · [Before (L1751-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1751-L1815)

```diff
-       frame(UU) {
-         const oU = this.wait;
-         if (!oU) return;
-         const yU = performance.now(),
-           qU = yU - oU.lastFrameAt;
-         oU.lastFrameAt = yU, yU > oU.until ? this.wait = null : null !== oU.loadedAt ? (oU.settledFrames = qU <= 60 ? oU.settledFrames + 1 : 0, oU.settledFrames >= 6 && yU - oU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
-       }
-       isLoaded(UU, oU) {
-         let {
-           min: yU,
-           max: RU,
-           start: DU
-         } = UU;
-         if (oU[0] < yU[0] || oU[0] > RU[0] || oU[2] < yU[2] || oU[2] > RU[2]) return !1;
-         const VU = qU.f.rT,
-           kU = UU => UU.map((UU => Math.floor(UU / VU))),
- ... (49 more removed lines; see GitHub link above)
+       static StartingAt(UU, uU) {
+         return new dU(UU, uU)
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1836-L1859` → after: `L194-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L194-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L194-L216) · [Before (L1836-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1836-L1859)

```diff
-       constructor(UU) {
-         this.api = UU, this.tier = (0, qy.isMobile)() ? Yy : Gy, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
-       }
-       onAfterRender(UU) {
-         const oU = performance.now(),
-           yU = 0 === this.lastMs ? 0 : Math.min(oU - this.lastMs, 250) / 1e3;
-         if (this.lastMs = oU, !this.api.particlesEnabled()) return void this.dispose();
-         const qU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > 20;
-         if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], qU && this.dispose(), (qU || oU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = oU + 250, this.roofed = this.hasRoof(UU)), this.roofed) return void(this.budget = 0);
-         const RU = this.at;
-         let DU;
-         RU[0] = UU[0], RU[1] = UU[1] + 7, RU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * yU, this.tier.perS / 4), DU = Math.floor(this.budget), this.budget -= DU) : (this.system = this.api.createParticles(this.opts(), {
-           pos: RU,
-           half: ly
-         }), DU = Math.floor(this.tier.capacity / 2)), DU > 0 && (this.system.moveTo(RU, ly), this.system.emit(DU))
-       }
- ... (8 more removed lines; see GitHub link above)
+       static CreateQuadraticBezier(UU, uU, FU, tU) {
+         tU = tU > 2 ? tU : 3;
+         const aU = [],
+           pU = (UU, uU, FU, tU) => (1 - UU) * (1 - UU) * uU + 2 * UU * (1 - UU) * FU + UU * UU * tU;
+         for (let nU = 0; nU <= tU; nU++) aU.push(new gU.p(pU(nU / tU, UU.x, uU.x, FU.x), pU(nU / tU, UU.y, uU.y, FU.y), pU(nU / tU, UU.z, uU.z, FU.z)));
+         return new AU(aU)
+       }
+       static CreateCubicBezier(UU, uU, FU, tU, aU) {
+         aU = aU > 3 ? aU : 4;
+         const pU = [],
+           nU = (UU, uU, FU, tU, aU) => (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * UU * (1 - UU) * (1 - UU) * FU + 3 * UU * UU * (1 - UU) * tU + UU * UU * UU * aU;
+         for (let NU = 0; NU <= aU; NU++) pU.push(new gU.p(nU(NU / aU, UU.x, uU.x, FU.x, tU.x), nU(NU / aU, UU.y, uU.y, FU.y, tU.y), nU(NU / aU, UU.z, uU.z, FU.z, tU.z)));
+         return new AU(pU)
+       }
+       static CreateHermiteSpline(UU, uU, FU, tU, aU) {
+         const pU = [],
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1861-L1980` → after: `L218-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L218-L233) · [Before (L1861-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1861-L1980)

```diff
-         for (let kU = Math.floor(yU) + 1; kU <= Math.floor(yU) + 16; kU++)
-           if (VU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(RU, kU, DU)) ? VU + 1 : 0, VU >= 4) return !0;
-         return !1
-       }
-       opts() {
-         const [UU, oU, yU] = Jy;
-         return {
-           texture: Oy,
-           capacity: this.tier.capacity,
-           minLifeTime: sy[0] / ey.b,
-           maxLifeTime: sy[1] / ey.b,
-           minEmitPower: 1.1 * ey.b * .8,
-           maxEmitPower: 1.1 * ey.b * 1.2,
-           minSize: ay[0],
-           maxSize: ay[1],
-           emitRate: 0,
- ... (104 more removed lines; see GitHub link above)
+         if (FU) {
+           const FU = UU.length;
+           for (let nU = 0; nU < FU; nU++) {
+             pU = 0;
+             for (let NU = 0; NU < uU; NU++) tU.push(gU.p.CatmullRom(UU[nU % FU], UU[(nU + 1) % FU], UU[(nU + 2) % FU], UU[(nU + 3) % FU], pU)), pU += aU
+           }
+           tU.push(tU[0])
+         } else {
+           const FU = [];
+           FU.push(UU[0].clone()), FU.push(...UU), FU.push(UU[UU.length - 1].clone());
+           let nU = 0;
+           for (; nU < FU.length - 3; nU++) {
+             pU = 0;
+             for (let UU = 0; UU < uU; UU++) tU.push(gU.p.CatmullRom(FU[nU], FU[nU + 1], FU[nU + 2], FU[nU + 3], pU)), pU += aU
+           }
+           nU--, tU.push(gU.p.CatmullRom(FU[nU], FU[nU + 1], FU[nU + 2], FU[nU + 3], pU))
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1982-L1984` → after: `L235-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L235-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L235-L269) · [Before (L1982-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1982-L1984)

```diff
-         if ("intro" === this.stage) {
-           if (this.drawClosable(this.closable(oU)), this.snowCleared ||= yU <= 0, !(oU >= this.introUntil || this.snowCleared && yU > 0)) return void this.draw(qU);
-           this.fadeOut(oU, this.drawn)
+         return new AU(tU)
+       }
+       static ArcThru3Points(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const nU = [],
+           NU = uU.subtract(UU),
+           dU = FU.subtract(uU),
+           oU = UU.subtract(FU),
+           WU = gU.p.Cross(NU, dU),
+           KU = WU.length();
+         if (KU < Math.pow(10, -8)) return new AU(nU);
+         const xU = NU.lengthSquared(),
+           LU = dU.lengthSquared(),
+           eU = oU.lengthSquared(),
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1986-L2000` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L271) · [Before (L1986-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L1986-L2000)

```diff
-         const RU = this.outFrom * (1 - (oU - this.stageAt) / 200);
-         RU <= 0 && this.setStage("off", oU), this.draw(Math.max(0, RU))
-       }
-       closable(UU) {
-         return "intro" === this.stage && UU - this.stageAt >= 1e3
-       }
-       setStage(UU, oU) {
-         this.stage = UU, this.stageAt = oU, this.drawClosable(!1)
-       }
-       startIntro(UU, oU) {
-         const yU = this.introCount();
-         TU.k.setItem(xy, yU + 1), this.introUntil = UU + (yU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * oU
-       }
-       fadeOut(UU, oU) {
-         this.outFrom = Math.max(0, oU), this.setStage("out", UU)
+         return new AU(nU)
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2002-L2004` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L273-L274) · [Before (L2002-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2002-L2004)

```diff
-       introCount() {
-         var UU;
-         return null !== (UU = TU.k.getItem(xy)) && void 0 !== UU ? UU : 0
+       constructor(UU) {
+         this._length = 0, this._points = UU, this._length = this._computeLength(UU)
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2006-L2012` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L276-L277) · [Before (L2006-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2006-L2012)

```diff
-       snowAlpha(UU) {
-         var oU, yU, qU, RU;
-         (null === (oU = this.fade) || void 0 === oU || !oU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${Ay.b}]`));
-         const DU = null === (yU = this.fade) || void 0 === yU ? void 0 : yU.style;
-         if (!DU || "none" === DU.display) return 0;
-         const VU = null !== (qU = null === (RU = DU.backgroundColor.match(/\d+/g)) || void 0 === RU ? void 0 : RU.slice(0, 3).map(Number)) && void 0 !== qU ? qU : [];
-         return 3 === VU.length && VU.every((UU => UU >= 200)) && Number(DU.opacity) || 0
+       getPoints() {
+         return this._points
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2014-L2016` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L279-L280) · [Before (L2014-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2014-L2016)

```diff
-       draw(UU) {
-         const oU = Math.round(100 * UU) / 100;
-         this.element && oU !== this.drawn && (this.drawn = oU, this.element.style.opacity = String(oU), this.element.style.display = oU > 0 ? "flex" : "none")
+       length() {
+         return this._length
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2018-L2019` → after: `L282-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L282-L287) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2018-L2019)

```diff
-       drawClosable(UU) {
-         this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
+       continue (UU) {
+         const uU = this._points[this._points.length - 1],
+           FU = this._points.slice(),
+           tU = UU.getPoints();
+         for (let aU = 1; aU < tU.length; aU++) FU.push(tU[aU].subtract(tU[0]).add(uU));
+         return new AU(FU)
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2021-L2197` → after: `L289-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L289-L292) · [Before (L2021-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2021-L2197)

```diff
-     }
-     const zy = (0, DU.memo)((function(UU) {
-         let {
-           controller: oU
-         } = UU;
-         const {
-           t: yU
-         } = (0, hU.J)(), {
-           isTouchScreen: qU
-         } = (0, ZU.q)(["isTouchScreen"]), RU = (0, nU.y)();
-         return (0, DU.useEffect)((() => {
-           const UU = () => {
-             oU.close()
-           };
-           return window.addEventListener("pointerdown", UU, !0), () => {
-             window.removeEventListener("pointerdown", UU, !0)
- ... (161 more removed lines; see GitHub link above)
+       _computeLength(UU) {
+         let uU = 0;
+         for (let FU = 1; FU < UU.length; FU++) uU += UU[FU].subtract(UU[FU - 1]).length();
+         return uU
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2201` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L296) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2201)

```diff
-   42149: (UU, oU, yU) => {
+   42042: (UU, uU, FU) => {
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2206-L2209` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L300-L303) · [Before (L2206-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2206-L2209)

```diff
-     const qU = 1 / .6,
-       RU = {
-         kind: "smokePuff"
-       };
+     var tU = FU(42047);
+     const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(uU) : null;
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2211-L2243` → after: `L305-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L305-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L305-L333) · [Before (L2211-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2211-L2243)

```diff
-       constructor(UU, oU, yU) {
-         this.style = UU, this.capacity = oU, this.half = yU, this.particles = null, this.lastFrame = -1
-       }
-       emit(UU, oU, yU) {
-         let DU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         return yU !== this.lastFrame && (this.lastFrame = yU, this.particles || (this.particles = UU.createParticles(function(UU, oU) {
-           const [
-             [yU, DU, VU],
-             [kU, MU, ZU]
-           ] = UU.colours;
-           return {
-             texture: UU.soft ? RU : "square_particle",
-             capacity: oU,
-             minLifeTime: UU.life[0] / qU,
-             maxLifeTime: UU.life[1] / qU,
-             minEmitPower: UU.power[0] * qU,
- ... (17 more removed lines; see GitHub link above)
+       static DeepCopy(UU, uU, FU, gU) {
+         let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const nU = function(UU) {
+           const uU = [];
+           do {
+             const FU = Object.getOwnPropertyNames(UU);
+             for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return uU
+         }(UU);
+         for (const dU of nU) {
+           if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
+           if (dU.endsWith("Observable")) continue;
+           if (FU && -1 !== FU.indexOf(dU)) continue;
+           const nU = UU[dU],
+             AU = typeof nU;
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2245-L2252` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L335) · [Before (L2245-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2245-L2252)

```diff
-         }(this.style, this.capacity), {
-           pos: oU,
-           half: this.half
-         })), this.particles.moveTo(oU, this.half), this.particles.emit(DU), !0)
-       }
-       dispose() {
-         var UU;
-         null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2256` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L339) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2256)

```diff
-   41875: (UU, oU, yU) => {
+   42047: (UU, uU, FU) => {
```

#### 38. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2260-L2264` → after: `L343-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L343-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/304.js#L343-L394) · [Before (L2260-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/304.js#L2260-L2264)

```diff
-     const qU = 1400,
-       RU = .45;
- 
-     function DU(UU) {
-       return UU < qU ? Math.pow(qU / UU, RU) : 1
+     class tU {
+       static _CheckLimit(UU, uU) {
+         let FU = tU._LogLimitOutputs[UU];
+         return FU ? FU.current++ : (FU = {
+           limit: uU,
+           current: 1
+         }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const FU = tU._LogLimitOutputs[UU];
+         if (!FU || !tU.MessageLimitReached) return;
+         const aU = this._Levels[uU];
+         FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L10` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L4-L17) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L4-L10)

```diff
-   44254: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       d: () => VU
-     });
-     var qU = yU(2351);
-     let RU = !1;
+   42179: (UU, uU, FU) => {
+     var tU = {
+       "./cape_cow_cream.png": 30166,
+       "./cape_cow_normal.png": 30174,
+       "./cape_creator_level1.png": 30177,
+       "./cape_creator_level2.png": 30184,
+       "./cape_creator_level3.png": 30193,
+       "./cape_none.png": 30202,
+       "./cape_pig.png": 30211,
+       "./cape_sheep.png": 30220,
+       "./cape_super.png": 30229,
+       "./cape_super_inverted.png": 30238,
+       "./cape_youtuber.png": 30247
+     };
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L13` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L19-L21) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L12-L13)

```diff
-     function DU() {
-       RU = !0
+     function aU(UU) {
+       var uU = gU(UU);
+       return FU(uU)
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L17` → after: `L24-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L24-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L24-L37) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L16-L17)

```diff
-     function VU() {
-       RU && (RU = !1, (0, qU.e)())
+     function gU(UU) {
+       if (!FU.o(tU, UU)) {
+         var uU = new Error("Cannot find module '" + UU + "'");
+         throw uU.code = "MODULE_NOT_FOUND", uU
+       }
+       return tU[UU]
+     }
+     aU.keys = function() {
+       return Object.keys(tU)
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 42179
+   },
+   42538: (UU, uU, FU) => {
+     function tU(UU) {
+       return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L20` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L66) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L20)

```diff
-   44093: (UU, oU, yU) => {
+   42536: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L33-L39` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L226) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L33-L39)

```diff
-       l: () => YU,
-       n: () => JU,
-       o: () => tU,
-       q: () => HU,
-       u: () => NU,
-       v: () => xU,
-       z: () => WU
+       k: () => pU
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L41-L78` → after: `L228-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L228-L233) · [Before (L41-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L41-L78)

```diff
-     var qU = yU(1744),
-       RU = yU(28),
-       DU = yU(1560),
-       VU = yU(3725),
-       kU = yU(6316),
-       MU = yU(6282),
-       ZU = yU(5311);
-     let nU, TU = !1,
-       hU = !1,
-       PU = !1,
-       pU = !1;
-     const mU = 1300,
-       CU = 3e3;
-     let wU = 0,
-       KU = !1,
-       FU = !1,
- ... (22 more removed lines; see GitHub link above)
+     var tU = FU(229);
+     const aU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       gU = "PetRoot";
+     let pU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       nU = aU;
+     new Map, new Map;
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L81-L86` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L236-L237) · [Before (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L81-L86)

```diff
-       let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (UU !== rU) {
-         rU = UU;
-         for (const UU of [...OU]) UU(rU);
-         oU && jU()
-       }
+       var uU;
+       return null !== (uU = (0, tU.b)(pU, UU)) && void 0 !== uU ? uU : null
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L90-L92` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L241-L242) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L90-L92)

```diff
-       return OU.add(UU), () => {
-         OU.delete(UU)
-       }
+       var uU;
+       return null !== (uU = (0, tU.b)(nU, UU)) && void 0 !== uU ? uU : null
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L94-L96` → after: `L244-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L244-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L244-L304) · [Before (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L94-L96)

```diff
- 
-     function bU() {
-       (0, kU.k)(VU.x.Menu, (0, DU.v)() ? 0 : VU.x.Menu)
+   },
+   42531: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       f: () => dU,
+       g: () => NU,
+       i: () => oU
+     });
+     var tU = FU(229),
+       aU = FU(3516),
+       gU = FU(42536);
+     const pU = ["hat", "head"];
+     class nU {
+       constructor() {
+         this.pose = {
+           pos: [0, 0, 0],
+ ... (45 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L99-L100` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L307-L308) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L99-L100)

```diff
-     function xU() {
-       FU = !1, eU = 0, bU(), jU()
+     function NU(UU, uU) {
+       return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * uU)
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L103-L105` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L311-L317) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L103-L105)

```diff
-     function NU(UU) {
-       return aU.add(UU), () => {
-         aU.delete(UU)
+     function dU(UU, uU) {
+       let FU = gU.g;
+       for (const nU of pU) {
+         const pU = UU[nU];
+         if (void 0 === pU) continue;
+         const NU = (0, tU.b)(gU.d[nU], pU);
+         void 0 !== NU && NU > FU && !AU((0, tU.b)(aU.g[nU], pU), uU) && (FU = NU)
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L109-L110` → after: `L322-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L322-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L322-L328) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L109-L110)

```diff
-     function zU(UU) {
-       hU = !1, UU !== TU && (TU = UU, pU = !1, clearTimeout(nU), PU = !TU && sU, TU ? (KU = !1, FU = !1, eU = 0) : QU() && !sU && (FU = !0), sU = !1, TU && !QU() && EU(), cU(), PU && jU())
+     function AU(UU, uU) {
+       var FU;
+       const tU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== FU ? FU : [];
+       return tU.length > 0 && tU.every((UU => {
+         var FU, tU;
+         return null !== (FU = null === (tU = UU.hideOnArmourPartsEquip) || void 0 === tU ? void 0 : tU.some(uU)) && void 0 !== FU && FU
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L113-L114` → after: `L331-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L331-L333) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L113-L114)

```diff
-     function vU(UU) {
-       UU !== KU && (KU = UU, UU || jU())
+     function oU(UU, uU, FU, tU, aU) {
+       const [gU, pU, nU] = FU;
+       UU[0] = uU[0] + gU * aU + nU * tU, UU[1] = uU[1] + pU, UU[2] = uU[2] - gU * tU + nU * aU
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L117-L118` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L344-L346) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L117-L118)

```diff
-     function tU() {
-       hU = !1, pU || !0 !== (0, ZU.g)() || (pU = !0, clearTimeout(nU), nU = setTimeout(LU, mU))
+     function pU(UU, uU, FU, tU, pU, nU) {
+       const NU = tU ? UU.cameraRotationOffset : aU().ZERO;
+       aU().set(gU, pU[0], pU[1], 0), aU().ce(gU, gU, aU().ZERO, UU.Go + UU.je[2] + NU[2]), aU().he(gU, gU, aU().ZERO, FU + UU.je[0] + NU[0]), aU().ye(gU, gU, aU().ZERO, uU + UU.je[1] + NU[1]), aU().add(nU, nU, gU)
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L121-L122` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L356-L361) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L121-L122)

```diff
-     function gU() {
-       return (!hU || performance.now() - wU > CU) && (hU = (0, MU.I)().lockPointer(), wU = performance.now()), hU
+     function gU(UU, uU) {
+       var FU;
+       UU.blendMode = uU.blendMode, UU.minLifeTime = uU.minLifeTime, UU.maxLifeTime = uU.maxLifeTime, UU.minSize = uU.minSize, UU.maxSize = uU.maxSize, UU.minEmitPower = uU.minEmitPower, UU.maxEmitPower = uU.maxEmitPower;
+       const gU = null !== (FU = uU.gravity) && void 0 !== FU ? FU : [0, 0, 0];
+       UU.gravity = new tU.tL(gU[0], gU[1], gU[2]);
+       for (const tU of uU.colorGradients) UU.addColorGradient(tU.timeFraction, (0, aU.j)(tU.minColor), tU.maxColor ? (0, aU.j)(tU.maxColor) : void 0)
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L125-L126` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L393-L396) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L125-L126)

```diff
-     function LU() {
-       IU() && BU() && gU()
+     function CU(UU) {
+       var uU;
+       const FU = null !== (uU = AU.currentUrl.getSearchParam(UU)) && void 0 !== uU ? uU : xU.g.getItem(UU);
+       return null === FU || void 0 === FU || "" === FU ? null : "0" !== FU && "false" !== FU && !1 !== FU && 0 !== FU
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L128-L130` → after: `L398-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L398-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L398-L449) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L128-L130)

```diff
- 
-     function IU() {
-       return QU() && !TU && !KU && !(0, qU.n)()
+     async function vU(UU, uU) {
+       (0, gU.z)(null);
+       const FU = (0, pU.n)((0, pU.m)(uU.useWebGpu, !0));
+       (0, WU.setWebGpuRequested)("lite" === FU.requested && (0, WU.getWebGpuSupported)());
+       const nU = (0, pU.e)(FU.source);
+       null !== nU && console.info(`Renderer: ${FU.requested} from ${nU}`), null !== FU.fallbackReason && console.warn(`Renderer: ${FU.fallbackReason}`);
+       let AU = FU.fallbackReason;
+       if ("webgl2" !== FU.choice) {
+         const nU = await async function(UU, uU, FU, pU) {
+           const nU = await (0, WU.probeWebGpuAdapter)();
+           if ("usable" !== nU) return (0, WU.setWebGpuFallbackReason)(nU), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (FU && !0 !== xU.g.getItem(tU.sc)) {
+             if (!0 === xU.g.getItem(bU.L)) return (0, WU.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), bU.e;
+             if (!uU.packForcesWebGpu && !0 === xU.g.getItem(bU.G)) return (0, WU.setWebGpuFallbackReason)(bU.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), bU.d;
+             if (await (0, LU.n)(), (0, LU.g)()) return (0, WU.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), LU.c
+           }
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L134` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L453) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L134)

```diff
-       return PU && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, ZU.e)()
+       return Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(56642)))
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L136-L138` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L455-L456) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L136-L138)

```diff
- 
-     function jU() {
-       QU() ? IU() && !FU && BU() && gU() : TU && !sU && EU()
+     async function sU() {
+       return (await iU()).createSceneParticleSystem
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L140-L142` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L458-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L458-L463) · [Before (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L140-L142)

```diff
- 
-     function SU() {
-       FU ? (0, ZU.f)() ? XU() : eU = lU : jU()
+     async function GU() {
+       Promise.all([FU.e(316), FU.e(657)]).then((() => FU(56716))).then((UU => {
+         UU.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [UU, uU] = await Promise.all([iU(), Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(56730))), Promise.all([FU.e(316), FU.e(3 … [truncated]
+       return (0, nU.e)(uU.SkyMaterial), UU.default
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L145-L146` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L466-L467) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L145-L146)

```diff
-     function dU() {
-       eU > 0 && 0 === --eU && XU()
+     function PU(UU) {
+       return "lite" === (0, pU.n)((0, pU.m)(UU, !1)).choice && (0, WU.getWebGpuSupported)() && !xU.g.getItem(bU.u)
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L149-L150` → after: `L470-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L470-L473) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L149-L150)

```diff
-     function uU() {
-       eU = 0
+     function hU(UU) {
+       PU(UU) || GU().catch((UU => {
+         console.warn("Failed to prefetch noa's Babylon backend.", UU)
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L153-L154` → after: `L476-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L476-L481) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L153-L154)

```diff
-     function XU() {
-       IU() && !0 === (0, ZU.g)() && gU()
+     function EU(UU) {
+       (0, eU.g)((() => {
+         PU(UU) ? (0, gU.m)().load().catch((UU => {
+           console.warn("Failed to prefetch the Lite renderer.", UU)
+         })) : hU(UU)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L157-L158` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L493-L495) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L157-L158)

```diff
-     function EU() {
-       sU = !0, (0, MU.I)().unlockPointer()
+     function pU(UU) {
+       var uU;
+       return null !== (uU = UU.parentElement) && void 0 !== uU ? uU : UU
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L161-L164` → after: `L498-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L498-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L498-L502) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L161-L164)

```diff
-     function WU() {
-       hU = !1, PU = !1, pU = !1, clearTimeout(nU), KU = !1, FU = !1, eU = 0, sU = !1;
-       const UU = TU;
-       TU = !1, UU && cU()
+     function nU(UU, uU) {
+       if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || aU.d.isHeld()) return null;
+       const FU = (0, gU.r)(),
+         [pU, nU] = uU.size(FU);
+       return (0, gU.v)(pU, nU, FU, tU.d.get("clientEscMenuOptions").pixelScale)
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L167-L169` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L512-L514) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L167-L169)

```diff
-     function cU() {
-       for (const UU of [...aU]) UU(TU);
-       RU.m.MT("pointerLockUpdate", TU)
+     function aU(UU) {
+       let uU = 0;
+       return UU > 5 && (uU = .12 * Math.min(UU - 5, 15), UU > 20 && (uU += .01 * (UU - 20))), 1.4 + uU
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L172` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L517) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L172)

```diff
-   44071: (UU, oU, yU) => {
+   42243: (UU, uU, FU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L174-L177` → after: `L519-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L519-L523) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L174-L177)

```diff
-       d: () => hU,
-       e: () => kU,
-       i: () => TU,
-       m: () => ZU,
+       c: () => nU,
+       f: () => NU,
+       h: () => pU,
+       l: () => eU,
+       o: () => xU,
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L179` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L525-L526) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L179)

```diff
-       u: () => nU,
+       r: () => oU,
+       v: () => AU,
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L182-L184` → after: `L529-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L529-L534) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L182-L184)

```diff
-     let qU = null,
-       RU = null,
-       DU = null;
+     var tU = FU(40392),
+       aU = FU(40684),
+       gU = FU(42249);
+     const pU = 0,
+       nU = 1,
+       NU = 18;
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L187` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L537) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L187)

```diff
-       qU = UU
+       return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L190-L195` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L540-L541) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L190-L195)

```diff
-     function kU() {
-       return qU
-     }
- 
-     function MU(UU) {
-       RU = UU
+     function AU(UU, uU) {
+       return null !== UU && void 0 !== UU ? UU : uU
```

#### 33. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L198-L199` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L544-L545) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L198-L199)

```diff
-     function ZU() {
-       return RU
+     function oU(UU, uU, FU) {
+       return uU && !FU ? Math.max(1, UU / NU) : 1
```

#### 34. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L203` → after: `L551-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L551-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L551-L557) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L203)

```diff
-       DU = UU
+       const uU = UU.camera,
+         FU = Math.min(uU.PUU, uU.jUU),
+         tU = 0 !== FU ? uU.MUU() : UU.Gy.sUU(uU.vUU).XUU,
+         aU = FU * UU.bloxd.fUU(UU.pY),
+         pU = uU.VUU();
+       for (let gU = 0; gU < 3; gU++) KU[gU] = tU[gU] - pU[gU] * aU;
+       return (0, gU.e)(uU, uU.heading, uU.pitch, 0 !== FU, UU.Io.puU().nuU, KU), KU
```

#### 35. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L206-L207` → after: `L560-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L560-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L560-L604) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L206-L207)

```diff
-     function TU() {
-       return DU
+     function LU(UU, uU, FU, aU) {
+       const gU = UU.Gy.daU(FU),
+         pU = gU.offset;
+       pU[0] = pU[1] = pU[2] = 0;
+       const nU = UU.Gy.daU(uU);
+       if (aU || !nU || !gU.mesh.isEnabled() || !gU.mesh.isVisible) return 1;
+       const NU = UU.Gy.sUU(FU).XUU,
+         dU = xU(UU),
+         AU = UU.camera.VUU(),
+         oU = dU[0] - NU[0],
+         KU = dU[1] - NU[1],
+         LU = dU[2] - NU[2];
+       if (-(AU[0] * oU + AU[1] * KU + AU[2] * LU) <= 0 || Math.hypot(oU, KU, LU) < .1) return 1;
+       const eU = UU.Io.vY().getFrameId();
+       let bU = WU.get(nU);
+       if (bU || (bU = {
+ ... (29 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L210-L212` → after: `L607-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L607-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L607-L612) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L210-L212)

```diff
-     function hU() {
-       var UU, oU;
-       return !0 === (null === (UU = RU) || void 0 === UU || null === (oU = UU.currentViewer) || void 0 === oU ? void 0 : oU.inPlayback)
+     function eU(UU, uU) {
+       const {
+         mesh: FU,
+         offset: tU
+       } = UU.Gy.daU(uU), gU = UU.Gy.sUU(uU).XUU, pU = gU[0] + tU[0], nU = gU[1] + tU[1], NU = gU[2] + tU[2];
+       (0, aU.q)(FU, pU, nU, NU)
```

#### 37. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L215` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L615) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L215)

```diff
-   44251: (UU, oU, yU) => {
+   42171: (UU, uU, FU) => {
```

#### 38. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L217-L219` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L617) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L217-L219)

```diff
-       e: () => VU,
-       i: () => DU,
-       l: () => kU
+       e: () => WU
```

#### 39. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L221-L222` → after: `L619-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L619-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L619-L623) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L221-L222)

```diff
-     var qU = yU(43959),
-       RU = yU(38958);
+     var tU = FU(40523),
+       aU = FU(40642),
+       gU = FU(40632),
+       pU = FU(40546),
+       nU = FU(40530);
```

#### 40. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L225-L254` → after: `L626-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L626-L636) · [Before (L225-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L225-L254)

```diff
-       if (UU.queries.drawCensus() < qU.ub.BYTES) return null;
-       const oU = UU.memoryData(UU.scratch(), qU.ub.BYTES, 4, "the draw census");
-       return null === oU ? null : {
-         terrainOpaque: qU.ub.terrainOpaque(oU, 0),
-         terrainTransparent: qU.ub.terrainTransparent(oU, 0),
-         terrainPack: qU.ub.terrainPack(oU, 0),
-         earthSky: qU.ub.earthSky(oU, 0),
-         skyMeshes: qU.ub.skyMeshes(oU, 0),
-         regular: qU.ub.regular(oU, 0),
-         thin: qU.ub.thin(oU, 0),
-         line: qU.ub.line(oU, 0),
-         text: qU.ub.text(oU, 0),
-         particles: qU.ub.particles(oU, 0),
-         terrainParts: qU.ub.terrainParts(oU, 0),
-         terrainCompiling: qU.ub.terrainCompiling(oU, 0),
-         ringCopiesMax: qU.ub.ringCopiesMax(oU, 0),
- ... (14 more removed lines; see GitHub link above)
+       return `\n\t\t\t\t${(0,nU.w)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, nU.A)(UU, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, nU.A)(UU, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, nU.o)(UU, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 41. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L257-L269` → after: `L639-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L639-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L639-L643) · [Before (L257-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L257-L269)

```diff
-     function VU(UU) {
-       const {
-         terrainOpaque: oU,
-         terrainTransparent: yU,
-         earthSky: qU,
-         skyMeshes: RU,
-         regular: DU,
-         thin: VU,
-         line: kU,
-         text: MU,
-         particles: ZU
-       } = UU;
-       return oU + yU + qU + RU + DU + VU + kU + MU + ZU
+     function dU(UU, uU) {
+       let FU = (0, nU.zb)(UU, "skele" + (uU - 1));
+       for (let aU = uU - 2; aU >= 0; aU--) FU = (0, nU.rb)(UU, `boneIdx == ${aU}`, (0, nU.zb)(UU, `skele${aU}`), FU);
+       const tU = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,nU.A)(UU,"int","boneIdx",(0,nU.ub)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,nU.A)(UU,"vec3","bone",FU)}\n\t\t\t\t${(0,nU.A)(UU,"vec2","pivot",(0,nU.o)(UU,"vec2","0.0",`${(0,nU.Fb)(UU,"position")}.z`))}\n\t\t\t\t${(0,nU.$)(UU)?`positi … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L272-L305` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L646-L647) · [Before (L272-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L272-L305)

```diff
-     function kU() {
-       const UU = (0, RU.j)();
-       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
-         const oU = DU(UU);
-         if (null === oU) return [];
-         const {
-           terrainOpaque: yU,
-           terrainTransparent: qU,
-           terrainPack: RU,
-           earthSky: kU,
-           skyMeshes: MU,
-           regular: ZU,
-           thin: nU,
-           line: TU,
-           text: hU,
-           particles: PU
- ... (18 more removed lines; see GitHub link above)
+     function AU(UU) {
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,nU.o)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 43. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L308` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L692) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L308)

```diff
-   44226: (UU, oU, yU) => {
+   42059: (UU, uU, FU) => {
```

#### 44. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L310` → after: `L694-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L694-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L694-L737) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L310)

```diff
-       b: () => pU,
+       e: () => AU,
+       i: () => oU
+     });
+     var tU = FU(40523),
+       aU = FU(40632),
+       gU = FU(40530),
+       pU = FU(40546);
+     const nU = "bloxdTextLodBias",
+       NU = [{
+         name: nU,
+         type: "float"
+       }],
+       dU = "bloxdTextSample",
+       AU = {
+         planes: -.5,
+         boards: -.5
+ ... (28 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L314-L321` → after: `L741-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L741-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L741-L744) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L314-L321)

```diff
-     var qU = yU(2354),
-       RU = yU(1567),
-       DU = yU(38958),
-       VU = yU(43980),
-       kU = yU(43989),
-       MU = yU(44010);
-     const ZU = new RU.c;
-     let nU = !1;
+     var tU = FU(40676),
+       aU = FU(40563);
+     const gU = new Set;
+     let pU = null;
```

#### 46. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L324-L325` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L747) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L324-L325)

```diff
-       const oU = (0, DU.j)();
-       return null !== oU && +UU === oU.api.localId
+       pU = UU
```

#### 47. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L328-L347` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L750-L752) · [Before (L328-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L328-L347)

```diff
-     function hU() {
-       nU || (nU = !0, (0, MU.n)(VU.n, (UU => {
-         var oU, yU;
-         const qU = (0, kU.h)(VU.n, UU);
-         if (!(0, kU.d)(qU)) return;
-         const RU = qU;
-         TU(RU.Tq) && PU(RU.hq, {
-           icon: RU.mq,
-           level: RU.wq,
-           displayName: null !== (oU = RU.Pq) && void 0 !== oU ? oU : null,
-           durationMs: null !== (yU = RU.Cq) && void 0 !== yU ? yU : null
-         })
-       })), (0, MU.n)(VU.W, (UU => {
-         const oU = (0, kU.h)(VU.W, UU);
-         if (!(0, kU.d)(oU)) return;
-         const yU = oU;
- ... (4 more removed lines; see GitHub link above)
+     function NU(UU) {
+       if (!pU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new pU("sky", UU)
```

#### 48. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L350-L358` → after: `L755-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L755-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L755-L763) · [Before (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L350-L358)

```diff
-     function PU(UU, oU) {
-       qU.d.update(UU, oU), ZU.forEach((oU => {
-         oU(UU)
-       }))
-     }
-     const pU = {
-       localEffectUpdated: {
-         watch: UU => ZU.add(UU)
-       }
+     function dU(UU, uU, FU) {
+       if (!(0, tU.f)(UU)) return void UU.material.forceCompilation(UU, uU);
+       const pU = () => {
+         if (UU.uZ()) return void gU.delete(UU);
+         const tU = (0, aU.jb)(UU.material);
+         if (![null === tU || void 0 === tU ? void 0 : tU.diffuseTexture, null === tU || void 0 === tU ? void 0 : tU.opacityTexture, null === tU || void 0 === tU ? void 0 : tU.emissiveTexture, null === tU || void 0 === tU ? void 0 : tU.reflectionTexture].every((UU => !UU || FU.pre … [truncated]
+         gU.delete(UU), uU()
+       };
+       pU()
```

#### 49. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L361-L401` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L766) · [Before (L361-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L361-L401)

```diff
-   44235: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => nU
-     });
-     var qU = yU(6298),
-       RU = yU(6296),
-       DU = yU(43998),
-       VU = yU(44010);
-     const kU = new Set(qU.T),
-       MU = qU.T.map((UU => (new TextEncoder).encode(UU))),
-       ZU = new Map;
- 
-     function nU(UU, oU) {
-       var yU;
-       return null === (yU = ZU.get(UU)) || void 0 === yU ? void 0 : yU[oU]
-     }(0, VU.n)(qU.qc.NewOtherEntitySettings, (UU => {
- ... (25 more removed lines; see GitHub link above)
+   42235: (UU, uU, FU) => {
```

#### 50. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L405` → after: `L770-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L770-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L770-L778) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L405)

```diff
-       g: () => TU
+       j: () => OU,
+       l: () => Wu,
+       o: () => Nu,
+       q: () => nu,
+       t: () => lU,
+       w: () => VU,
+       x: () => TU,
+       y: () => gu,
+       B: () => Ku
```

#### 51. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L407-L414` → after: `L780-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L780-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L780-L810) · [Before (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L407-L414)

```diff
-     var qU = yU(42001),
-       RU = yU(2343),
-       DU = yU(1567),
-       VU = yU(43980),
-       kU = yU(43989),
-       MU = yU(44010);
-     const ZU = new qU.e;
-     let nU = {};
+     var tU = FU(1424),
+       aU = FU(1498),
+       gU = FU(371),
+       pU = FU(703),
+       nU = FU(2565),
+       NU = FU(1717),
+       dU = FU(5989),
+       AU = FU(6011),
+       oU = FU(2841),
+       WU = FU(40584),
+       KU = FU(40577),
+       xU = FU(41226),
+       LU = FU(40841),
+       eU = FU(40713),
+       bU = FU(40504),
+       qU = FU(42243),
+ ... (15 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L416-L417` → after: `L812-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L812-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L812-L815) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L416-L417)

```diff
-     function TU(UU) {
-       return nU[UU]
+     function QU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       for (const NU of [-1, 1])
+         for (const gU of [-1, 1]) rU(UU, uU, FU + nU * NU, tU + nU * gU, aU, pU);
+       rU(UU, uU, FU, tU, aU, gU)
```

#### 53. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L421-L422` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L818-L819) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L421-L422)

```diff
-     function PU(UU) {
-       return hU.add(UU)
+     function rU(UU, uU, FU, tU, aU, gU) {
+       UU.save(), UU.translate(FU, tU), UU.scale(aU, aU), UU.fillStyle = gU, UU.fill(uU), UU.restore()
```

#### 54. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L425-L465` → after: `L842-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L842-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L842-L861) · [Before (L425-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L425-L465)

```diff
-     function pU(UU) {
-       hU.callEach(UU, "a roster listener")
-     }(0, MU.n)(VU.hb, (UU => {
-       const oU = (0, kU.h)(VU.hb, UU);
-       if (void 0 === oU) return;
-       const yU = oU.UU.some((UU => {
-           let {
-             oU: oU,
-             yU: yU
-           } = UU;
-           return null !== yU && ZU.has(oU) && ZU.getName(oU) !== yU
-         })),
-         {
-           added: qU,
-           removed: DU,
-           settingChanges: MU
- ... (25 more removed lines; see GitHub link above)
+     function lU(UU, uU) {
+       return UU.flatMap((UU => {
+         var FU;
+         if ("object" === typeof UU && "chatTag" in UU) return [UU];
+         if (HU(UU)) return [UU];
+         if ((0, gU.Jb)(UU)) return [{
+           str: ""
+         }];
+         if ((0, gU.Hb)(UU)) {
+           const FU = (0, JU.b)(UU.action);
+           if (FU) {
+             var pU;
+             const tU = UU.style;
+             return [{
+               icon: (0, JU.c)(FU),
+               style: {
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L467-L503` → after: `L863-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L863-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L863-L894) · [Before (L467-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L467-L503)

```diff
-           of oU) nU[UU] = {
-           ...nU[UU],
-           [yU]: qU
-         };
-         pU({
-           kind: "cosmetics",
-           updates: oU
-         })
-       }
-     })), (0, MU.g)((() => {
-       ZU.clear(), nU = {}, RU.c.clear(), pU({
-         kind: "reset"
-       })
-     })), (0, MU.k)((() => {
-       ZU.clear(), pU({
-         kind: "reset"
- ... (21 more removed lines; see GitHub link above)
+           const tU = (0, cU.p)(UU.action, zU.d.get("isTouchScreen")),
+             aU = (0, cU.n)(UU.action);
+           null === tU && null === aU && console.warn(`No key binding found for action: ${UU.action}`), UU = {
+             str: null !== tU && void 0 !== tU ? tU : (0, cU.j)(aU),
+             style: UU.style
+           }
+         }
+         let nU;
+         return nU = "string" !== typeof UU && "str" in UU ? UU : {
+             str: UU
+           }, null !== (FU = nU.style) && void 0 !== FU && FU.fontSize ? nU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : nU.style ? nU.style.fontSize = `${uU}px` : nU.style = {
+             fontSize: `${uU}px`
+           },
+           function(UU) {
+             if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
+             const uU = aU.h.get().getCurrentLanguageCode(),
+ ... (16 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L506-L512` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L897) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L506-L512)

```diff
-       let {
-         deadEId: oU,
-         killerEId: yU,
-         killerLifeformType: qU,
-         withItem: RU,
-         killstreak: DU
-       } = UU;
+       const uU = Object.keys(UU).length;
```

#### 57. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L514-L522` → after: `L899-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L899-L900) · [Before (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L514-L522)

```diff
-         killer: eU({
-           eId: yU,
-           lifeformType: qU
-         }),
-         victim: eU({
-           eId: oU
-         }),
-         withItem: RU,
-         killstreak: DU
+         width: XU.EFFECT_ICON_SIZE * uU,
+         height: uU > 0 ? XU.EFFECT_ICON_SIZE : 0
```

#### 58. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L527-L537` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L905) · [Before (L527-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L527-L537)

```diff
-       let {
-         killer: oU,
-         victim: yU,
-         withItem: qU
-       } = UU;
-       return {
-         killer: eU(oU),
-         victim: eU(yU),
-         withItem: qU,
-         killstreak: 0
-       }
+       return UU && void 0 !== UU.str
```

#### 59. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L541` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L909) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L541)

```diff
-       aU && JU((() => "killed" === UU.kind ? pU(UU.body) : mU(UU.body)))
+       return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
```

#### 60. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L546` → after: `L912-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L912-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L912-L922) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L546)

```diff
-     function FU(UU, oU) {
+     function mU(UU) {
+       return UU && "object" === typeof UU && "mainRGB" in UU
+     }
+ 
+     function wU(UU) {
+       var uU, FU;
+       const tU = null !== (uU = TU(UU) ? null === (FU = UU.style) || void 0 === FU ? void 0 : FU.fontSize : void 0) && void 0 !== uU ? uU : `${XU.DEFAULT_FONT_SIZE}px`;
+       return RU.text(Number(tU.replace("px", "")))
+     }
+ 
+     function YU(UU) {
```

#### 61. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L548` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L924-L925) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L548)

```diff
-       return TU.f.has(UU) ? null === (yU = TU.f.getSettings(UU)) || void 0 === yU ? void 0 : yU[oU] : (0, nU.e)(UU, oU)
+       const FU = null !== (uU = Object.hasOwn(kU.e, UU) ? kU.e[UU] : null) && void 0 !== uU ? uU : (0, NU.d)(UU, (0, NU.m)(UU));
+       return FU || console.warn(`Unknown rank icon "${UU}" \u2014 not in the bundled Font Awesome subset.`), FU
```

#### 62. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L552-L568` → after: `L929-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L929-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L929-L938) · [Before (L552-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L552-L568)

```diff
-       var oU, yU, VU, kU, nU;
-       let {
-         eId: hU,
-         name: PU,
-         colour: pU,
-         lifeformType: mU
-       } = UU;
-       if (void 0 === hU || null === hU || "" === hU) {
-         const UU = PU || null;
-         return {
-           id: null,
-           shownName: UU,
-           lifeformType: null === UU && null !== mU && void 0 !== mU ? mU : null,
-           colour: pU || null,
-           local: !1,
-           realName: null
- ... (1 more removed lines; see GitHub link above)
+       return mU(UU) ? "" : DU(UU)
+     }
+ 
+     function DU(UU) {
+       if (!TU(UU)) return "";
+       if ("string" === typeof UU.str) return UU.str;
+       if ("translationKey" in UU.str) {
+         const uU = aU.h.get().getCurrentLanguageCode(),
+           FU = (0, tU.r)(UU.str.params, hU.b.shown);
+         return (0, tU.x)(uU, UU.str.translationKey, FU)
```

#### 63. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L570-L579` → after: `L940-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L940-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L940-L964) · [Before (L570-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L570-L579)

```diff
-       const CU = String(hU),
-         eU = null === (oU = (0, ZU.j)()) || void 0 === oU ? void 0 : oU.api,
-         lU = void 0 !== eU && String(eU.localId) === CU,
-         sU = null !== (yU = TU.f.getName(CU)) && void 0 !== yU ? yU : null,
-         rU = null !== (VU = FU(CU, "hideNameSeed")) && void 0 !== VU ? VU : null;
-       let aU = null === sU ? null : (0, qU.e)(sU, !DU.featureFlags.canSeeRealPlayerNames, rU) || null,
-         OU = null;
-       if (null === aU && void 0 !== eU) {
-         const UU = eU.getEntityType(CU);
-         "Player" !== UU && (aU = (0, MU.j)(eU, +CU) || null), OU = RU.k.includes(UU) ? UU : null
+       return "entityName" in UU.str ? (0, PU.g)(UU.str.entityName, hU.b.shown) : ""
+     }
+ 
+     function Uu(UU, uU) {
+       if ((0, GU.Q)(UU) || 0 === UU.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+       };
+       let FU = 0;
+       for (const pU of UU) {
+         const UU = ou(pU);
+         FU = Math.max(FU, UU)
+       }
+       const tU = FU + XU.VERTICAL_PADDING,
+         aU = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L582-L587` → after: `L967-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L967-L969) · [Before (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L582-L587)

```diff
-         id: CU,
-         shownName: aU,
-         lifeformType: null === aU && null !== (kU = null !== (nU = OU) && void 0 !== nU ? nU : mU) && void 0 !== kU ? kU : null,
-         colour: pU || FU(CU, "killfeedColour") || (lU ? wU : KU),
-         local: lU,
-         realName: sU
+         width: gU,
+         height: tU,
+         sizeCache: aU
```

#### 65. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L590-L594` → after: `L972-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L972-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L972-L985) · [Before (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L590-L594)

```diff
-     const lU = 32;
-     let sU = [],
-       rU = null,
-       aU = !1,
-       OU = !1;
+ 
+     function uu(UU, uU) {
+       if (HU(UU)) return ou(UU);
+       if (mU(UU)) return UU.icon === pU.r ? nU.c + XU.HORIZONTAL_PADDING : function(UU) {
+         const uU = YU(UU);
+         if (!uU) return fU;
+         const [FU, tU] = uU.icon;
+         return fU * (FU / tU)
+       }(UU.icon) + XU.HORIZONTAL_PADDING;
+       const FU = wU(UU);
+       return function(UU, uU, FU) {
+         return FU.font = uU, FU.measureText(UU).width
+       }(DU(UU), FU, uU)
+     }
```

#### 66. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L597` → after: `L988-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L988-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L988-L994) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L597)

```diff
-       null === rU ? (sU.length === lU && sU.shift(), sU.push(UU)) : rU(UU())
+       return TU(UU) || HU(UU)
+     }
+ 
+     function tu(UU, uU) {
+       const FU = Fu(UU),
+         tU = Fu(uU);
+       return void 0 === UU && !tU || !FU && void 0 === uU ? 0 : FU !== tU ? .5 * XU.HORIZONTAL_PADDING : 0
```

#### 67. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L601-L626` → after: `L999-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L999-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L999-L1080) · [Before (L601-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L601-L626)

```diff
-       OU || (OU = !0, (0, PU.n)(VU.qc.PlayerKilled, (UU => {
-         const oU = (0, hU.k)(UU);
-         (0, hU.d)(oU) && JU((() => pU(oU)))
-       })), (0, PU.n)(VU.qc.CustomKillfeed, (UU => {
-         const oU = (0, hU.k)(UU);
-         (0, hU.d)(oU) && (0, hU.d)(oU.killer) && (0, hU.d)(oU.victim) && JU((() => mU(oU)))
-       })), (0, PU.g)((() => {
-         sU = []
-       })))
-     }
-     const YU = Object.freeze([0, 0, 0]),
-       QU = [0, 0, 0],
-       AU = [0, 0, 0],
-       HU = {
-         kill: {
-           watch(UU) {
- ... (10 more removed lines; see GitHub link above)
+       return au ??= document.createElement("canvas").getContext("2d"), au
+     }
+     const pu = () => 0;
+ 
+     function nu(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pu;
+       uU += tu(void 0, UU[0]);
+       for (let pU = 0; pU < UU.length; pU++) {
+         const nU = UU[pU],
+           NU = Nu(nU, uU, FU, tU, aU, void 0, gU);
+         uU += 0 === NU ? 0 : NU + tu(nU, UU[pU + 1])
+       }
+     }
+ 
+     function Nu(UU, uU, FU, tU, aU, NU) {
+       var KU;
+ ... (66 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L628-L631` → after: `L1082-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1082-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1082-L1090) · [Before (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L628-L631)

```diff
-             }), 0);
-             return () => {
-               clearTimeout(oU), aU = !1, rU = null
-             }
+             }(UU.icon),
+             iU = CU.tint;
+           let sU = CU.url;
+           if ((0, ZU.b)(null === (pU = oU.k.itemsClient[UU.icon]) || void 0 === pU ? void 0 : pU.type)) {
+             const uU = UU.icon;
+             if (!oU.k.itemsClient[uU].itemTexture) return void(0, SU.g)(uU, tU).then((UU => {
+               bU(UU), (0, vU.o)(aU)
+             }), (() => {}));
+             sU = (0, jU.g)(uU)
```

#### 69. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L633-L677` → after: `L1092-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1092-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1092-L1108) · [Before (L633-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L633-L677)

```diff
-         }
-       },
-       bU = {
-         localPos() {
-           const UU = (0, ZU.j)();
-           if (null === UU) return YU;
-           const oU = UU.api.apiView;
-           for (let yU = 0; yU < 3; yU++) QU[yU] = kU.y.localPos(oU, 0, yU);
-           return QU
-         },
-         targetedBlockPos() {
-           const UU = (0, ZU.j)();
-           if (null === UU || kU.y.targetBlockId(UU.api.apiView, 0) === kU.Uc) return null;
-           for (let oU = 0; oU < 3; oU++) AU[oU] = kU.y.targetBlock(UU.api.apiView, 0, oU);
-           return AU
-         }
- ... (29 more removed lines; see GitHub link above)
+           if (!sU) return;
+           const GU = new Image;
+           xU && (GU.crossOrigin = "anonymous");
+           if (GU.src = sU, iU) return void(GU.onload = () => {
+             const uU = function(UU, uU) {
+               let [FU, tU, aU] = uU;
+               const gU = document.createElement("canvas");
+               gU.width = UU.naturalWidth, gU.height = UU.naturalHeight;
+               const pU = gU.getContext("2d", {
+                 willReadFrequently: !0
+               });
+               return pU.drawImage(UU, 0, 0), pU.globalCompositeOperation = "multiply", pU.fillStyle = `rgb(${FU}, ${tU}, ${aU})`, pU.fillRect(0, 0, gU.width, gU.height), pU.globalCompositeOperation = "destination-in", pU.drawImage(UU, 0, 0), gU
+             }(GU, iU);
+             MU[UU.icon] = uU, bU(uU), (0, vU.o)(aU)
+           });
+           BU[UU.icon] = GU, GU.onload = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L679-L691` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1110) · [Before (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L679-L691)

```diff
-         }
-         for (const qU of UU.DU) {
-           const UU = this.members.get(qU);
-           var yU;
-           if (UU) this.members.delete(qU), oU.removed.push({
-             playerId: qU,
-             name: null !== (yU = UU.name) && void 0 !== yU ? yU : void 0
-           })
-         }
-         return oU
-       }
-       has(UU) {
-         return this.members.has(UU)
+         }(UU, uU, FU, tU, aU, xU), tU
```

#### 71. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L693-L694` → after: `L1112-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1112-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1112-L1135) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L693-L694)

```diff
-       ids() {
-         return [...this.members.keys()]
+       const LU = (0, WU.f)(aU);
+       if (mU(UU)) {
+         const aU = null !== NU && void 0 !== NU ? NU : uu(UU, LU);
+         return function(UU, uU, FU, tU, aU, gU) {
+           var NU, dU;
+           if (UU.icon === pU.r) {
+             const UU = gU;
+             return void(0, nU.h)(UU, uU, FU, tU, aU, ((uU, FU, tU, aU, gU, pU) => {
+               QU(UU, uU, FU, tU, aU, gU, pU, XU.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           gU.fillStyle = UU.mainRGB, gU.fillRect(uU, FU, tU, aU);
+           const AU = YU(UU.icon);
+           if (!AU) return;
+           const oU = (null === (NU = UU.nameTag) || void 0 === NU ? void 0 : NU.iconRGB) || "white",
+             WU = (null === (dU = UU.nameTag) || void 0 === dU ? void 0 : dU.iconShadowRGB) || "black",
+ ... (8 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L696` → after: `L1137-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1137-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1137-L1159) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L696)

```diff
-       getName(UU) {
+       const eU = DU(UU);
+       if (0 === eU.length) return 0;
+       const bU = wU(UU);
+       LU.font = bU;
+       const qU = null !== NU && void 0 !== NU ? NU : uu(UU, LU),
+         CU = TU(UU) && null !== (KU = (0, gU.jc)(UU.style)) && void 0 !== KU ? KU : "white";
+       let iU = FU + tU;
+       return iU -= XU.VERTICAL_PADDING, iU += TU(UU) ? 5 : 0,
+         function(UU, uU, FU, tU, aU, gU, pU) {
+           let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : XU.TEXT_SHADOW_WIDTH;
+           for (const NU of [-1, 1])
+             for (const aU of [-1, 1]) du(pU, UU, uU + nU * NU, FU + nU * aU, tU, gU);
+           du(pU, UU, uU, FU, tU, aU)
+         }(eU, uU, iU, bU, CU, "black", LU), qU
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L698-L702` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1161-L1162) · [Before (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L698-L702)

```diff
-         return null !== (oU = null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : void 0
-       }
-       getSettings(UU) {
-         var oU;
-         return null === (oU = this.members.get(UU)) || void 0 === oU ? void 0 : oU.settings
+         const tU = null !== (uU = null === (FU = UU.style) || void 0 === FU ? void 0 : FU.fontSize) && void 0 !== uU ? uU : `${XU.DEFAULT_FONT_SIZE}px`;
+         return Number(tU.replace("px", "")) || XU.DEFAULT_FONT_SIZE
```

#### 74. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L704-L706` → after: `L1164-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1164-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1164-L1214) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L704-L706)

```diff
-       getSetting(UU, oU) {
-         var yU;
-         return null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.settings[oU]
+       return XU.DEFAULT_FONT_SIZE
+     }
+ 
+     function Wu(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const pU = UU.Io.vY(),
+         nU = (0, vU.h)(UU, `${FU}Tex`, tU, aU, {
+           mipped: KU.j.nearestLinearMipLinear,
+           unmipped: KU.j.nearestLinearMipNearest
+         }),
+         NU = (0, xU.q)(UU.Io, FU, (0, LU.j)({
+           width: 1,
+           height: 1
+         }));
+ ... (35 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L708-L709` → after: `L1216-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1216-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/305.js#L1216-L1261) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/305.js#L708-L709)

```diff
-       clear() {
-         this.members.clear()
+     }
+ 
+     function Ku(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const aU = (0, qU.q)(uU, FU, tU);
+       return UU.renderingGroupId = aU ? qU.c : qU.h, aU
+     }
+   },
+   42051: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+       h: () => pU,
+       k: () => NU,
+       o: () => nU
+     });
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (124 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   42283: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => RU
+   43114: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => YF
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L8-L36) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L8)

```diff
-     const qU = 1e3;
+     const tU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var aU = FU(55),
+       gU = FU(3919),
+       pU = FU(1331),
+       nU = FU.n(pU),
+       NU = FU(22),
+       dU = FU(1727),
+       AU = FU(34),
+       oU = FU(1424),
+       WU = FU(39831),
+       KU = FU(1789),
+       xU = FU(25);
+     var LU = FU(41877),
+       eU = FU(41868);
+     const bU = 2 * Math.PI * 17;
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L10-L12` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L38-L40) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L10-L12)

```diff
-     function RU(UU, oU) {
-       const yU = performance.now() + UU;
-       return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
+     function CU(UU) {
+       const uU = 100 / 3;
+       return [UU % 3 * uU, Math.floor(UU / 3) * uU]
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L14-L21` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L42-L51) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L14-L21)

```diff
-   },
-   42275: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       e: () => VU
-     });
-     var qU = yU(28),
-       RU = yU(1747);
+ 
+     function vU(UU, uU, FU) {
+       return function(UU, uU, FU, tU, aU) {
+         const gU = FU / 3,
+           pU = UU => Math.min(2, Math.max(0, Math.floor(UU / gU)));
+         return 3 * pU(aU - uU) + 2 - pU(tU - UU)
+       }(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, uU, FU)
+     }
+     const iU = "secretSantaDistrictEntered",
+       sU = "data-here";
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L23-L24` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L53-L54) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L23-L24)

```diff
-       constructor(UU, oU) {
-         this.sliceEvent = UU, this.slices = oU, this.seq = 0
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L26-L27` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L56-L57) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L26-L27)

```diff
-       get(UU) {
-         return this.slices[UU]
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L29-L30` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L59-L60) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L29-L30)

```diff
-       set(UU, oU) {
-         this.slices[UU] = oU, qU.m.MT(this.sliceEvent(UU), oU, !0)
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L32-L36` → after: `L62-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L62-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L62-L88) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L32-L36)

```diff
-       entry(UU) {
-         return {
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: UU
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(UU, uU, FU, tU, aU) {
+         const gU = performance.now(),
+           pU = 100 / UU.santaMarketSize,
+           nU = 4 + .008 * Math.min(1e3, gU - this.lastAt),
+           NU = Math.hypot(uU - this.lastLeft, FU - this.lastTop) > nU * pU;
+         this.lastLeft = uU, this.lastTop = FU, this.lastAt = gU;
+         const dU = NU ? -1 : this.here,
+           AU = function(UU, uU, FU, tU, aU) {
+             if (UU >= 0) {
+               const uU = 100 / 3,
+                 [gU, pU] = CU(UU);
+               if (FU >= gU - aU && FU <= gU + uU + aU && tU >= pU - aU && tU <= pU + uU + aU) return UU
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L40-L42` → after: `L100-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L100-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L100-L160) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L40-L42)

```diff
- 
-     function VU(UU, oU) {
-       return (0, RU.d)(UU.sliceEvent(oU), (() => UU.get(oU)))
+     const PU = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+       },
+       hU = ["blend", "clues", "bells", "tree", "coal"],
+       EU = "secretSantaGiftedTipNext";
+     const yU = "secretSantaTipChanged";
+     class cU {
+       constructor() {
+         this.shown = null, this.count = 0, this.pa = null, this.hideTimer = null
+ ... (45 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L44-L71` → after: `L162-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L162-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L162-L181) · [Before (L44-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L44-L71)

```diff
-   },
-   42717: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => So
-     });
-     var qU = yU(68);
-     const RU = "shootingLobby",
-       DU = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
-     var VU = yU(3796),
-       kU = yU(42549),
-       MU = yU(42543),
-       ZU = yU(42258),
-       nU = yU(1350),
- ... (12 more removed lines; see GitHub link above)
+     class zU {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = UU, this.minSpanMs = uU, this.element = null, this.animation = null
+       }
+       bind(UU, uU, FU) {
+         this.element = UU, this.run(uU, FU)
+       }
+       run(UU) {
+         var uU;
+         let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (uU = this.animation) || void 0 === uU || uU.cancel(), this.animation = null, !this.element || null === UU) return;
+         const tU = Math.max(1, FU, this.minSpanMs),
+           aU = tU - FU,
+           gU = UU => Math.max(0, Math.min(1, UU / tU));
+         this.animation = this.element.animate([this.at(gU(Math.max(0, UU) + aU)), this.at(gU(aU))], {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L74-L76` → after: `L184-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L184-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L184-L240) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L74-L76)

```diff
-     function eU(UU, oU) {
-       return {
-         "--team": FU(UU, oU)
+     function JU() {
+       return new zU((UU => ({
+         opacity: .5 + .5 * UU
+       })), 5e3)
+     }
+     class SU {
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(UU, uU, FU) {
+         var tU, aU;
+         this.forgetOldRoundTrips(UU);
+         const gU = UU - this.lastPressAt;
+         if (this.lastPressAt = UU, gU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || FU || UU < this.cooldownUntil || null === uU) return 0;
+         const pU = Math.max(0, uU.awaySpeed) * ((null !== (tU = this.averageRoundTrip) && void 0 !== tU ? tU : 300) / 1e3);
+         return uU.distance + pU > 5 ? 0 : (this.state = "predicted", this.predictedAt = UU, 500 + (null !== (aU = this.averageRoundTrip) && void 0 !== aU ? aU : 0))
+ ... (41 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L79-L82` → after: `L243-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L243-L247) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L79-L82)

```diff
-     const lU = {
-         Red: `${KU}teamRed`,
-         Blue: `${KU}teamBlue`
-       },
+     const ZU = "secretSantaHudChanged",
+       jU = "SecretSantaHudShown",
+       QU = "SecretSantaMatchOrFinish",
+       rU = "SecretSantaNaughtyLock",
+       IU = ["Wrapping", "Naughty", "Cancelled"],
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L84-L86` → after: `L249-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L249-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L249-L260) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L84-L86)

```diff
-         diamonds: `${KU}mutation_diamonds`,
-         explosives: `${KU}mutation_explosives`,
-         gungame: `${KU}mutation_gungame`
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+         bells: 0,
+         rush: !1,
+         rushBannerAt: 0
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L88-L90` → after: `L262-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L262-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L262-L463) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L88-L90)

```diff
- 
-     function rU(UU) {
-       return Object.hasOwn(DU, UU)
+     class BU {
+       constructor(UU) {
+         this.onWrapStart = UU, this.view = kU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new zU((UU => ({
+           strokeDashoffset: 1 - UU
+         }))), this.targetGlow = JU(), this.circleFade = JU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new SU, this.district = new GU, this.t … [truncated]
+           this.map = UU, this.drawnInCircle = !1, this.district.unbind()
+         }, this.bindArrow = UU => {
+           this.arrow = UU, this.drawnArrow = ""
+         }, this.bindCountdown = UU => {
+           this.countdown.bind(UU, this.hintMsLeft())
+         }, this.bindTargetGlow = UU => {
+           this.targetGlow.bind(UU, this.hintMsLeft(), this.targetFadeMs())
+         }, this.bindCircleFade = UU => {
+           this.circleFade.bind(UU, this.hintMsLeft(), this.targetFadeMs())
+         }, this.bindRing = UU => {
+           var uU;
+ ... (186 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L99-L100` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L466-L467) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L99-L100)

```diff
-     function OU(UU) {
-       return aU[UU]
+     function MU(UU, uU) {
+       return 0 === UU || uU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? uU : Math.min(UU, uU)
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L102-L109` → after: `L469-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L469-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L469-L516) · [Before (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L102-L109)

```diff
-     var JU = yU(42275),
-       GU = yU(1548);
-     const YU = ["Red", "Blue"],
-       QU = {
-         streak: `${KU}scoreIs_streak`,
-         diamonds: `${KU}scoreIs_diamonds`,
-         kills: `${KU}scoreIs_kills`
-       };
+     var XU = FU(1548);
+     const RU = "secretSantaControlsShown",
+       fU = (0, aU.memo)((function(UU) {
+         let {
+           controller: uU
+         } = UU;
+         const {
+           isTouchScreen: FU
+         } = (0, NU.m)(["isTouchScreen"]), tU = (0, dU.z)(), {
+           t: gU
+         } = (0, oU.C)(), pU = (0, KU.h)(ZU, uU.getView()).shown, xU = (0, WU.n)(), [LU] = (0, aU.useState)((() => {
+           var UU;
+           return null !== (UU = AU.g.getItem(RU)) && void 0 !== UU ? UU : 0
+         })), [eU, bU] = (0, aU.useState)(LU >= 2), [qU, CU] = (0, aU.useState)(!1), vU = (0, aU.useRef)(!1), iU = FU && !tU, sU = !eU && qU && pU && !iU;
+         return (0, aU.useEffect)((() => {
+           if (!pU || qU || eU) return;
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L111-L112` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L518-L521) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L111-L112)

```diff
-     function AU(UU) {
-       var oU;
+     function mU() {
+       return document.querySelector(".TouchComponentsButtons")
+     }
+     const wU = (0, aU.memo)((function(UU) {
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L114-L115` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L523-L524) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L114-L115)

```diff
-         store: yU,
-         variation: qU
+         controller: uU,
+         aim: FU
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L117-L158` → after: `L526-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L526-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L526-L538) · [Before (L117-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L117-L158)

```diff
-       const {
-         t: RU
-       } = (0, pU.J)(), DU = (0, JU.e)(yU, "leaderboard"), VU = (0, JU.e)(yU, "hud"), [, kU = "lobby", , MU = "normal", , , ZU = "", , , nU = null] = null !== (oU = VU.wire) && void 0 !== oU ? oU : [], wU = (0, PU.m)("match" === kU ? VU.endsAt : 0), FU = (0, CU.j)(), eU = "tdm" == … [truncated]
-       return (0, GU.jsxs)(mU.j, {
-         titleId: "shootingBoardTitle",
-         title: RU(eU ? `${KU}teamDeathmatch` : `${KU}freeForAll`),
-         className: TU()({
-           ShootingBoardFfa: !eU
-         }),
-         meta: (0, GU.jsxs)(GU.Fragment, {
-           children: [rU && (0, GU.jsx)("span", {
-             children: RU(rU)
-           }), "match" === kU && (0, GU.jsxs)("span", {
-             children: [(0, GU.jsx)(hU.c, {
-               name: "stopwatch"
-             }), " ", (0, PU.e)(wU)]
- ... (26 more removed lines; see GitHub link above)
+       const tU = (0, KU.h)(ZU, uU.getView()).shown,
+         {
+           clientEscMenuOptions: gU
+         } = (0, NU.m)(["clientEscMenuOptions"]),
+         pU = gU.touchActionButtons ? TU.e.Context : TU.e.Primary,
+         [nU, dU] = (0, aU.useState)(mU);
+       return (0, KU.d)(HU.d, (() => {
+         dU(mU())
+       })), tU && null !== nU && void 0 !== nU && nU.isConnected ? (0, lU.createPortal)((0, XU.jsx)(YU, {
+         aim: FU,
+         slot: pU
+       }, pU), nU) : null
+     }));
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L162-L165` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L542-L543) · [Before (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L162-L165)

```diff
-         title: oU,
-         team: yU,
-         rows: qU,
-         localId: RU
+         aim: uU,
+         slot: FU
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L169-L192` → after: `L547-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L547-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L547-L557) · [Before (L169-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L169-L192)

```diff
-       } = (0, pU.J)(), VU = (0, CU.p)(), kU = [{
-         key: "name",
-         header: (0, GU.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, GU.jsxs)("span", {
-             children: [oU, (null === yU || void 0 === yU ? void 0 : yU.mine) && (0, GU.jsxs)("span", {
-               className: "MatchBoardYou",
-               children: [" \xb7 ", DU(`${KU}you`)]
-             })]
-           }), yU && (0, GU.jsx)("b", {
-             children: yU.score
-           })]
-         })
-       }, {
-         key: "kills",
-         header: (0, GU.jsx)("abbr", {
- ... (8 more removed lines; see GitHub link above)
+       } = (0, oU.C)();
+       return (0, XU.jsx)(TU.b, {
+         ref: uU.bindKey,
+         slot: FU,
+         className: "SecretSantaGiveKey",
+         label: tU("secretSantaHud:giveKey"),
+         ...(0, TU.j)((UU => {
+           UU && uU.press()
+         })),
+         children: (0, XU.jsx)(OU.c, {
+           name: "gift"
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L220-L246` → after: `L561-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L561-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L561-L583) · [Before (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L220-L246)

```diff
-     var bU = yU(42283);
- 
-     function xU(UU) {
-       return `shooting:${UU}`
-     }
-     class NU extends JU.b {
-       constructor() {
-         super(xU, {
-           hud: {
-             wire: null,
-             endsAt: 0,
-             spawnProtectionEndsAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
- ... (11 more removed lines; see GitHub link above)
+     var VU = FU(221);
+ 
+     function DU(UU, uU, FU) {
+       const tU = FU[0] - UU[0],
+         aU = FU[2] - UU[2],
+         gU = Math.hypot(uU[0], uU[2]);
+       let pU = UU[1];
+       const nU = gU > 0 ? (tU * uU[0] + aU * uU[2]) / gU : 0;
+       nU > 0 && (pU += uU[1] / gU * nU), pU = Math.max(FU[1], Math.min(FU[1] + 1.8, pU));
+       const NU = [tU, pU - UU[1], aU],
+         dU = Math.hypot(NU[0], NU[1], NU[2]),
+         AU = Math.hypot(uU[0], uU[1], uU[2]);
+       if (0 === dU || 0 === AU) return 0;
+       const oU = (NU[0] * uU[0] + NU[1] * uU[1] + NU[2] * uU[2]) / (dU * AU);
+       return 180 * Math.acos(Math.max(-1, Math.min(1, oU))) / Math.PI
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L248-L273` → after: `L585-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L585-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L585-L602) · [Before (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L248-L273)

```diff
-       HT(UU, oU) {
-         switch (UU) {
-           case "shootingHud":
-             return this.receiveHud(oU), !0;
-           case RU: {
-             const UU = oU;
-             return this.set("lobby", {
-               wire: UU,
-               startsAt: "lobby" === UU[0] ? (0, bU.b)(UU[2], this.get("lobby").startsAt) : 0
-             }), !0
-           }
-           case "shootingRoundEnd": {
-             const UU = oU;
-             return this.set("roundEnd", {
-               wire: UU,
-               lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
- ... (10 more removed lines; see GitHub link above)
+       frame(UU, uU, FU) {
+         this.refreshShown();
+         const tU = this.shown && uU && !FU ? this.hK(UU, uU) : null;
+         this.setPicked(tU), null !== tU && this.drawRing(tU)
+       }
+       press() {
+         const UU = performance.now();
+         null === this.picked || UU - this.lastSentAt < 300 || (this.lastSentAt = UU, this.give(this.picked))
+       }
+       dispose() {
+         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
+       }
+       refreshShown() {
+         const UU = performance.now();
+         if (UU - this.shownCheckedAt >= 250) {
+           this.shownCheckedAt = UU;
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L276-L284` → after: `L605-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L605-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L605-L634) · [Before (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L276-L284)

```diff
-       receiveHud(UU) {
-         var oU;
-         const yU = this.get("hud"),
-           qU = (null === (oU = yU.wire) || void 0 === oU ? void 0 : oU[1]) === UU[1];
-         yU.wire && !qU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
-           wire: UU,
-           endsAt: (0, bU.b)(UU[4], qU ? yU.endsAt : 0),
-           spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, bU.b)(UU[13], yU.spawnProtectionEndsAt)
-         })
+       setShown(UU) {
+         UU !== this.shown && (this.shown = UU, document.body.classList.toggle("SecretSantaGiveKeyOn", UU))
+       }
+       hK(UU, uU) {
+         const {
+           api: FU,
+           drawn: tU,
+           eye: aU
+         } = this;
+         return aU[0] = uU[0], aU[1] = uU[1] + uu, aU[2] = uU[2], this.candidates.length = 0, FU.forEachEntity((gU => {
+             if (FU.isLocalPlayer(gU) || !FU.isEntityInteractable(gU) || !FU.isEntityDrawn(gU) || !FU.readDrawnPosition(gU, tU)) return;
+             const pU = Math.hypot(tU[0] - uU[0], tU[1] - uU[1], tU[2] - uU[2]);
+             if (pU > 5 || DU(aU, UU.cameraDirection, tU) > 90) return;
+             const nU = this.feet[this.candidates.length] ??= [0, 0, 0];
+             nU[0] = tU[0], nU[1] = tU[1], nU[2] = tU[2], this.candidates.push({
+               id: gU,
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L286-L295` → after: `L636-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L636-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L636-L642) · [Before (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L286-L295)

```diff
-       receiveEvent(UU) {
-         switch (UU[0]) {
-           case "kill":
-             this.set("kill", this.entry(UU));
-             break;
-           case "tier":
-             this.set("tier", this.entry(UU));
-             break;
-           case "death":
-             this.set("death", this.entry(UU))
+       canSee(UU, uU) {
+         const {
+           api: FU
+         } = this, tU = uU[0] - UU[0], aU = uU[1] + 1.2 - UU[1], gU = uU[2] - UU[2], pU = Math.ceil(Math.hypot(tU, aU, gU) / .25);
+         for (let nU = 1; nU < pU; nU++) {
+           const uU = nU / pU;
+           if (FU.isSolidToPlayerBlockId(FU.getBlockId(Math.floor(UU[0] + tU * uU), Math.floor(UU[1] + aU * uU), Math.floor(UU[2] + gU * uU)))) return !1
```

#### 26. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L298-L326` → after: `L646-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L646-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L646-L679) · [Before (L298-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L298-L326)

```diff
-     }
-     var zU = yU(42287),
-       vU = yU(42290),
-       tU = yU(42298);
- 
-     function gU(UU) {
-       var oU;
-       let {
-         store: yU,
-         votes: qU,
-         variation: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, pU.J)(), VU = (0, JU.e)(yU, "lobby");
-       if ("lobby" !== VU.wire[0]) return null;
- ... (13 more removed lines; see GitHub link above)
+       setPicked(UU) {
+         var uU, FU;
+         UU !== this.picked && (this.picked = UU, null === (uU = this.key) || void 0 === uU || null === (FU = uU.firstElementChild) || void 0 === FU || FU.classList.toggle("Lit", null !== UU), null === UU && 0 !== this.ring && this.api.setGameMesh(this.ring, {
+           visible: !1
+         }))
+       }
+       drawRing(UU) {
+         const {
+           anchor: uU
+         } = this;
+         if (!this.api.readDrawnPosition(UU, uU)) return;
+         uU[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
+           const UU = [],
+             uU = [];
+           for (let FU = 0; FU < 40; FU++) {
+             const tU = FU / 40 * Math.PI * 2,
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L328` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L681) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L328)

```diff
-       })
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L332-L334` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L689-L690) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L332-L334)

```diff
-         wire: oU,
-         startsAt: yU,
-         variation: qU
+         controller: uU,
+         naughtyEndsAt: FU
```

#### 29. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L336-L356` → after: `L692-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L692-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L692-L711) · [Before (L336-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L336-L356)

```diff
-       const {
-         t: RU
-       } = (0, pU.J)(), [, DU, , VU, kU, MU, ZU, nU, TU] = oU;
-       return (0, GU.jsxs)(vU.h, {
-         waiting: "waiting" === DU,
-         startsAt: yU,
-         children: ["tdm" === qU && (0, GU.jsxs)(GU.Fragment, {
-           children: [(0, GU.jsx)(vU.b, {
-             label: RU(lU.Blue),
-             count: ZU,
-             cap: nU,
-             mine: "Blue" === TU,
-             style: eU("Blue", "tdm")
-           }), (0, GU.jsx)(vU.j, {
-             onPad: "" !== TU
-           }), (0, GU.jsx)(vU.b, {
- ... (5 more removed lines; see GitHub link above)
+       return (0, XU.jsxs)("div", {
+         ref: uU.bindRing,
+         className: "SecretSantaRing",
+         children: [(0, XU.jsxs)("svg", {
+           viewBox: "0 0 40 40",
+           "aria-hidden": "true",
+           children: [(0, XU.jsx)("circle", {
+             className: "SecretSantaRingTrack",
+             cx: "20",
+             cy: "20",
+             r: 17
+           }), (0, XU.jsx)("circle", {
+             className: "SecretSantaRingFill",
+             cx: "20",
+             cy: "20",
+             r: 17,
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L358-L360` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L713-L714) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L358-L360)

```diff
-         }), "ffa" === qU && (0, GU.jsx)(vU.f, {
-           count: VU,
-           max: kU
+         }), FU > 0 && (0, XU.jsx)(Nu, {
+           endsAt: FU
```

#### 31. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L364-L370` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L718-L719) · [Before (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L364-L370)

```diff
-     var IU = yU(21),
-       BU = yU(1793),
-       jU = yU(39455),
-       SU = yU(36608),
-       dU = yU(2325),
-       uU = yU(42303);
-     const XU = (0, qU.memo)((function(UU) {
+ 
+     function Nu(UU) {
```

#### 32. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L372-L374` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L721) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L372-L374)

```diff
-         wire: oU,
-         endsAt: yU,
-         leaderboard: RU
+         endsAt: uU
```

#### 33. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L378-L477` → after: `L725-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L725-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L725-L737) · [Before (L378-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L378-L477)

```diff
-       } = (0, pU.J)(), {
-         isTouchScreen: VU
-       } = (0, IU.q)(["isTouchScreen"]), [kU, MU] = (0, qU.useState)(null), [ZU, nU] = (0, qU.useState)(null), TU = (0, SU.n)(ZU, kU, VU);
-       (0, uU.c)(kU, TU);
-       const [, , hU, PU, , mU, CU, wU, KU, FU, eU] = oU, lU = mU > 0 ? DU("cubeWarfareHud:firstTo", {
-         target: mU
-       }) : DU("cubeWarfareHud:timeLeft");
-       return (0, GU.jsxs)("div", {
-         ref: MU,
-         className: "CubeWarfareScoreBarContainer",
-         style: null === TU ? void 0 : {
-           top: TU
-         },
-         children: [(0, GU.jsxs)("div", {
-           ref: nU,
-           className: "CubeWarfareScoreBar",
- ... (84 more removed lines; see GitHub link above)
+       } = (0, oU.C)(), tU = (0, pu.j)(uU);
+       return tU <= 0 ? null : (0, XU.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+         children: [(0, XU.jsxs)("span", {
+           className: "SecretSantaNaughtyTitle",
+           children: [(0, XU.jsx)(OU.c, {
+             name: "ban",
+             "aria-hidden": "true"
+           }), " ", FU("secretSantaHud:naughty")]
+         }), (0, XU.jsx)("span", {
+           children: FU("secretSantaHud:naughtyWait", {
+             seconds: tU
+           })
```

#### 34. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L483-L535` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L757) · [Before (L483-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L483-L535)

```diff
-       const {
-         t: oU
-       } = (0, pU.J)(), yU = oU => UU.leaderboard.filter((UU => UU[2] === oU)), qU = {
-         team: "Red",
-         name: oU(lU.Red),
-         score: UU.redScore,
-         members: yU("Red")
-       }, RU = {
-         team: "Blue",
-         name: oU(lU.Blue),
-         score: UU.blueScore,
-         members: yU("Blue")
-       }, [DU, VU] = "Blue" === UU.myTeam ? [RU, qU] : [qU, RU], kU = (yU, qU) => (0, GU.jsxs)("div", {
-         className: TU()("CubeWarfareSide", qU, `Team-${yU.team}`, {
-           Mine: yU.team === UU.myTeam
-         }),
- ... (37 more removed lines; see GitHub link above)
+       return UU && Wu[UU] || "snowflake"
```

#### 35. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L539` → after: `L787-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L787-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L787-L790) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L539)

```diff
-       var oU;
+       let {
+         scarf: uU,
+         className: FU
+       } = UU;
```

#### 36. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L542-L591` → after: `L793-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L793-L798) · [Before (L542-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L542-L591)

```diff
-       } = (0, pU.J)(), qU = (0, CU.p)(), RU = null !== (oU = UU.second) && void 0 !== oU ? oU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
-       return (0, GU.jsxs)(GU.Fragment, {
-         children: [!UU.spectating && (0, GU.jsxs)("div", {
-           className: TU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
-           style: {
-             "--team": (0, wU.Jb)(UU.myTeam)
-           },
-           children: [(0, GU.jsx)("span", {
-             className: "CubeWarfareYouTag",
-             children: yU("shootingOverlays:you")
-           }), (0, GU.jsxs)("div", {
-             className: "CubeWarfareSideText",
-             children: [(0, GU.jsx)("div", {
-               className: "CubeWarfareSideName",
-               children: (0, GU.jsx)("span", {
-                 className: "CubeWarfareSideLabel",
- ... (34 more removed lines; see GitHub link above)
+       } = (0, oU.C)();
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaScarf", `Scarf-${uU}`, FU),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), tU(`secretSantaHud:scarfName_${uU}`)]
```

#### 37. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L597-L614` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L810-L811) · [Before (L597-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L597-L614)

```diff
-         score: oU,
-         target: yU
-       } = UU;
-       return (0, GU.jsx)("div", {
-         className: TU()("CubeWarfareStrip", {
-           Progress: yU > 0
-         }),
-         children: yU > 0 && (0, GU.jsx)("i", {
-           style: {
-             transform: `scaleX(${Math.min(1,oU/yU)})`
-           }
-         })
-       })
-     }
-     var fU = yU(39550);
-     const Uo = (0, qU.memo)((function(UU) {
- ... (2 more removed lines; see GitHub link above)
+         hat: uU,
+         className: FU
```

#### 38. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L617-L629` → after: `L814-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L814-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L814-L823) · [Before (L617-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L617-L629)

```diff
-         isTouchScreen: yU
-       } = (0, IU.q)(["isTouchScreen"]);
-       return yU ? (0, GU.jsx)("div", {
-         className: "CubeWarfarePerkColumnTouch",
-         children: (0, GU.jsx)(oo, {
-           wire: oU,
-           touch: !0
-         })
-       }) : (0, GU.jsx)(fU.d, {
-         placement: "bottomLeft",
-         children: (0, GU.jsx)(oo, {
-           wire: oU
-         })
+         t: tU
+       } = (0, oU.C)();
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaHat", `Hat-${uU}`, FU),
+         children: [(0, XU.jsx)("img", {
+           className: "SecretSantaHatIcon",
+           src: su[uU],
+           alt: "",
+           draggable: !1
+         }), tU(`secretSantaHud:hatName_${uU}`)]
```

#### 39. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L631` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L825) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L631)

```diff
-     }));
+     }
```

#### 40. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L635-L636` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L829-L830) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L635-L636)

```diff
-         wire: oU,
-         touch: yU = !1
+         scarf: uU,
+         hat: FU
```

#### 41. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L640-L690` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L834-L843) · [Before (L640-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L640-L690)

```diff
-       } = (0, pU.J)(), RU = oU[11], DU = oU[12], VU = DU.findIndex((UU => {
-         let [, oU] = UU;
-         return RU < oU
-       }));
-       return (0, GU.jsxs)("div", {
-         className: "CubeWarfarePerkColumn",
-         children: [(0, GU.jsxs)("div", {
-           className: "CubeWarfarePerkPoints SmallTextBold",
-           children: [(0, GU.jsx)(hU.c, {
-             name: "crosshairs"
-           }), RU]
-         }), DU.map(((UU, oU) => {
-           let [kU, MU, ZU, nU, PU] = UU;
-           const pU = RU >= MU,
-             mU = 0 === oU ? 0 : DU[oU - 1][1],
-             CU = pU ? 1 : oU === VU ? Math.max(0, (RU - mU) / (MU - mU)) : 0;
- ... (35 more removed lines; see GitHub link above)
+       } = (0, oU.C)();
+       return (0, XU.jsx)(XU.Fragment, {
+         children: hu(tU("secretSantaHud:lookName", {
+           scarf: Cu,
+           hat: vu
+         }), (0, XU.jsx)(iu, {
+           scarf: uU
+         }), (0, XU.jsx)(Gu, {
+           hat: FU
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L697-L707` → after: `L848-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L848-L856) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L697-L707)

```diff
-       let {
-         store: oU
-       } = UU;
-       const yU = Mo((0, JU.e)(oU, "kill"), 2500),
-         qU = (0, CU.p)();
-       return yU ? (0, GU.jsx)(Vo, {
-         victimName: qU(yU.wire[2]),
-         headshot: yU.wire[4],
-         killsThisLife: yU.wire[5],
-         gold: yU.wire[6]
-       }, yU.seq) : null
+       for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
+       const gU = [];
+       return UU.split(Cu).forEach(((UU, uU) => {
+         uU > 0 && gU.push(FU[0]), UU.split(vu).forEach(((UU, uU) => {
+           uU > 0 && gU.push(FU[1]), gU.push(UU)
+         }))
+       })), gU.map(((UU, uU) => (0, XU.jsx)(aU.Fragment, {
+         children: UU
+       }, uU)))
```

#### 43. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L712` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L958-L960) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L712)

```diff
-         store: oU
+         controller: uU,
+         nextHintAt: FU,
+         note: tU
```

#### 44. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L714-L719` → after: `L962-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L962-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L962-L1009) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L714-L719)

```diff
-       const yU = Mo((0, JU.e)(oU, "tier"), 3500);
-       return yU ? (0, GU.jsx)(ko, {
-         tier: yU.wire[1],
-         perk: yU.wire[2],
-         icon: yU.wire[3]
-       }, yU.seq) : null
+       const {
+         t: gU
+       } = (0, oU.C)(), pU = (0, pu.j)(FU), [nU, NU] = (0, aU.useState)(null), [dU, AU] = (0, aU.useState)(null);
+       (0, aU.useLayoutEffect)((() => {
+         if (!nU) return;
+         const UU = () => {
+           const UU = nU.offsetWidth,
+             uU = nU.offsetHeight;
+           AU((FU => FU && FU.width === UU && FU.height === uU ? FU : {
+             width: UU,
+             height: uU
+           }))
+         };
+         UU();
+         const uU = new ResizeObserver(UU);
+         return uU.observe(nU), () => {
+ ... (32 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L724-L727` → after: `L1014-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1014-L1015) · [Before (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L724-L727)

```diff
-         victimName: oU,
-         headshot: yU,
-         killsThisLife: qU,
-         gold: RU
+         scarf: uU,
+         hat: FU
```

#### 46. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L729-L738` → after: `L1017-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1017-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1017-L1021) · [Before (L729-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L729-L738)

```diff
-       const {
-         t: DU
-       } = (0, pU.J)(), VU = qo[Math.min(qU, qo.length - 1)];
-       return (0, GU.jsxs)("div", {
-         className: "CubeWarfareKillPop",
-         children: [VU && (0, GU.jsx)("div", {
-           className: "CubeWarfareMultiKill SmallTextBold",
-           children: DU(VU)
-         }), (0, GU.jsxs)("div", {
-           className: "CubeWarfareKillLine SmallTextBold",
+       return (0, XU.jsxs)(XU.Fragment, {
+         children: [(0, XU.jsx)(iu, {
+           scarf: uU,
+           className: "SecretSantaClueChip"
+         }), null !== FU && (0, XU.jsxs)(XU.Fragment, {
```

#### 47. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L740-L758` → after: `L1023-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1023-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1023-L1027) · [Before (L740-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L740-L758)

```diff
-             className: "CubeWarfareKillTag",
-             children: DU("cubeWarfareHud:eliminated")
-           }), (0, GU.jsx)("span", {
-             className: "CubeWarfareKillName",
-             children: oU
-           })]
-         }), (0, GU.jsxs)("div", {
-           className: "CubeWarfareKillRewards",
-           children: [RU > 0 && (0, GU.jsxs)("span", {
-             className: "CubeWarfareReward Gold SmallTextBold",
-             children: [`+${RU}`, (0, GU.jsx)(hU.c, {
-               name: "coins",
-               className: "CubeWarfareCoin"
-             })]
-           }), yU && (0, GU.jsxs)("span", {
-             className: "CubeWarfareReward Headshot SmallTextBold",
- ... (3 more removed lines; see GitHub link above)
+             className: "SecretSantaClueJoin",
+             children: "+"
+           }), (0, XU.jsx)(Gu, {
+             hat: FU,
+             className: "SecretSantaClueChip"
```

#### 48. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L766-L768` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1035) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L766-L768)

```diff
-         tier: oU,
-         perk: yU,
-         icon: qU
+         kind: uU
```

#### 49. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L772` → after: `L1039-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1039-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1039-L1042) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L772)

```diff
-       } = (0, pU.J)();
+       } = (0, oU.C)(), {
+         icon: tU,
+         text: aU
+       } = Eu[uU];
```

#### 50. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L774-L776` → after: `L1044-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1044-L1046) · [Before (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L774-L776)

```diff
-         className: "CubeWarfareTierBanner",
-         children: [(0, GU.jsx)("div", {
-           className: "CubeWarfareTierIcon",
+         className: nU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${uU}`),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaClueNoteIcon",
```

#### 51. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L778` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1048) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L778)

```diff
-             name: qU || "crosshairs"
+             name: tU
```

#### 52. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L780-L818` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1050) · [Before (L780-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L780-L818)

```diff
-         }), (0, GU.jsxs)("div", {
-           children: [(0, GU.jsx)("div", {
-             className: "CubeWarfareTierTitle",
-             children: RU("cubeWarfareHud:tierReached", {
-               tier: oU
-             })
-           }), (0, GU.jsx)("div", {
-             className: "CubeWarfareTierPerk SmallTextBold",
-             children: yU ? RU("cubeWarfareHud:perkActive", {
-               perk: yU
-             }) : RU("cubeWarfareHud:noPerk")
-           })]
-         })]
-       })
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         }), " ", FU(aU)]
```

#### 53. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L824-L833` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1121-L1122) · [Before (L824-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L824-L833)

```diff
-         endsAt: oU
-       } = UU;
-       return 0 === oU ? null : (0, GU.jsx)(Po, {
-         endsAt: oU
-       }, oU)
-     }
- 
-     function ho(UU) {
-       let {
-         endsAt: oU
+         litAt: uU,
+         hunters: FU
```

#### 54. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L835-L836` → after: `L1124-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1124-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1124-L1138) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L835-L836)

```diff
-       return (0, yo.c)(oU), oU <= performance.now() ? null : (0, GU.jsx)("div", {
-         className: "CubeWarfareProtectionEdge"
+       const {
+         t: tU
+       } = (0, oU.C)(), aU = (0, pu.j)(uU);
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
+           Lit: aU <= 0
+         }),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaTreeLightsIcon",
+           children: (0, XU.jsx)(OU.c, {
+             name: ou
+           })
+         }), " ", aU > 0 ? tU("secretSantaHud:treeLightsOn", {
+           seconds: aU
+         }) : tU(FU > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
```

#### 55. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L842` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1144) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L842)

```diff
-         endsAt: oU
+         on: uU
```

#### 56. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L844-L862` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1146-L1150) · [Before (L844-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L844-L862)

```diff
-       const {
-         t: yU
-       } = (0, pU.J)(), [RU] = (0, qU.useState)((() => Math.max(0, oU - performance.now())));
-       return (0, yo.c)(oU), oU <= performance.now() ? null : (0, GU.jsxs)("div", {
-         className: "CubeWarfareProtection",
-         children: [(0, GU.jsx)(hU.c, {
-           name: "shield-halved",
-           className: "CubeWarfareProtectionIcon"
-         }), (0, GU.jsxs)("div", {
-           className: "CubeWarfareProtectionText SmallTextBold",
-           children: [yU("cubeWarfareHud:spawnProtected"), (0, GU.jsx)("small", {
-             children: yU("cubeWarfareHud:spawnProtectedHint")
-           })]
-         }), (0, GU.jsx)("div", {
-           className: "CubeWarfareProtectionDrain",
-           style: {
- ... (3 more removed lines; see GitHub link above)
+       return (0, XU.jsx)("span", {
+         className: nU()("SecretSantaTreeLightString", {
+           On: uU
+         }),
+         "aria-hidden": "true"
```

#### 57. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L865-L877` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/306.js#L1153-L1154) · [Before (L865-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/306.js#L865-L877)

```diff
-     var po = yU(42305),
-       mo = yU(2390);
-     const Co = UU => {
-       var oU;
-       const yU = null === (oU = UU.attributes.customAttributes) || void 0 === oU ? void 0 : oU.shotsLeft;
-       return "number" === typeof yU && UU.clipSize ? (0, GU.jsx)(wo, {
-         item: UU,
-         shotsLeft: yU,
-         clipSize: UU.clipSize
-       }) : null
-     };
- 
-     function wo(UU) {
+     const Bu = (0, aU.memo)((function(UU) {
+       var uU, FU;
```
